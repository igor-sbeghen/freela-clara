import { describe, expect, it, vi } from 'vitest';
import { PAYMENT_CONFIG } from '@/config/payment';
import {
  TRANSFER_TOPIC,
  evaluateReceipt,
  formatUsdcLabel,
  isTxHash,
  normalizeTxHashInput,
  parseUsdcTransfers,
  verifyUsdcPayment,
  type RpcReceipt,
} from '@/lib/crypto';

const USDC = PAYMENT_CONFIG.usdcAddress;
const MERCHANT = PAYMENT_CONFIG.merchantAddress;
const SENDER = '0x1111111111111111111111111111111111111111';
const OTHER = '0x2222222222222222222222222222222222222222';
const TX = `0x${'ab'.repeat(32)}`;

function topicFor(address: string): string {
  return `0x${'0'.repeat(24)}${address.slice(2).toLowerCase()}`;
}

function transferLog(from: string, to: string, units: bigint, token: string = USDC) {
  return {
    address: token,
    topics: [TRANSFER_TOPIC, topicFor(from), topicFor(to)],
    data: `0x${units.toString(16).padStart(64, '0')}`,
  };
}

function makeReceipt(overrides: Partial<RpcReceipt> = {}): RpcReceipt {
  return {
    status: '0x1',
    blockNumber: '0x64', // 100
    transactionHash: TX,
    logs: [transferLog(SENDER, MERCHANT, 6_900_000n)],
    ...overrides,
  };
}

describe('helpers', () => {
  it('valida hash e formata USDC', () => {
    expect(isTxHash(TX)).toBe(true);
    expect(isTxHash('0x123')).toBe(false);
    expect(isTxHash(`0x${'zz'.repeat(32)}`)).toBe(false);
    expect(formatUsdcLabel(6_900_000n)).toBe('6,90 USDC');
  });
});

describe('normalizeTxHashInput', () => {
  it('normaliza hash com 0x, maiúsculas e espaços', () => {
    expect(normalizeTxHashInput(`  0x${'AB'.repeat(32)}  `)).toBe(TX);
  });

  it('aceita hash sem o prefixo 0x', () => {
    expect(normalizeTxHashInput('cd'.repeat(32))).toBe(`0x${'cd'.repeat(32)}`);
  });

  it('extrai o hash de uma URL do explorador', () => {
    expect(normalizeTxHashInput(`https://basescan.org/tx/${TX}`)).toBe(TX);
    expect(normalizeTxHashInput(`https://basescan.org/tx/0x${'EF'.repeat(32)}#eventlog`)).toBe(`0x${'ef'.repeat(32)}`);
  });

  it('devolve o texto limpo quando não há hash reconhecível', () => {
    expect(normalizeTxHashInput('  0x123  ')).toBe('0x123');
    expect(normalizeTxHashInput('')).toBe('');
  });
});

describe('parseUsdcTransfers', () => {
  it('extrai apenas Transfer de USDC destinado ao recebedor', () => {
    const receipt = makeReceipt({
      logs: [
        transferLog(SENDER, MERCHANT, 1_000_000n),
        transferLog(SENDER, OTHER, 9_000_000n),
        transferLog(SENDER, MERCHANT, 9_000_000n, OTHER), // token falso
        { address: USDC, topics: ['0xdeadbeef'], data: '0x01' },
      ],
    });
    const events = parseUsdcTransfers(receipt, USDC, MERCHANT);
    expect(events).toHaveLength(1);
    expect(events[0].value).toBe(1_000_000n);
    expect(events[0].from).toBe(SENDER);
  });

  it('ignora logs malformados sem lançar erro', () => {
    const receipt = { logs: [{ address: USDC, topics: [], data: '0x' }, null as never] } as unknown as RpcReceipt;
    expect(parseUsdcTransfers(receipt, USDC, MERCHANT)).toEqual([]);
  });
});

