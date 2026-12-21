import {
  DEFAULT_PAYMENT_NETWORK_ID,
  PAYMENT_CONFIG,
  PAYMENT_NETWORKS,
  type PaymentNetworkConfig,
  type PaymentNetworkId,
} from '../config/payment';
import { formatUsdcLabel, normalizeTxHashInput, verifyUsdcPayment, type PaymentVerification } from '../lib/crypto';
import { activatePro, isPro } from '../lib/license';

export interface OpenCheckoutOptions {
  /** Frase curta explicando o que será desbloqueado. */
  reason?: string;
  /** Ação executada quando a pessoa clicar em "Continuar" após o pagamento. */
  onPaid?: () => void | Promise<void>;
  /** Foca o campo de hash (útil para "restaurar acesso"). */
  restore?: boolean;
}

type Tone = 'info' | 'error' | 'warning' | 'success';

const DEFAULT_REASON = 'Desbloqueie o contrato completo, os PDFs sem marca e o relatório de precificação.';
const VERIFY_LABEL = 'Verificar pagamento';

let dialog: HTMLDialogElement | null = null;
let mainEl: HTMLElement | null = null;
let successEl: HTMLElement | null = null;
let reasonEl: HTMLElement | null = null;
let formEl: HTMLFormElement | null = null;
let inputEl: HTMLInputElement | null = null;
let verifyBtn: HTMLButtonElement | null = null;
let statusEl: HTMLElement | null = null;
let continueBtn: HTMLButtonElement | null = null;
let qrEl: HTMLElement | null = null;
let payPanelEl: HTMLElement | null = null;
let networkTabs: HTMLButtonElement[] = [];
let activeNetworkId: PaymentNetworkId = DEFAULT_PAYMENT_NETWORK_ID;

let pendingCallback: (() => void | Promise<void>) | null = null;
let busy = false;
let sessionId = 0;
let qrStarted = false;

function byId<T extends HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

function activeNetwork(): PaymentNetworkConfig {
  return PAYMENT_NETWORKS[activeNetworkId];
}

function formatPriceLabel(value: number): string {
  return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

function payText(selector: string, value: string): void {
  dialog?.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    element.textContent = value;
  });
}

/**
 * Atualiza a interface do checkout para a rede selecionada (Base/USDC ou Polygon/USDT).
 * O endereço de recebimento é o mesmo EVM nas duas redes; mudam o token, o contrato,
 * a taxa de rede e o explorador.
 */
