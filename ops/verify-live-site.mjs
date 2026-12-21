/**
 * Verificação do site público https://freela-clara.deed.page/:
 * - todas as URLs do sitemap respondem 200, com título, descrição, canonical e um h1;
 * - todos os links internos das páginas (incluindo PDFs e imagens de exemplo) respondem < 400;
 * - todas as imagens com src carregam;
 * - nenhum erro de console/página nas páginas verificadas;
 * - checkout abre, QR Code carrega e hash inválido mostra erro (sem enviar transação).
 *
 * Uso: node ops/verify-live-site.mjs
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';

const ORIGIN = process.env.FREELA_LIVE_ORIGIN || 'https://freela-clara.deed.page';
const sitemapUrl = `${ORIGIN}/sitemap-index.xml`;

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, locale: 'pt-BR' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
page.on('console', (message) => {
  if (message.type() !== 'error') return;
  const location = message.location().url ?? '';
  // O teste explícito da página 404 gera um 404 de documento no console; não é um recurso quebrado.
  if (location.includes('rota-que-nao-existe')) return;
  errors.push(`console: ${message.text()} @ ${location || 'sem URL'}`);
});

const report = { origin: ORIGIN, checkedAt: new Date().toISOString(), sitemapUrls: [], internalLinks: {}, pages: [], errors: [] };

// 1. Sitemap
const indexXml = await (await context.request.get(sitemapUrl)).text();
const childSitemaps = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = new Set();
for (const child of childSitemaps) {
  const xml = await (await context.request.get(child)).text();
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(match[1]);
}
report.sitemapUrls = [...urls];

// 2. Páginas do sitemap
const internalLinks = new Set();
for (const url of urls) {
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  const status = response?.status() ?? 0;
  const info = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
    h1Count: document.querySelectorAll('h1').length,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    brokenImages: Array.from(document.images)
      .filter((img) => {
        const src = img.getAttribute('src');
        return Boolean(src) && img.complete && img.naturalWidth === 0;
      })
      .map((img) => img.getAttribute('src')),
    links: Array.from(document.querySelectorAll('a[href]'))
      .map((a) => a.getAttribute('href') ?? '')
      .filter((href) => href.startsWith('/') && !href.startsWith('//')),
  }));
  for (const href of info.links) internalLinks.add(href.split('#')[0]);
  report.pages.push({ url, status, ...info, links: undefined });
  if (status !== 200) errors.push(`status ${status} em ${url}`);
  if (!info.title) errors.push(`sem título em ${url}`);
  if (!info.description) errors.push(`sem description em ${url}`);
  if (info.h1Count !== 1) errors.push(`h1 count ${info.h1Count} em ${url}`);
  if (!info.canonical.startsWith(ORIGIN)) errors.push(`canonical inesperado em ${url}: ${info.canonical}`);
  if (info.overflow > 1) errors.push(`overflow horizontal ${info.overflow}px em ${url}`);
  if (info.brokenImages.length) errors.push(`imagens quebradas em ${url}: ${info.brokenImages.join(', ')}`);
}

// 3. Links internos (páginas, PDFs de exemplo, etc.)
for (const href of [...internalLinks].sort()) {
  if (!href) continue;
  const response = await context.request.get(`${ORIGIN}${href}`, { failOnStatusCode: false });
  const status = response.status();
  report.internalLinks[href] = status;
  if (status >= 400) errors.push(`link interno ${href} respondeu ${status}`);
}

// 4. 404 e arquivos especiais
const notFound = await page.goto(`${ORIGIN}/rota-que-nao-existe-${Date.now()}`, { waitUntil: 'domcontentloaded' });
report.notFoundStatus = notFound?.status();
if (report.notFoundStatus !== 404) errors.push(`página inexistente respondeu ${report.notFoundStatus}`);
const robots = await context.request.get(`${ORIGIN}/robots.txt`);
report.robotsStatus = robots.status();
if (report.robotsStatus !== 200) errors.push('robots.txt não respondeu 200');

// 5. Checkout na página Pro: QR carrega e hash inválido exibe erro
await page.goto(`${ORIGIN}/pro`, { waitUntil: 'networkidle' });
await page.locator('.price-card [data-open-checkout]').click();
await page.locator('#checkout-dialog').waitFor({ state: 'visible' });
await page.locator('[data-pay-qr] img').waitFor({ state: 'visible', timeout: 8000 });
const qrLoaded = await page.locator('[data-pay-qr] img').evaluate((img) => img.complete && img.naturalWidth > 0);
await page.locator('[data-checkout-tx]').fill('0x123');
await page.locator('[data-checkout-verify]').click();
const invalidText = await page.locator('[data-checkout-status]').textContent();
if (!qrLoaded) errors.push('QR Code do checkout não carregou');
if (!invalidText?.includes('Hash inválido')) errors.push('Mensagem de hash inválido não apareceu');

// 5b. Aba Polygon/USDT: contrato oficial, valor em USDT e consulta real aos RPCs da Polygon
// com um hash válido inexistente (não movimenta fundos; só prova que o navegador alcança os RPCs).
await page.locator('[data-network-tab="polygon-usdt"]').click();
const polygonAmount = (await page.locator('[data-pay-amount-label]').textContent())?.trim() ?? '';
const polygonContract = (await page.locator('[data-pay-warning-contract]').textContent())?.trim() ?? '';
const polygonNetwork = (await page.locator('[data-pay-warning-network]').textContent())?.trim() ?? '';
const polygonQrLoaded = await page
  .locator('[data-pay-qr] img')
  .evaluate((img) => img.complete && img.naturalWidth > 0)
  .catch(() => false);
if (polygonAmount !== '6,90 USDT') errors.push(`Aba Polygon não exibiu 6,90 USDT (exibiu "${polygonAmount}")`);
if (polygonContract.toLowerCase() !== '0xc2132d05d31c914a87c6611c10748aeb04b58e8f') {
  errors.push(`Contrato USDT da Polygon inesperado: "${polygonContract}"`);
}
if (polygonNetwork !== 'Polygon') errors.push(`Aba Polygon não exibiu a rede Polygon (exibiu "${polygonNetwork}")`);
if (!polygonQrLoaded) errors.push('QR Code não carregou na aba Polygon');

let polygonRpcMessage = '';
try {
  await page.locator('[data-checkout-tx]').fill(`0x${'11'.repeat(32)}`);
  await page.locator('[data-checkout-verify]').click();
  await page.waitForFunction(
    () => {
      const el = document.querySelector('[data-checkout-status]');
      const text = el?.textContent ?? '';
      if (!el || el.hasAttribute('hidden') || text.includes('Verificando')) return false;
      return text.includes('Ainda não encontramos') || text.includes('Não conseguimos consultar') || text.includes('não foi concluída');
    },
    null,
    { timeout: 90_000 },
  );
  polygonRpcMessage = (await page.locator('[data-checkout-status]').textContent())?.trim() ?? '';
} catch {
  polygonRpcMessage = (await page.locator('[data-checkout-status]').textContent())?.trim() ?? '';
}
report.checkout = {
  qrLoaded,
  invalidHashMessage: invalidText?.trim(),
  polygon: { amount: polygonAmount, contract: polygonContract, network: polygonNetwork, qrLoaded: polygonQrLoaded, rpcMessage: polygonRpcMessage },
};
if (!polygonRpcMessage.includes('não encontramos essa transação na rede Polygon')) {
  errors.push(`Consulta real aos RPCs da Polygon não retornou a mensagem esperada: "${polygonRpcMessage}"`);
}
await page.keyboard.press('Escape');

report.errors = errors;
await browser.close();

await fs.mkdir(path.resolve('ops'), { recursive: true });
await fs.writeFile(path.resolve('ops/live-verification.json'), `${JSON.stringify(report, null, 2)}\n`, 'utf8');

console.log(`Páginas no sitemap: ${urls.size} | links internos verificados: ${Object.keys(report.internalLinks).length}`);
console.log(`404: ${report.notFoundStatus} | robots: ${report.robotsStatus} | checkout QR: ${qrLoaded}`);
console.log(`Checkout Polygon: ${report.checkout.polygon.amount} | contrato ${report.checkout.polygon.contract} | QR: ${report.checkout.polygon.qrLoaded}`);
console.log(`RPC Polygon (hash inexistente): ${report.checkout.polygon.rpcMessage}`);
console.log(errors.length === 0 ? 'SITE PÚBLICO VERIFICADO: nenhum problema encontrado.' : `PROBLEMAS ENCONTRADOS (${errors.length}):\n- ${errors.join('\n- ')}`);
process.exit(errors.length === 0 ? 0 : 1);
