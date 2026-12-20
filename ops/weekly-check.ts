/**
 * Painel operacional do Freela Clara (linha de comando, sem dependências de servidor).
 *
 * Lê:
 *  - token do deed.page no cofre (fora do repositório) e consulta visitas/analytics dos últimos 7 dias;
 *  - blockchain da Base (RPC público) para saldo USDC e transferências recebidas desde o início das vendas;
 *  - cotação USD/BRL apenas como referência (se o serviço estiver disponível).
 *
 * Uso: npm run ops:check
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { PAYMENT_CONFIG } from '../src/config/payment';
import { TRANSFER_TOPIC } from '../src/lib/crypto';

const VAULT_DIR = process.env.FREELA_VAULT_DIR || 'C:/dev/freela-clara-vault';
const TOKEN_FILE = path.join(VAULT_DIR, 'deed-token.txt');
const CONFIG_FILE = path.resolve('ops/revenue-config.json');
const REPORT_FILE = path.resolve('ops/weekly-report.json');
const SLUG = 'freela-clara';

const USDC_DECIMALS = 6;
const formatUsdc = (units: bigint): string => (Number(units) / 10 ** USDC_DECIMALS).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatBrl = (value: number): string => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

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

async function rpc<T>(method: string, params: unknown[]): Promise<{ result: T; url: string }> {
  let lastError: unknown;
  for (const url of PAYMENT_CONFIG.rpcUrls) {
    try {
      return { result: await rpcFrom<T>(url, method, params), url };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Todos os RPCs falharam');
}

async function readStartBlock(): Promise<number> {
  try {
    const existing = JSON.parse(await fs.readFile(CONFIG_FILE, 'utf8')) as { revenueStartBlock?: number };
    if (typeof existing.revenueStartBlock === 'number' && existing.revenueStartBlock > 0) return existing.revenueStartBlock;
  } catch {
    /* primeira execução */
  }
  // Primeira execução: usa o bloco atual como marco inicial das vendas (a carteira acabou de ser criada).
  const { result } = await rpc<string>('eth_blockNumber', []);
  const startBlock = Number.parseInt(result, 16);
  await fs.writeFile(CONFIG_FILE, `${JSON.stringify({ revenueStartBlock: startBlock, startedAt: new Date().toISOString(), note: 'Bloco da rede Base a partir do qual as transferências recebidas entram no painel de receita.' }, null, 2)}\n`, 'utf8');
  return startBlock;
}

async function readRevenue(startBlock: number) {
  const merchant = PAYMENT_CONFIG.merchantAddress;
  const padded = merchant.toLowerCase().replace(/^0x/, '').padStart(64, '0');
  const data = `0x70a08231${padded}`;

  // Saldo atual de USDC (6 casas) na carteira do Freela Clara.
  let balanceUnits = 0n;
  let balanceError: string | null = null;
  try {
    const { result } = await rpc<string>('eth_call', [{ to: PAYMENT_CONFIG.usdcAddress, data }, 'latest']);
    balanceUnits = BigInt(result);
  } catch (error) {
    balanceError = error instanceof Error ? error.message : String(error);
  }

  // Transferências recebidas desde o início (logs filtrados por destinatário).
  const latestRes = await rpc<string>('eth_blockNumber', []);
  const latestBlock = Number.parseInt(latestRes.result, 16);
  const transfers: Array<{ txHash: string; from: string; units: string; usdc: number; blockNumber: number; logIndex: number }> = [];
  let logsError: string | null = null;
  const CHUNK = 10_000;
  try {
    for (let from = startBlock; from <= latestBlock; from += CHUNK) {
      const to = Math.min(latestBlock, from + CHUNK - 1);
      const { result } = await rpc<Array<{ transactionHash: string; topics: string[]; data: string; blockNumber: string; logIndex: string; removed?: boolean }>>('eth_getLogs', [
        {
          address: PAYMENT_CONFIG.usdcAddress,
          fromBlock: `0x${from.toString(16)}`,
          toBlock: `0x${to.toString(16)}`,
          topics: [TRANSFER_TOPIC, null, `0x${padded}`],
        },
      ]);
      for (const log of result) {
        if (log.removed) continue;
        const units = BigInt(log.data);
        transfers.push({
          txHash: log.transactionHash,
          from: `0x${log.topics[1].slice(26)}`.toLowerCase(),
          units: units.toString(),
          usdc: Number(units) / 10 ** USDC_DECIMALS,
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
  return { merchant, balanceUnits: balanceUnits.toString(), balanceUsdc: Number(balanceUnits) / 10 ** USDC_DECIMALS, totalReceivedUnits: totalUnits.toString(), totalReceivedUsdc: Number(totalUnits) / 10 ** USDC_DECIMALS, salesCount: transfers.length, transfers, latestBlock, startBlock, balanceError, logsError, rpc: latestRes.url };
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

const startBlock = await readStartBlock();
const revenue = await readRevenue(startBlock);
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
  priceUsdc: PAYMENT_CONFIG.priceUsdc,
  merchant: PAYMENT_CONFIG.merchantAddress,
  revenue,
  fxUsdBrl: fx,
  estimatedBrlAtReferenceRate: fx ? revenue.totalReceivedUsdc * fx : null,
  visits,
  analytics,
  notes: [
    'Receita bruta em USDC recebida na carteira; não inclui conversão para BRL nem tributos.',
    'O saldo pode ser maior que o total recebido se houver aporte; o total recebido considera apenas Transferências USDC recebidas desde revenueStartBlock.',
    'A cotação USD/BRL é apenas referência do momento da consulta.',
  ],
};
await fs.writeFile(REPORT_FILE, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

console.log('=== Freela Clara — painel operacional ===');
console.log(`Carteira Base: ${revenue.merchant}`);
console.log(`Receita recebida (desde o bloco ${startBlock}): ${formatUsdc(BigInt(revenue.totalReceivedUnits))} USDC em ${revenue.salesCount} transferência(s)`);
console.log(`Saldo atual da carteira: ${formatUsdc(BigInt(revenue.balanceUnits))} USDC`);
if (fx) console.log(`Referência: 1 USD ≈ R$ ${fx.toFixed(2)} | receita ≈ ${formatBrl(revenue.totalReceivedUsdc * fx)} (sem tributos/conversão)`);
if (revenue.balanceError) console.warn('Aviso saldo:', revenue.balanceError);
if (revenue.logsError) console.warn('Aviso logs:', revenue.logsError);
if (visits) {
  const v = visits as { totals?: { visitors?: number; page_views?: number; filtered_bots?: number } };
  console.log(`Visitas (7 dias): ${v.totals?.visitors ?? 0} visitante(s), ${v.totals?.page_views ?? 0} página(s), ${v.totals?.filtered_bots ?? 0} bots filtrados`);
}
if (analytics) {
  const a = analytics as { totals?: { views?: number; bots?: number } };
  console.log(`Analytics (7 dias): ${a.totals?.views ?? 0} visualizações, ${a.totals?.bots ?? 0} de robôs`);
}
console.log(`Relatório salvo em ${REPORT_FILE}`);