function applyNetwork(id: PaymentNetworkId, opts: { clear?: boolean } = {}): void {
  const network = PAYMENT_NETWORKS[id];
  if (!network) return;
  activeNetworkId = id;

  networkTabs.forEach((tab) => {
    const selected = tab.dataset.networkTab === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  if (payPanelEl) payPanelEl.setAttribute('aria-labelledby', `network-tab-${id}`);

  const priceLabel = formatPriceLabel(network.price);
  payText('[data-pay-title]', `Envie ${priceLabel} ${network.tokenSymbol} pela rede ${network.networkName}`);
  payText(
    '[data-pay-desc]',
    `Use o endereço abaixo. A rede cobra uma taxa mínima em ${network.gasToken}, paga por você, e só reconhece ${network.tokenSymbol} na rede ${network.networkName}.`,
  );
  payText('[data-pay-amount-label]', `${priceLabel} ${network.tokenSymbol}`);
  payText('[data-pay-address-network]', network.networkName);
  payText('[data-pay-warning-token]', network.tokenSymbol);
  payText('[data-pay-warning-network]', network.networkName);
  payText('[data-pay-warning-contract]', network.tokenAddress);
  payText('[data-pay-warning-extra]', network.tokenNote);
  payText('[data-pay-note-token]', network.tokenSymbol);
  payText('[data-pay-note-network]', network.networkName);
  payText('[data-pay-explorer-name]', network.explorerName);

  if (qrEl) qrEl.setAttribute('aria-label', `QR Code com o endereço de recebimento na rede ${network.networkName}`);
  const qrImage = qrEl?.querySelector<HTMLImageElement>('img');
  if (qrImage) qrImage.alt = `QR Code do endereço ${PAYMENT_CONFIG.merchantAddress} na rede ${network.networkName}`;

  const explorerLink = dialog?.querySelector<HTMLAnchorElement>('[data-pay-explorer-link]');
  if (explorerLink) explorerLink.href = network.walletUrl;

  const amountCopy = dialog?.querySelector<HTMLButtonElement>('.pay-field .copy-btn[data-copy-value]');
  if (amountCopy) amountCopy.dataset.copyValue = network.price.toFixed(2);
  dialog?.querySelectorAll<HTMLButtonElement>('[data-copy-address]').forEach((button) => {
    button.dataset.copyValue = PAYMENT_CONFIG.merchantAddress;
  });

  if (opts.clear) {
    if (inputEl) {
      inputEl.value = '';
      inputEl.removeAttribute('aria-invalid');
    }
    clearStatus();
  }
}

function setButtonLoading(loading: boolean): void {
  if (!verifyBtn) return;
  verifyBtn.disabled = loading;
  verifyBtn.classList.toggle('is-loading', loading);
  verifyBtn.textContent = loading ? 'Verificando...' : VERIFY_LABEL;
}

function setStatus(tone: Tone, message: string): void {
  if (!statusEl) return;
  statusEl.hidden = false;
  statusEl.dataset.tone = tone;
  statusEl.setAttribute('role', tone === 'error' ? 'alert' : 'status');
  statusEl.textContent = message;
}

function clearStatus(): void {
  if (!statusEl) return;
  statusEl.hidden = true;
  statusEl.textContent = '';
  delete statusEl.dataset.tone;
}

function resetModal(): void {
  pendingCallback = null;
  busy = false;
  if (mainEl) mainEl.hidden = false;
  if (successEl) successEl.hidden = true;
  if (formEl) formEl.reset();
  if (inputEl) {
    inputEl.value = '';
    inputEl.removeAttribute('aria-invalid');
  }
  if (reasonEl) reasonEl.textContent = DEFAULT_REASON;
  applyNetwork(DEFAULT_PAYMENT_NETWORK_ID, { clear: true });
  setButtonLoading(false);
}

async function ensureQr(): Promise<void> {
  if (qrStarted || !qrEl) return;
  qrStarted = true;
  try {
    const QRCode = (await import('qrcode')).default;
    const dataUrl = await QRCode.toDataURL(PAYMENT_CONFIG.merchantAddress, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 240,
      color: { dark: '#10231c', light: '#ffffff' },
    });
    const img = new Image();
    img.src = dataUrl;
    img.alt = `QR Code do endereço ${PAYMENT_CONFIG.merchantAddress} na rede ${activeNetwork().networkName}`;
    img.width = 220;
    img.height = 220;
    qrEl.replaceChildren(img);
  } catch {
    qrStarted = false;
    // O endereço continua disponível por texto e pelo botão Copiar.
  }
}

function openDialog(opts: OpenCheckoutOptions = {}): void {
  if (!dialog) return;
  if (isPro() && !opts.onPaid) {
    // Já é Pro: não há nada para comprar.
    return;
  }
  resetModal();
  sessionId += 1;
  pendingCallback = opts.onPaid ?? null;
  if (opts.reason && reasonEl) reasonEl.textContent = opts.reason;
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
  document.body.classList.add('modal-open');
  void ensureQr();
  if (opts.restore && inputEl) {
    window.setTimeout(() => inputEl?.focus(), 60);
  }
}

function showSuccess(verification: PaymentVerification, network: PaymentNetworkConfig): void {
  if (mainEl) mainEl.hidden = true;
  if (successEl) successEl.hidden = false;
  const hash = verification.txHash ?? '';
  const explorerUrl = verification.explorerUrl ?? `${network.explorerBase}/tx/${hash}`;

  const networkNode = dialog?.querySelector<HTMLElement>('[data-receipt-network]');
  if (networkNode) networkNode.textContent = `${network.networkName} · ${network.tokenSymbol}`;

  const amountNode = dialog?.querySelector<HTMLElement>('[data-receipt-amount]');
  if (amountNode) {
    const receivedLabel = verification.receivedUnits
      ? formatUsdcLabel(BigInt(verification.receivedUnits), network.tokenSymbol)
      : `US$ ${network.price.toFixed(2)}`;
    const usdLabel = verification.receivedUsdc?.toLocaleString('pt-BR', { style: 'currency', currency: 'USD' });
    amountNode.textContent = usdLabel ? `${receivedLabel} (${usdLabel})` : receivedLabel;
  }
  const dateNode = dialog?.querySelector<HTMLElement>('[data-receipt-date]');
  if (dateNode) {
    dateNode.textContent = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date());
  }
  const txLink = dialog?.querySelector<HTMLAnchorElement>('[data-receipt-tx]');
  if (txLink) {
    txLink.href = explorerUrl;
    txLink.textContent = hash ? `${hash.slice(0, 8)}…${hash.slice(-6)}` : `Ver no ${network.explorerName}`;
    txLink.title = hash;
  }
  if (dialog) dialog.scrollTop = 0;
  window.setTimeout(() => continueBtn?.focus(), 60);
}

