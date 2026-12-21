/**
 * Painel operacional do Freela Clara (linha de comando, sem dependências de servidor).
 *
 * Lê:
 *  - token do deed.page no cofre (fora do repositório) e consulta visitas/analytics dos últimos 7 dias;
 *  - blockchains das redes aceitas (Base/USDC e Polygon/USDT, via RPC público) para saldo e transferências
 *    recebidas desde o início das vendas em cada rede;
 *  - cotação USD/BRL apenas como referência (se o serviço estiver disponível).
 *
 * Uso: npm run ops:check
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import {
  PAYMENT_NETWORK_LIST,
  PAYMENT_CONFIG,
  type PaymentNetworkConfig,
  type PaymentNetworkId,
} from '../src/config/payment';
import { TRANSFER_TOPIC } from '../src/lib/crypto';

const VAULT_DIR = process.env.FREELA_VAULT_DIR || 'C:/dev/freela-clara-vault';
const TOKEN_FILE = path.join(VAULT_DIR, 'deed-token.txt');
const CONFIG_FILE = path.resolve('ops/revenue-config.json');
const REPORT_FILE = path.resolve('ops/weekly-report.json');
const SLUG = 'freela-clara';

const formatUnits = (units: bigint, decimals: number): string =>
  (Number(units) / 10 ** decimals).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatBrl = (value: number): string => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

interface RevenueConfig {
  revenueStartBlock?: number;
  startBlocks?: Partial<Record<PaymentNetworkId, number>>;
  startedAt?: string;
  updatedAt?: string;
  note?: string;
}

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

async function rpc<T>(
  network: PaymentNetworkConfig,
  method: string,
  params: unknown[],
  urls: readonly string[] = network.rpcUrls,
): Promise<{ result: T; url: string }> {
  let lastError: unknown;
  for (const url of urls) {
    try {
      return { result: await rpcFrom<T>(url, method, params), url };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error(`Todos os RPCs falharam em ${network.networkName}`);
}

/**
 * Bloco inicial por rede. Mantém compatibilidade com o formato antigo (revenueStartBlock só da Base)
 * e grava o formato novo com um bloco por rede na primeira execução de cada uma.
 */
async function readStartBlocks(): Promise<Record<PaymentNetworkId, number>> {
  let existing: RevenueConfig = {};
  try {
    existing = JSON.parse(await fs.readFile(CONFIG_FILE, 'utf8')) as RevenueConfig;
  } catch {
    /* primeira execução */
  }

  const blocks = {} as Record<PaymentNetworkId, number>;
  let needsWrite = !existing.startBlocks;
  for (const network of PAYMENT_NETWORK_LIST) {
    const saved =
      existing.startBlocks?.[network.id] ?? (network.id === 'base-usdc' ? existing.revenueStartBlock : undefined);
    if (typeof saved === 'number' && saved > 0) {
      blocks[network.id] = saved;
    } else {
      // Primeira execução nesta rede: usa o bloco atual como marco inicial das vendas.
      const { result } = await rpc<string>(network, 'eth_blockNumber', []);
      blocks[network.id] = Number.parseInt(result, 16);
      needsWrite = true;
    }
  }

  if (needsWrite) {
    const now = new Date().toISOString();
    const config: RevenueConfig = {
      startBlocks: blocks,
      startedAt: existing.startedAt ?? now,
      updatedAt: now,
      note: 'Bloco inicial por rede a partir do qual as transferências recebidas entram no painel de receita.',
    };
    await fs.writeFile(CONFIG_FILE, `${JSON.stringify(config, null, 2)}\n`, 'utf8');
  }
  return blocks;
}

