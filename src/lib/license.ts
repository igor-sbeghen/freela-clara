import { PAYMENT_CONFIG, type ProPaymentMethod, type ProProofNetwork } from '../config/payment';
import { isTxHash, type PaymentVerification } from './crypto';
import { readJSON, removeStored, writeJSON } from './storage';

export const PRO_STORAGE_KEY = 'freela-clara:v1:pro';

export interface ProProof {
  plan: 'pro-lifetime';
  method: ProPaymentMethod;
  txHash: string;
  amountUnits: string;
  paidAt: string;
  merchantAddress: string;
  network: ProProofNetwork;
}

/** Fallback em memória para o caso raro de o navegador bloquear o localStorage. */
let sessionProof: ProProof | null = null;

function isProofMethodAndNetwork(method: unknown, network: unknown): boolean {
  return (method === 'usdc-base' && network === 'base') || (method === 'usdt-polygon' && network === 'polygon');
}

function isProProof(value: unknown): value is ProProof {
  if (!value || typeof value !== 'object') return false;
  const proof = value as Partial<ProProof>;
  return (
    proof.plan === 'pro-lifetime' &&
    isProofMethodAndNetwork(proof.method, proof.network) &&
    typeof proof.txHash === 'string' &&
    isTxHash(proof.txHash) &&
    typeof proof.paidAt === 'string'
  );
}

export function getProProof(): ProProof | null {
  if (sessionProof) return sessionProof;
  const stored = readJSON<unknown>(PRO_STORAGE_KEY, null);
  if (isProProof(stored)) {
    sessionProof = stored;
    return stored;
  }
  return null;
}

export function isPro(): boolean {
  return getProProof() !== null;
}

/**
 * Ativa o Pro somente a partir de uma verificação on-chain aprovada.
 * Nunca chame isto com dados vindos diretamente de input do usuário.
 */
export function activatePro(verification: PaymentVerification, method: ProPaymentMethod = 'usdc-base'): ProProof | null {
  if (verification.status !== 'paid' || verification.code !== 'paid' || !verification.txHash || !isTxHash(verification.txHash)) {
    return null;
  }
  const isPolygon = method === 'usdt-polygon';
  const proof: ProProof = {
    plan: 'pro-lifetime',
    method: isPolygon ? 'usdt-polygon' : 'usdc-base',
    txHash: verification.txHash.toLowerCase(),
    amountUnits: verification.receivedUnits ?? PAYMENT_CONFIG.priceUnits,
    paidAt: new Date().toISOString(),
    merchantAddress: PAYMENT_CONFIG.merchantAddress,
    network: isPolygon ? 'polygon' : 'base',
  };
  sessionProof = proof;
  writeJSON(PRO_STORAGE_KEY, proof);
  return proof;
}

/** Remove o acesso local (usado apenas em testes/reset manual). */
export function clearPro(): void {
  sessionProof = null;
  removeStored(PRO_STORAGE_KEY);
}

/** Para testes: injeta um proof em memória sem gravar no storage. */
export function setSessionProofForTests(proof: ProProof | null): void {
  sessionProof = proof;
}
