import { afterEach, describe, expect, it } from 'vitest';
import type { PaymentVerification } from '@/lib/crypto';
import { activatePro, clearPro, getProProof, isPro, setSessionProofForTests } from '@/lib/license';

const paidVerification = (overrides: Partial<PaymentVerification> = {}): PaymentVerification => ({
  status: 'paid',
  code: 'paid',
  message: 'Pagamento confirmado.',
  txHash: `0x${'ab'.repeat(32)}`,
  receivedUnits: '6900000',
  ...overrides,
});

afterEach(() => {
  clearPro();
});

describe('licença Pro', () => {
  it('ativa o Pro com pagamento USDC na Base por padrão', () => {
    const proof = activatePro(paidVerification());
    expect(proof).not.toBeNull();
    expect(proof?.method).toBe('usdc-base');
    expect(proof?.network).toBe('base');
    expect(proof?.amountUnits).toBe('6900000');
    expect(isPro()).toBe(true);
    expect(getProProof()?.txHash).toBe(`0x${'ab'.repeat(32)}`);
  });

  it('ativa o Pro com pagamento USDT na Polygon e grava método/rede corretos', () => {
    const proof = activatePro(paidVerification({ txHash: `0x${'cd'.repeat(32)}` }), 'usdt-polygon');
    expect(proof).not.toBeNull();
    expect(proof?.method).toBe('usdt-polygon');
    expect(proof?.network).toBe('polygon');
    expect(getProProof()?.method).toBe('usdt-polygon');
    expect(getProProof()?.network).toBe('polygon');
  });

  it('não ativa com verificação pendente, com falha ou sem hash válido', () => {
    expect(activatePro(paidVerification({ status: 'pending', code: 'not_found' }))).toBeNull();
    expect(activatePro(paidVerification({ status: 'failed', code: 'insufficient' }))).toBeNull();
    expect(activatePro(paidVerification({ txHash: '0x123' }))).toBeNull();
    expect(isPro()).toBe(false);
  });

  it('limpa o acesso local', () => {
    activatePro(paidVerification());
    expect(isPro()).toBe(true);
    clearPro();
    expect(isPro()).toBe(false);
    expect(getProProof()).toBeNull();
  });

  it('aceita comprovantes antigos (Base) e novos (Polygon) ao restaurar', () => {
    setSessionProofForTests({
      plan: 'pro-lifetime',
      method: 'usdc-base',
      txHash: `0x${'11'.repeat(32)}`,
      amountUnits: '6900000',
      paidAt: '2026-12-20T00:00:00.000Z',
      merchantAddress: '0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7',
      network: 'base',
    });
    expect(isPro()).toBe(true);

    setSessionProofForTests({
      plan: 'pro-lifetime',
      method: 'usdt-polygon',
      txHash: `0x${'22'.repeat(32)}`,
      amountUnits: '6900000',
      paidAt: '2026-12-20T00:00:00.000Z',
      merchantAddress: '0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7',
      network: 'polygon',
    });
    expect(isPro()).toBe(true);
    expect(getProProof()?.network).toBe('polygon');
  });
});