async function readNetworkRevenue(network: PaymentNetworkConfig, startBlock: number) {
  const merchant = PAYMENT_CONFIG.merchantAddress;
  const decimals = network.tokenDecimals;
  const divisor = 10n ** BigInt(decimals);
  const padded = merchant.toLowerCase().replace(/^0x/, '').padStart(64, '0');
  const data = `0x70a08231${padded}`;

  // Saldo atual do token na carteira do Freela Clara.
  let balanceUnits = 0n;
  let balanceError: string | null = null;
  try {
    const { result } = await rpc<string>(network, 'eth_call', [{ to: network.tokenAddress, data }, 'latest']);
    balanceUnits = BigInt(result);
  } catch (error) {
    balanceError = error instanceof Error ? error.message : String(error);
  }

  // Transferências recebidas desde o início (logs filtrados por destinatário).
  let latestBlock: number | null = null;
  let rpcUrl: string | null = null;
  const transfers: Array<{
    network: PaymentNetworkId;
    tokenSymbol: string;
    txHash: string;
    from: string;
    units: string;
    amount: number;
    blockNumber: number;
    logIndex: number;
  }> = [];
  let logsError: string | null = null;
  const CHUNK = 10_000;
  try {
    const latestRes = await rpc<string>(network, 'eth_blockNumber', []);
    latestBlock = Number.parseInt(latestRes.result, 16);
    rpcUrl = latestRes.url;
    for (let from = startBlock; from <= latestBlock; from += CHUNK) {
      const to = Math.min(latestBlock, from + CHUNK - 1);
      const { result } = await rpc<
        Array<{ transactionHash: string; topics: string[]; data: string; blockNumber: string; logIndex: string; removed?: boolean }>
      >(
        network,
        'eth_getLogs',
        [
          {
            address: network.tokenAddress,
            fromBlock: `0x${from.toString(16)}`,
            toBlock: `0x${to.toString(16)}`,
            topics: [TRANSFER_TOPIC, null, `0x${padded}`],
          },
        ],
        network.logsRpcUrls,
      );
      for (const log of result) {
        if (log.removed) continue;
        const units = BigInt(log.data);
        transfers.push({
          network: network.id,
          tokenSymbol: network.tokenSymbol,
          txHash: log.transactionHash,
          from: `0x${log.topics[1].slice(26)}`.toLowerCase(),
          units: units.toString(),
          amount: Number(units) / 10 ** decimals,
          blockNumber: Number.parseInt(log.blockNumber, 16),
          logIndex: Number.parseInt(log.logIndex, 16),
        });
      }
    }
  } catch (error) {
    logsError = error instanceof Error ? error.message : String(error);
  }

  transfers.sort((a, b) => a.blockNumber - b.blockNumber || a.logIndex - b.logIndex);
  const totalUnits = transfers.reduce((sum, item) => sum + BigInt(item.units), 0n);
  const toUsd = (units: bigint): number => Number((units * 1_000_000n) / divisor) / 1_000_000;

  return {
    network: network.networkName,
    tokenSymbol: network.tokenSymbol,
    tokenAddress: network.tokenAddress,
    merchant,
    startBlock,
    latestBlock,
    rpc: rpcUrl,
    balanceUnits: balanceUnits.toString(),
    balanceUsd: toUsd(balanceUnits),
    totalReceivedUnits: totalUnits.toString(),
    totalReceivedUsd: toUsd(totalUnits),
    salesCount: transfers.length,
    transfers,
    balanceError,
    logsError,
  };
}

