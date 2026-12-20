/**
 * Verificação ao vivo do verificador de pagamentos contra a blockchain real da Base.
 * Não movimenta fundos: escolhe uma transferência USDC recente e usa o destinatário
 * real como "comerciante" temporário, apenas para provar que o parse e a conferência
 * de recibo funcionam com dados reais.
 *
 * Uso: npx tsx ops/verify-live.ts
 */
import { PAYMENT_CONFIG } from '../src/config/payment';
import { TRANSFER_TOPIC, verifyUsdcPayment } from '../src/lib/crypto';

// Os RPCs vêm de PAYMENT_CONFIG.rpcUrls; a chamada direta tenta cada um em cascata.

async function rpcFrom<T>(url: string, method: string, params: unknown[]): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as { result?: T; error?: { message: string } };
  if (json.error) throw new Error(json.error.message);
  return json.result as T;
}

/** Tenta cada RPC público em cascata (alguns limitam taxa ou eth_getLogs). */
async function rpc<T>(method: string, params: unknown[]): Promise<{ result: T; url: string }> {
  const errors: string[] = [];
  for (const url of PAYMENT_CONFIG.rpcUrls) {
    try {
      return { result: await rpcFrom<T>(url, method, params), url };
    } catch (error) {
      errors.push(`${url}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  throw new Error(`Todos os RPCs falharam: ${errors.join(' | ')}`);
}

const blockRes = await rpc<string>('eth_blockNumber', []);
const latest = Number.parseInt(blockRes.result, 16);
const logResults: Array<{ result: Array<{ transactionHash: string; topics: string[]; data: string; blockNumber: string }>; url: string }> = [];
for (const range of [400, 150, 40]) {
  const fromBlock = `0x${Math.max(0, latest - range).toString(16)}`;
  try {
    const res = await rpc<Array<{ transactionHash: string; topics: string[]; data: string; blockNumber: string }>>('eth_getLogs', [
      { address: PAYMENT_CONFIG.usdcAddress, fromBlock, toBlock: 'latest', topics: [TRANSFER_TOPIC] },
    ]);
    if (Array.isArray(res.result) && res.result.length > 0) {
      logResults.push(res);
      break;
    }
  } catch (error) {
    console.warn(`eth_getLogs falhou no intervalo de ${range} blocos: ${error instanceof Error ? error.message : String(error)}`);
  }
}
const logRes = logResults[0];
if (!logRes) throw new Error('Não foi possível obter logs USDC recentes em nenhum RPC público.');
console.log(`RPC dos logs: ${logRes.url} | bloco Base: ${latest}`);
const logs = logRes.result;

const candidates = logs
  .filter((log) => log.topics.length >= 3 && log.data && log.data !== '0x')
  .map((log) => ({
    txHash: log.transactionHash,
    to: `0x${log.topics[2].slice(26)}`.toLowerCase(),
    value: BigInt(log.data),
  }))
  .filter((entry) => entry.value >= 6_900_000n)
  .slice(0, 5);

if (candidates.length === 0) {
  console.error('Nenhuma transferência USDC >= 6,90 encontrada no intervalo recente. Tente novamente.');
  process.exit(1);
}

console.log(`Bloco Base consultado: ${latest} | logs USDC recentes: ${logs.length} | candidatos: ${candidates.length}`);

let approved = 0;
for (const candidate of candidates) {
  const ok = await verifyUsdcPayment(candidate.txHash, {
    merchantAddress: candidate.to,
    requiredUnits: candidate.value,
    minConfirmations: 2,
  });
  const under = await verifyUsdcPayment(candidate.txHash, {
    merchantAddress: candidate.to,
    requiredUnits: candidate.value + 1n,
    minConfirmations: 2,
  });
  const passed = ok.status === 'paid' && under.status === 'failed' && under.code === 'insufficient';
  if (passed) approved += 1;
  console.log(
    `${passed ? 'OK ' : 'FALHA'} | tx ${candidate.txHash.slice(0, 12)}… | valor ${candidate.value} unidades | pago=${ok.status}/${ok.code} | subpagamento=${under.status}/${under.code}`,
  );
  if (approved >= 2) break;
}

if (approved === 0) {
  console.error('O verificador não aprovou nenhuma transação real; investigar.');
  process.exit(1);
}
console.log(`Verificação ao vivo concluída: ${approved} transação(ões) real(is) aprovada(s) e subpagamento recusado.`);