function closeDialog(): void {
  if (!dialog) return;
  if (typeof dialog.close === 'function') {
    if (dialog.open) dialog.close();
  } else {
    dialog.removeAttribute('open');
  }
  document.body.classList.remove('modal-open');
}

async function handleVerify(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  if (busy || !inputEl) return;
  const network = activeNetwork();
  const hash = normalizeTxHashInput(inputEl.value);
  inputEl.value = hash;
  inputEl.removeAttribute('aria-invalid');

  if (!/^0x[0-9a-f]{64}$/.test(hash)) {
    inputEl.setAttribute('aria-invalid', 'true');
    setStatus('error', 'Hash inválido. Ele começa com 0x e tem 66 caracteres (0x + 64 letras/números). Copie o hash completo da transação.');
    inputEl.focus();
    return;
  }

  busy = true;
  const mySession = sessionId;
  setButtonLoading(true);
  setStatus('info', `Verificando a transação na rede ${network.networkName}... isso costuma levar alguns segundos.`);

  try {
    const result = await verifyUsdcPayment(hash, {
      usdcAddress: network.tokenAddress,
      rpcUrls: network.rpcUrls,
      requiredUnits: network.priceUnits,
      explorerBase: network.explorerBase,
      tokenSymbol: network.tokenSymbol,
      networkName: network.networkName,
      merchantAddress: PAYMENT_CONFIG.merchantAddress,
    });
    if (mySession !== sessionId || !dialog?.open) return;

    if (result.status === 'paid') {
      const proof = activatePro(result, network.method);
      if (!proof) {
        setStatus('error', 'O pagamento foi encontrado, mas não foi possível ativar o Pro neste navegador. Recarregue a página e tente novamente.');
        return;
      }
      clearStatus();
      showSuccess(result, network);
      document.dispatchEvent(new CustomEvent('pro:changed', { detail: proof }));
      return;
    }

    if (result.status === 'pending') {
      setStatus(result.code === 'confirming' ? 'warning' : 'info', result.message);
      return;
    }

    setStatus('error', result.message);
  } catch {
    if (mySession === sessionId) {
      setStatus('error', 'Não conseguimos verificar o pagamento agora. Confira sua conexão e tente novamente em instantes.');
    }
  } finally {
    if (mySession === sessionId) {
      busy = false;
      setButtonLoading(false);
    }
  }
}