describe('evaluateReceipt', () => {
  const base = { requiredUnits: 6_900_000n, minConfirmations: 2, currentBlockNumber: 101 };

  it('aprova pagamento exato com confirmações suficientes', () => {
    const result = evaluateReceipt(makeReceipt(), base, TX);
    expect(result.status).toBe('paid');
    expect(result.code).toBe('paid');
    expect(result.receivedUnits).toBe('6900000');
    expect(result.confirmations).toBe(2);
    expect(result.explorerUrl).toBe(`https://basescan.org/tx/${TX}`);
  });

  it('aprova pagamento acima do preço e soma múltiplos transfers', () => {
    const receipt = makeReceipt({ logs: [transferLog(SENDER, MERCHANT, 4_000_000n), transferLog(OTHER, MERCHANT, 3_000_000n)] });
    const result = evaluateReceipt(receipt, base, TX);
    expect(result.status).toBe('paid');
    expect(result.receivedUnits).toBe('7000000');
    expect(result.from).toEqual([SENDER, OTHER]);
  });

  it('recusa valor insuficiente e informa quanto falta', () => {
    const receipt = makeReceipt({ logs: [transferLog(SENDER, MERCHANT, 5_000_000n)] });
    const result = evaluateReceipt(receipt, base, TX);
    expect(result.status).toBe('failed');
    expect(result.code).toBe('insufficient');
    expect(result.receivedUnits).toBe('5000000');
    expect(result.missingUnits).toBe('1900000');
    expect(result.message).toContain('5,00 USDC');
    expect(result.message).toContain('1,90 USDC');
  });

  it('recusa transação sem pagamento para a carteira correta', () => {
    const receipt = makeReceipt({ logs: [transferLog(SENDER, OTHER, 6_900_000n)] });
    const result = evaluateReceipt(receipt, base, TX);
    expect(result.status).toBe('failed');
    expect(result.code).toBe('insufficient');
    expect(result.receivedUnits).toBe('0');
    expect(result.message).toContain('Não encontramos');
  });

  it('recusa transação revertida', () => {
    const result = evaluateReceipt(makeReceipt({ status: '0x0' }), base, TX);
    expect(result.status).toBe('failed');
    expect(result.code).toBe('transaction_failed');
  });

  it('aguarda confirmações', () => {
    const result = evaluateReceipt(makeReceipt(), { ...base, currentBlockNumber: 100 }, TX);
    expect(result.status).toBe('pending');
    expect(result.code).toBe('confirming');
    expect(result.confirmations).toBe(1);
    expect(result.receivedUnits).toBe('6900000');
  });

  it('trata recibo ausente como ainda não encontrado', () => {
    const result = evaluateReceipt(null, base, TX);
    expect(result.status).toBe('pending');
    expect(result.code).toBe('not_found');
  });

  it('avalia pagamento em USDT na Polygon com mensagens e explorador específicos', () => {
    const polygonUsdt = '0xc2132D05D31c914a87C6611C10748AEb04B58e8F';
    const receipt = makeReceipt({ logs: [transferLog(SENDER, MERCHANT, 6_900_000n, polygonUsdt)] });
    const result = evaluateReceipt(
      receipt,
      {
        ...base,
        usdcAddress: polygonUsdt,
        tokenSymbol: 'USDT',
        networkName: 'Polygon',
        explorerBase: 'https://polygonscan.com',
      },
      TX,
    );
    expect(result.status).toBe('paid');
    expect(result.receivedUnits).toBe('6900000');
    expect(result.message).toContain('6,90 USDT');
    expect(result.message).toContain('Polygon');
    expect(result.explorerUrl).toBe(`https://polygonscan.com/tx/${TX}`);
  });

  it('recusa transação da Base ao verificar como Polygon (token errado)', () => {
    const polygonUsdt = '0xc2132D05D31c914a87C6611C10748AEb04B58e8F';
    const result = evaluateReceipt(
      makeReceipt(),
      {
        ...base,
        usdcAddress: polygonUsdt,
        tokenSymbol: 'USDT',
        networkName: 'Polygon',
        explorerBase: 'https://polygonscan.com',
      },
      TX,
    );
    expect(result.status).toBe('failed');
    expect(result.code).toBe('insufficient');
    expect(result.message).toContain('USDT');
    expect(result.message).toContain('Polygon');
  });

  it('formata rótulo com o símbolo do token escolhido', () => {
    expect(formatUsdcLabel(6_900_000n, 'USDT')).toBe('6,90 USDT');
  });
});

