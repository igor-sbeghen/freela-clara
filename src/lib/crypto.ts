import { PAYMENT_CONFIG } from '../config/payment';

/** Tópico keccak256("Transfer(address,address,uint256)") — padrão ERC-20. */
export const TRANSFER_TOPIC = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';

export interface RpcLog {
  address: string;
  topics: string[];
  data: string;
  [key: string]: unknown;
}

export interface RpcReceipt {
  status?: string | number;
  blockNumber?: string | number;
  transactionHash?: string;
  from?: string;
  to?: string | null;
  logs?: RpcLog[];
}

export interface TransferEvent {
  token: string;
  from: string;
  to: string;
  value: bigint;
}

export type PaymentStatusCode =
  | 'paid'
  | 'invalid_hash'
  | 'not_found'
  | 'transaction_failed'
  | 'insufficient'
  | 'confirming'
  | 'rpc_unavailable';

export interface PaymentVerification {
  status: 'paid' | 'pending' | 'failed' | 'error';
  code: PaymentStatusCode;
  message: string;
  txHash?: string;
  receivedUnits?: string;
  receivedUsdc?: number;
  missingUnits?: string;
  missingUsdc?: number;
  from?: string[];
  blockNumber?: number;
  confirmations?: number;
  explorerUrl?: string;
  merchantAddress?: string;
}

export interface VerifyOptions {
  fetchImpl?: typeof fetch;
  rpcUrls?: readonly string[];
  usdcAddress?: string;
  merchantAddress?: string;
  requiredUnits?: bigint | string;
  minConfirmations?: number;
  explorerBase?: string;
  timeoutMs?: number;
  /** Símbolo exibido nas mensagens (USDC na Base, USDT na Polygon). */
  tokenSymbol?: string;
  /** Nome da rede exibido nas mensagens (Base, Polygon). */
  networkName?: string;
}

const HEX_QUANTITY = /^0x[0-9a-fA-F]+$/;

export function isTxHash(value: string): boolean {
  return /^0x[0-9a-fA-F]{64}$/.test(value.trim());
}

/**
 * Aceita o hash com ou sem "0x", com espaços, ou uma URL do Basescan/Etherscan
 * contendo o hash, e devolve o formato canônico (0x + 64 hex minúsculos).
 * Se não houver um hash reconhecível, devolve o texto limpo em minúsculas para
 * que a validação seguinte produza a mensagem de erro adequada.
 */
export function normalizeTxHashInput(raw: string): string {
  const trimmed = String(raw ?? '').trim();
  const match = trimmed.match(/0x[0-9a-fA-F]{64}/);
  if (match) return match[0].toLowerCase();
  if (/^[0-9a-fA-F]{64}$/.test(trimmed)) return `0x${trimmed.toLowerCase()}`;
  return trimmed.toLowerCase();
}

export function isAddress(value: string): boolean {
  return /^0x[0-9a-fA-F]{40}$/.test(value.trim());
}

