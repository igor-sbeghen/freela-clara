import { PAYMENT_CONFIG } from '../config/payment';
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

let pendingCallback: (() => void | Promise<void>) | null = null;
let busy = false;
let sessionId = 0;
let qrStarted = false;

function byId<T extends HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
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
  clearStatus();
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
    img.alt = `QR Code do endereço ${PAYMENT_CONFIG.merchantAddress} na rede Base`;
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

function showSuccess(verification: PaymentVerification): void {
  if (mainEl) mainEl.hidden = true;
  if (successEl) successEl.hidden = false;
  const hash = verification.txHash ?? '';
  const explorerUrl = verification.explorerUrl ?? `${PAYMENT_CONFIG.explorerBase}/tx/${hash}`;

  const amountNode = dialog?.querySelector<HTMLElement>('[data-receipt-amount]');
  if (amountNode) {
    const receivedLabel = verification.receivedUnits ? formatUsdcLabel(BigInt(verification.receivedUnits)) : `US$ ${PAYMENT_CONFIG.priceUsdc.toFixed(2)}`;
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
    txLink.textContent = hash ? `${hash.slice(0, 8)}…${hash.slice(-6)}` : 'Ver no Basescan';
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
  setStatus('info', 'Verificando a transação na rede Base... isso costuma levar alguns segundos.');

  try {
    const result = await verifyUsdcPayment(hash);
    if (mySession !== sessionId || !dialog?.open) return;

    if (result.status === 'paid') {
      const proof = activatePro(result);
      if (!proof) {
        setStatus('error', 'O pagamento foi encontrado, mas não foi possível ativar o Pro neste navegador. Recarregue a página e tente novamente.');
        return;
      }
      clearStatus();
      showSuccess(result);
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
  openDialog({ reason: 'Já pagou antes? Informe o hash da transação para liberar o Pro neste navegador.', restore: true });
}