function handleContinue(): void {
  const callback = pendingCallback;
  pendingCallback = null;
  closeDialog();
  if (callback) {
    window.setTimeout(() => {
      try {
        const outcome = callback();
        if (outcome instanceof Promise) {
          outcome.catch(() => {
            window.FreelaClara?.toast('Não foi possível concluir a ação agora. Tente novamente.');
          });
        }
      } catch {
        window.FreelaClara?.toast('Não foi possível concluir a ação agora. Tente novamente.');
      }
    }, 80);
  }
}

function selectTab(tab: HTMLButtonElement): void {
  const id = tab.dataset.networkTab as PaymentNetworkId | undefined;
  if (!id || !PAYMENT_NETWORKS[id] || busy) return;
  if (id === activeNetworkId) return;
  applyNetwork(id, { clear: true });
}

function initNetworkTabs(): void {
  networkTabs = Array.from(dialog?.querySelectorAll<HTMLButtonElement>('[data-network-tab]') ?? []);
  networkTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      const key = event.key;
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(key)) return;
      event.preventDefault();
      if (busy || networkTabs.length === 0) return;
      let nextIndex = index;
      if (key === 'ArrowRight') nextIndex = (index + 1) % networkTabs.length;
      if (key === 'ArrowLeft') nextIndex = (index - 1 + networkTabs.length) % networkTabs.length;
      if (key === 'Home') nextIndex = 0;
      if (key === 'End') nextIndex = networkTabs.length - 1;
      const nextTab = networkTabs[nextIndex];
      nextTab.focus();
      selectTab(nextTab);
    });
  });
}

export function initCheckout(): void {
  dialog = byId<HTMLDialogElement>('checkout-dialog');
  if (!dialog) return;

  mainEl = dialog.querySelector<HTMLElement>('[data-checkout-main]');
  successEl = dialog.querySelector<HTMLElement>('[data-checkout-success]');
  reasonEl = dialog.querySelector<HTMLElement>('[data-checkout-reason]');
  formEl = dialog.querySelector<HTMLFormElement>('[data-verify-form]');
  inputEl = dialog.querySelector<HTMLInputElement>('[data-checkout-tx]');
  verifyBtn = dialog.querySelector<HTMLButtonElement>('[data-checkout-verify]');
  statusEl = dialog.querySelector<HTMLElement>('[data-checkout-status]');
  continueBtn = dialog.querySelector<HTMLButtonElement>('[data-checkout-continue]');
  qrEl = dialog.querySelector<HTMLElement>('[data-pay-qr]');
  payPanelEl = dialog.querySelector<HTMLElement>('[data-pay-panel]');

  initNetworkTabs();
  applyNetwork(DEFAULT_PAYMENT_NETWORK_ID);

  dialog.querySelectorAll<HTMLElement>('[data-checkout-close]').forEach((button) => {
    button.addEventListener('click', closeDialog);
  });

  // Clique no fundo escurecido (fora do conteúdo) fecha o diálogo.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    sessionId += 1;
    busy = false;
    pendingCallback = null;
  });

  formEl?.addEventListener('submit', (event) => {
    void handleVerify(event as SubmitEvent);
  });

  inputEl?.addEventListener('input', () => {
    inputEl?.removeAttribute('aria-invalid');
    if (statusEl?.dataset.tone === 'error') clearStatus();
  });

  continueBtn?.addEventListener('click', handleContinue);
}

export function openCheckout(opts: OpenCheckoutOptions = {}): void {
  if (isPro()) {
    // Já é Pro: executa a ação pendente diretamente, sem cobrar de novo.
    if (opts.onPaid) {
      void Promise.resolve(opts.onPaid()).catch(() => {
        window.FreelaClara?.toast('Não foi possível concluir a ação agora. Tente novamente.');
      });
    }
    return;
  }
  openDialog(opts);
}

/** Usado pela página /pro para o botão "Restaurar acesso". */
export function openRestore(): void {
  openDialog({ reason: 'Já pagou antes? Escolha a rede que usou e informe o hash da transação para liberar o Pro neste navegador.', restore: true });
}