function mockFetch(handlers: Record<string, (method: string, params: unknown[]) => unknown>) {
  return vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const body = JSON.parse(String(init?.body ?? '{}')) as { id: number; method: string; params: unknown[] };
    const handler = handlers[url];
    if (!handler) throw new Error(`URL inesperada: ${url}`);
    const result = handler(body.method, body.params);
    return new Response(JSON.stringify({ jsonrpc: '2.0', id: body.id, result }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }) as unknown as typeof fetch;
}

describe('verifyUsdcPayment', () => {
  it('rejeita hash inválido sem chamar RPC', async () => {
    const fetchImpl = vi.fn() as unknown as typeof fetch;
    const result = await verifyUsdcPayment('0x123', { fetchImpl });
    expect(result.status).toBe('failed');
    expect(result.code).toBe('invalid_hash');
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('consulta o RPC, exige confirmações e aprova', async () => {
    const fetchImpl = mockFetch({
      'https://rpc-a': (method) => (method === 'eth_getTransactionReceipt' ? makeReceipt() : '0x65'), // 101
    });
    const result = await verifyUsdcPayment(TX, {
      fetchImpl,
      rpcUrls: ['https://rpc-a'],
      merchantAddress: MERCHANT,
      usdcAddress: USDC,
      requiredUnits: '6900000',
      minConfirmations: 2,
    });
    expect(result.status).toBe('paid');
    expect(result.confirmations).toBe(2);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it('faz fallback quando o primeiro RPC falha ou não conhece a transação', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const body = JSON.parse(String(init?.body ?? '{}')) as { id: number; method: string; params: unknown[] };
      if (url === 'https://rpc-a') {
        if (body.method === 'eth_getTransactionReceipt') throw new Error('timeout');
        return new Response('erro', { status: 502 });
      }
      if (url === 'https://rpc-b') {
        const result = body.method === 'eth_getTransactionReceipt' ? null : '0x65';
        return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result }), { status: 200 });
      }
      const result = body.method === 'eth_getTransactionReceipt' ? makeReceipt() : '0x65';
      return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result }), { status: 200 });
    }) as unknown as typeof fetch;

    const result = await verifyUsdcPayment(TX, {
      fetchImpl,
      rpcUrls: ['https://rpc-a', 'https://rpc-b', 'https://rpc-c'],
      merchantAddress: MERCHANT,
      usdcAddress: USDC,
      requiredUnits: '6900000',
      minConfirmations: 2,
    });
    expect(result.status).toBe('paid');
  });

  it('informa quando nenhum RPC responde', async () => {
    const fetchImpl = vi.fn(async () => {
      throw new Error('offline');
    }) as unknown as typeof fetch;
    const result = await verifyUsdcPayment(TX, { fetchImpl, rpcUrls: ['https://rpc-a', 'https://rpc-b'] });
    expect(result.status).toBe('error');
    expect(result.code).toBe('rpc_unavailable');
  });

  it('trata RPC que responde null como transação ainda não encontrada', async () => {
    const fetchImpl = mockFetch({ 'https://rpc-a': () => null });
    const result = await verifyUsdcPayment(TX, { fetchImpl, rpcUrls: ['https://rpc-a'] });
    expect(result.status).toBe('pending');
    expect(result.code).toBe('not_found');
  });
});