async function fetchDeed(pathname: string, token: string) {
  const res = await fetch(`https://deed.page${pathname}`, { headers: { authorization: `Bearer ${token}`, 'x-client': 'OpenCode Agent' }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`deed.page HTTP ${res.status}`);
  return res.json();
}

async function fetchFx(): Promise<number | null> {
  try {
    const res = await fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL', { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const json = (await res.json()) as { USDBRL?: { bid?: string } };
    const bid = Number(json.USDBRL?.bid);
    return Number.isFinite(bid) ? bid : null;
  } catch {
    return null;
  }
}

let token = '';
try {
  token = (await fs.readFile(TOKEN_FILE, 'utf8')).trim();
} catch {
  console.warn('Token do deed.page não encontrado no cofre; o painel seguirá sem analytics de visitas.');
}

const startBlocks = await readStartBlocks();
const networkResults = await Promise.all(
  PAYMENT_NETWORK_LIST.map((network) => readNetworkRevenue(network, startBlocks[network.id])),
);

// Totais agregados (USDC e USDT são lastreados em dólar; cada token tem 6 casas decimais).
let balanceUnitsTotal = 0n;
let receivedUnitsTotal = 0n;
let salesCount = 0;
const networksReport: Record<string, unknown> = {};
const allTransfers: Array<Record<string, unknown>> = [];
for (const item of networkResults) {
  balanceUnitsTotal += BigInt(item.balanceUnits);
  receivedUnitsTotal += BigInt(item.totalReceivedUnits);
  salesCount += item.salesCount;
  allTransfers.push(...item.transfers);
  networksReport[item.network.toLowerCase()] = item;
}
const balanceUsdTotal = Number(balanceUnitsTotal) / 1_000_000;
const receivedUsdTotal = Number(receivedUnitsTotal) / 1_000_000;

const revenue = {
  merchant: PAYMENT_CONFIG.merchantAddress,
  balanceUnits: balanceUnitsTotal.toString(),
  balanceUsd: balanceUsdTotal,
  totalReceivedUnits: receivedUnitsTotal.toString(),
  totalReceivedUsd: receivedUsdTotal,
  salesCount,
  // Aliases legados (quando a única rede era a Base/USDC).
  balanceUsdc: balanceUsdTotal,
  totalReceivedUsdc: receivedUsdTotal,
  networks: networksReport,
  transfers: allTransfers,
};

const fx = await fetchFx();

let visits: unknown = null;
let analytics: unknown = null;
if (token) {
  try {
    visits = await fetchDeed(`/v1/sites/${SLUG}/visits`, token);
  } catch (error) {
    console.warn('Não foi possível ler as visitas:', error instanceof Error ? error.message : String(error));
  }
  try {
    analytics = await fetchDeed(`/v1/sites/${SLUG}/analytics`, token);
  } catch (error) {
    console.warn('Não foi possível ler o analytics:', error instanceof Error ? error.message : String(error));
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  product: 'Freela Clara Pro',
  priceUsd: PAYMENT_CONFIG.priceUsdc,
  priceUsdc: PAYMENT_CONFIG.priceUsdc,
  merchant: PAYMENT_CONFIG.merchantAddress,
  revenue,
  fxUsdBrl: fx,
  estimatedBrlAtReferenceRate: fx ? receivedUsdTotal * fx : null,
  visits,
  analytics,
  notes: [
    'Receita bruta em stablecoins (USDC na Base e USDT na Polygon) recebida na carteira; não inclui conversão para BRL nem tributos.',
    'O saldo pode ser maior que o total recebido se houver aporte; o total recebido considera apenas Transferências dos tokens desde o bloco inicial de cada rede em ops/revenue-config.json.',
    'A cotação USD/BRL é apenas referência do momento da consulta.',
  ],
};
await fs.writeFile(REPORT_FILE, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

const formatUsd = (value: number): string => value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

console.log('=== Freela Clara — painel operacional ===');
console.log(`Carteira (mesmo endereço EVM): ${revenue.merchant}`);
for (const item of networkResults) {
  console.log(
    `[${item.network} · ${item.tokenSymbol}] receita desde o bloco ${item.startBlock}: ${formatUnits(BigInt(item.totalReceivedUnits), 6)} ${item.tokenSymbol} em ${item.salesCount} transferência(s) | saldo: ${formatUnits(BigInt(item.balanceUnits), 6)} ${item.tokenSymbol}`,
  );
  if (item.balanceError) console.warn(`  Aviso saldo (${item.network}):`, item.balanceError);
  if (item.logsError) console.warn(`  Aviso logs (${item.network}):`, item.logsError);
}
console.log(`Receita total: ${formatUsd(receivedUsdTotal)} USD em ${salesCount} transferência(s) | saldo total: ${formatUsd(balanceUsdTotal)} USD`);
if (fx) console.log(`Referência: 1 USD ≈ R$ ${fx.toFixed(2)} | receita ≈ ${formatBrl(receivedUsdTotal * fx)} (sem tributos/conversão)`);
if (visits) {
  const v = visits as { totals?: { visitors?: number; page_views?: number; filtered_bots?: number } };
  console.log(`Visitas (7 dias): ${v.totals?.visitors ?? 0} visitante(s), ${v.totals?.page_views ?? 0} página(s), ${v.totals?.filtered_bots ?? 0} bots filtrados`);
}
if (analytics) {
  const a = analytics as { totals?: { views?: number; bots?: number } };
  console.log(`Analytics (7 dias): ${a.totals?.views ?? 0} visualizações, ${a.totals?.bots ?? 0} de robôs`);
}
console.log(`Relatório salvo em ${REPORT_FILE}`);