function sameAddress(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

function parseQuantity(value: string | number | undefined | null): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string' || !HEX_QUANTITY.test(value)) return null;
  const parsed = Number.parseInt(value, 16);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

function toBigIntHex(value: unknown): bigint | null {
  if (typeof value !== 'string' || !HEX_QUANTITY.test(value)) return null;
  try {
    return BigInt(value);
  } catch {
    return null;
  }
}

/** Extrai eventos Transfer de USDC destinados ao endereço recebedor. */
export function parseUsdcTransfers(
  receipt: Pick<RpcReceipt, 'logs'> | null | undefined,
  usdcAddress: string,
  merchantAddress: string,
): TransferEvent[] {
  const events: TransferEvent[] = [];
  for (const log of receipt?.logs ?? []) {
    if (!log || typeof log !== 'object') continue;
    if (!sameAddress(log.address ?? '', usdcAddress)) continue;
    const topics = Array.isArray(log.topics) ? log.topics : [];
    if (topics.length < 3) continue;
    if ((topics[0] ?? '').toLowerCase() !== TRANSFER_TOPIC) continue;
    const fromTopic = topics[1] ?? '';
    const toTopic = topics[2] ?? '';
    if (!/^0x[0-9a-fA-F]{64}$/.test(fromTopic) || !/^0x[0-9a-fA-F]{64}$/.test(toTopic)) continue;
    const from = `0x${fromTopic.slice(26)}`.toLowerCase();
    const to = `0x${toTopic.slice(26)}`.toLowerCase();
    if (!sameAddress(to, merchantAddress)) continue;
    const value = toBigIntHex(log.data);
    if (value === null) continue;
    events.push({ token: log.address, from, to, value });
  }
  return events;
}

export function formatUsdc(units: bigint | number): number {
  const value = typeof units === 'bigint' ? Number(units) / 1_000_000 : units;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatUsdcLabel(units: bigint | number, symbol = 'USDC'): string {
  const value = formatUsdc(units);
  return `${new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)} ${symbol}`;
}

export interface EvaluateOptions {
  usdcAddress?: string;
  merchantAddress?: string;
  requiredUnits: bigint;
  minConfirmations?: number;
  currentBlockNumber?: number | null;
  explorerBase?: string;
  tokenSymbol?: string;
  networkName?: string;
}

/**
 * Avalia um recibo já carregado, sem rede. Usado pelos testes e por verifyUsdcPayment.
 */
export function evaluateReceipt(
  receipt: RpcReceipt | null | undefined,
  opts: EvaluateOptions,
  txHash: string,
): PaymentVerification {
  const usdcAddress = opts.usdcAddress ?? PAYMENT_CONFIG.usdcAddress;
  const merchantAddress = opts.merchantAddress ?? PAYMENT_CONFIG.merchantAddress;
  const minConfirmations = Math.max(1, opts.minConfirmations ?? 1);
  const explorerBase = (opts.explorerBase ?? PAYMENT_CONFIG.explorerBase).replace(/\/$/, '');
  const tokenSymbol = opts.tokenSymbol ?? 'USDC';
  const networkName = opts.networkName ?? 'Base';
  const normalizedHash = txHash.trim().toLowerCase();
  const base = {
    txHash: normalizedHash,
    explorerUrl: `${explorerBase}/tx/${normalizedHash}`,
    merchantAddress,
  };

  if (!receipt) {
    return {
      ...base,
      status: 'pending',
      code: 'not_found',
      message: `Ainda não encontramos essa transação na rede ${networkName}. Se você acabou de enviar, aguarde alguns segundos e tente de novo. Confira também se o hash foi copiado por inteiro e se a rede selecionada é a mesma do envio.`,
    };
  }

  const status = typeof receipt.status === 'number' ? receipt.status : parseQuantity(receipt.status ?? null);
  if (status !== 1) {
    return {
      ...base,
      status: 'failed',
      code: 'transaction_failed',
      message: `Essa transação não foi concluída com sucesso na rede ${networkName}. Nenhum valor foi liberado.`,
    };
  }

  const events = parseUsdcTransfers(receipt, usdcAddress, merchantAddress);
  const total = events.reduce((sum, event) => sum + event.value, 0n);
  const senders = [...new Set(events.map((event) => event.from))];
  const blockNumber = parseQuantity(receipt.blockNumber ?? null);

  if (total < opts.requiredUnits) {
    const missing = opts.requiredUnits - total;
    return {
      ...base,
      status: 'failed',
      code: 'insufficient',
      message:
        total === 0n
          ? `Não encontramos um pagamento em ${tokenSymbol} na rede ${networkName} para a carteira do Freela Clara nessa transação. Confira se você usou a rede e o token corretos e o endereço copiado.`
          : `O valor recebido (${formatUsdcLabel(total, tokenSymbol)}) é menor que o preço do Pro (${formatUsdcLabel(opts.requiredUnits, tokenSymbol)}). Faltam ${formatUsdcLabel(missing, tokenSymbol)}.`,
      receivedUnits: total.toString(),
      receivedUsdc: formatUsdc(total),
      missingUnits: missing.toString(),
      missingUsdc: formatUsdc(missing),
      from: senders,
      blockNumber: blockNumber ?? undefined,
    };
  }

  let confirmations: number | undefined;
  if (blockNumber !== null && typeof opts.currentBlockNumber === 'number') {
    confirmations = Math.max(0, opts.currentBlockNumber - blockNumber + 1);
    if (confirmations < minConfirmations) {
      return {
        ...base,
        status: 'pending',
        code: 'confirming',
        message: `Pagamento encontrado! Aguardando a confirmação da rede (${confirmations} de ${minConfirmations}). Tente verificar novamente em instantes.`,
        receivedUnits: total.toString(),
        receivedUsdc: formatUsdc(total),
        from: senders,
        blockNumber,
        confirmations,
      };
    }
  } else if (minConfirmations > 1) {
    return {
      ...base,
      status: 'pending',
      code: 'confirming',
      message: 'Pagamento encontrado! A rede ainda está confirmando a transação. Tente verificar novamente em instantes.',
      receivedUnits: total.toString(),
      receivedUsdc: formatUsdc(total),
      from: senders,
      blockNumber: blockNumber ?? undefined,
    };
  }

  return {
    ...base,
    status: 'paid',
    code: 'paid',
    message: `Pagamento confirmado: ${formatUsdcLabel(opts.requiredUnits, tokenSymbol)} recebidos na rede ${networkName}. O Freela Clara Pro foi liberado neste navegador.`,
    receivedUnits: total.toString(),
    receivedUsdc: formatUsdc(total),
    from: senders,
    blockNumber: blockNumber ?? undefined,
    confirmations,
  };
}

async function rpcCall(
  fetchImpl: typeof fetch,
  url: string,
  method: string,
  params: unknown[],
  timeoutMs: number,
): Promise<{ result: unknown } | { error: string }> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const response = await fetchImpl(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
      signal: controller?.signal,
    });
    if (!response.ok) return { error: `HTTP ${response.status}` };
    const json = (await response.json()) as { result?: unknown; error?: { message?: string } };
    if (json.error) return { error: json.error.message ?? 'erro de RPC' };
    if (json.result === undefined) return { error: 'resposta sem result' };
    return { result: json.result };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'falha de rede' };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Verifica, direto na blockchain da Base via RPC público, se uma transação pagou
 * ao menos `requiredUnits` de USDC para a carteira do Freela Clara.
 * Nenhum segredo é necessário: a função só lê dados públicos.
 */
