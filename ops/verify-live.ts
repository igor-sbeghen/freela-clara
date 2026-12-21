/**
 * Verificação ao vivo do verificador de pagamentos contra as blockchains reais
 * das redes aceitas (Base/USDC e Polygon/USDT). Não movimenta fundos: escolhe uma
 * transferência recente do token e usa o destinatário real como "comerciante"
 * temporário, apenas para provar que o parse e a conferência de recibo funcionam
 * com dados reais. Também testa que o mesmo recibo é recusado quando exigimos
 * 1 unidade a mais (subpagamento).
 *
 * Uso: npx tsx ops/verify-live.ts
 */
import { PAYMENT_NETWORK_LIST, type PaymentNetworkConfig } from '../src/config/payment';
import { TRANSFER_TOPIC, verifyUsdcPayment } from '../src/lib/crypto';

async function rpcFrom<T>(url: string, method: string, params: unknown[]): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as { result?: T; error?: { message: string } };
  if (json.error) throw new Error(json.error.message);
  return json.result as T;
}

/** Tenta cada RPC público em cascata (alguns limitam taxa ou eth_getLogs). */
async function rpc<T>(
  network: PaymentNetworkConfig,
  method: string,
  params: unknown[],
  urls: readonly string[] = network.rpcUrls,
): Promise<{ result: T; url: string }> {
  const errors: string[] = [];
  for (const url of urls) {
    try {
      return { result: await rpcFrom<T>(url, method, params), url };
    } catch (error) {
      errors.push(`${url}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  throw new Error(`Todos os RPCs falharam em ${network.networkName}: ${errors.join(' | ')}`);
}

type RawLog = { transactionHash: string; topics: string[]; data: string; blockNumber: string };

let totalApproved = 0;
let networksOk = 0;

for (const network of PAYMENT_NETWORK_LIST) {
  console.log(`\n=== ${network.networkName} · ${network.tokenSymbol} (contrato ${network.tokenAddress}) ===`);
  let networkApproved = 0;
  try {
    const blockRes = await rpc<string>(network, 'eth_blockNumber', []);
    const latest = Number.parseInt(blockRes.result, 16);
    let logs: RawLog[] = [];
    let logsRpc = '';
    for (const range of [400, 150, 40]) {
      const fromBlock = `0x${Math.max(0, latest - range).toString(16)}`;
      try {
        const res = await rpc<RawLog[]>(
          network,
          'eth_getLogs',
          [{ address: network.tokenAddress, fromBlock, toBlock: 'latest', topics: [TRANSFER_TOPIC] }],
          network.logsRpcUrls,
        );
        if (Array.isArray(res.result) && res.result.length > 0) {
          logs = res.result;
          logsRpc = res.url;
          break;
        }
      } catch (error) {
        console.warn(`eth_getLogs falhou em ${range} blocos: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    if (logs.length === 0) throw new Error('não foi possível obter logs recentes do token em nenhum RPC');
    console.log(`RPC dos logs: ${logsRpc} | bloco: ${latest} | logs recentes: ${logs.length}`);

    const candidates = logs
      .filter((log) => log.topics.length >= 3 && log.data && log.data !== '0x')
      .map((log) => ({
        txHash: log.transactionHash,
        to: `0x${log.topics[2].slice(26)}`.toLowerCase(),
        value: BigInt(log.data),
      }))
      .filter((entry) => entry.value >= 6_900_000n)
      .slice(0, 5);

    if (candidates.length === 0) throw new Error('nenhuma transferência >= 6,90 do token encontrada no intervalo recente');

    for (const candidate of candidates) {
      const common = {
        merchantAddress: candidate.to,
        usdcAddress: network.tokenAddress,
        rpcUrls: network.rpcUrls,
        explorerBase: network.explorerBase,
        tokenSymbol: network.tokenSymbol,
        networkName: network.networkName,
        minConfirmations: 2,
      };
      const ok = await verifyUsdcPayment(candidate.txHash, { ...common, requiredUnits: candidate.value });
      const under = await verifyUsdcPayment(candidate.txHash, { ...common, requiredUnits: candidate.value + 1n });
      const passed = ok.status === 'paid' && under.status === 'failed' && under.code === 'insufficient';
      if (passed) {
        networkApproved += 1;
        totalApproved += 1;
      }
      console.log(
        `${passed ? 'OK ' : 'FALHA'} | tx ${candidate.txHash.slice(0, 12)}… | valor ${candidate.value} unidades | pago=${ok.status}/${ok.code} | subpagamento=${under.status}/${under.code}`,
      );
      if (networkApproved >= 2) break;
    }

    if (networkApproved > 0) {
      networksOk += 1;
    } else {
      console.error(`Nenhuma transação real de ${network.tokenSymbol} em ${network.networkName} foi aprovada; investigar.`);
    }
  } catch (error) {
    console.error(`Falha ao verificar ${network.networkName}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

console.log(`\nVerificação ao vivo: ${totalApproved} transação(ões) real(is) aprovada(s) em ${networksOk}/${PAYMENT_NETWORK_LIST.length} redes, com subpagamento recusado.`);
if (networksOk !== PAYMENT_NETWORK_LIST.length) {
  process.exit(1);
}