export async function verifyUsdcPayment(txHash: string, options: VerifyOptions = {}): Promise<PaymentVerification> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const rpcUrls = options.rpcUrls ?? PAYMENT_CONFIG.rpcUrls;
  const tx = txHash.trim().toLowerCase();

  if (!isTxHash(tx)) {
    return {
      status: 'failed',
      code: 'invalid_hash',
      message: 'Hash inválido. Ele começa com 0x e tem 66 caracteres (0x + 64 letras/números). Copie o hash completo da transação.',
    };
  }

  const usdcAddress = options.usdcAddress ?? PAYMENT_CONFIG.usdcAddress;
  const merchantAddress = options.merchantAddress ?? PAYMENT_CONFIG.merchantAddress;
  const requiredUnits = BigInt(options.requiredUnits ?? PAYMENT_CONFIG.priceUnits);
  const minConfirmations = Math.max(1, options.minConfirmations ?? PAYMENT_CONFIG.minConfirmations);
  const explorerBase = (options.explorerBase ?? PAYMENT_CONFIG.explorerBase).replace(/\/$/, '');
  const timeoutMs = options.timeoutMs ?? 12_000;
  const tokenSymbol = options.tokenSymbol ?? 'USDC';
  const networkName = options.networkName ?? 'Base';
  const evalOpts = { usdcAddress, merchantAddress, requiredUnits, minConfirmations, explorerBase, tokenSymbol, networkName };

  let receipt: RpcReceipt | null = null;
  let receiptRpc: string | null = null;
  let anyAnswered = false;

  for (const url of rpcUrls) {
    const response = await rpcCall(fetchImpl, url, 'eth_getTransactionReceipt', [tx], timeoutMs);
    if ('result' in response) {
      anyAnswered = true;
      if (response.result) {
        receipt = response.result as RpcReceipt;
        receiptRpc = url;
        break;
      }
    }
  }

  if (!receipt) {
    if (!anyAnswered) {
      return {
        status: 'error',
        code: 'rpc_unavailable',
        message: `Não conseguimos consultar a rede ${networkName} agora. Verifique sua conexão e tente novamente em instantes.`,
        txHash: tx,
      };
    }
    return evaluateReceipt(null, evalOpts, tx);
  }

  let currentBlockNumber: number | null = null;
  const blockMethods: Array<{ url: string; method: string }> = [
    ...(receiptRpc ? [{ url: receiptRpc, method: 'eth_blockNumber' }] : []),
    ...rpcUrls.filter((url) => url !== receiptRpc).map((url) => ({ url, method: 'eth_blockNumber' })),
  ];
  for (const { url, method } of blockMethods) {
    const response = await rpcCall(fetchImpl, url, method, [], timeoutMs);
    if ('result' in response) {
      currentBlockNumber = parseQuantity(response.result as string | number);
      if (currentBlockNumber !== null) break;
    }
  }

  return evaluateReceipt(receipt, { ...evalOpts, currentBlockNumber }, tx);
}
