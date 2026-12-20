/**
 * Captura telas do site (desktop e mobile) para inspeção visual.
 * Uso: node ops/screenshots.mjs   (requer build em dist/)
 */
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = 4322;
const BASE = `http://127.0.0.1:${PORT}`;
const outDir = path.resolve('ops/screenshots');
await fs.mkdir(outDir, { recursive: true });

const server = spawn(`npm run preview -- --host 127.0.0.1 --port ${PORT}`, {
  shell: true,
  stdio: 'ignore',
});

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(BASE, { signal: AbortSignal.timeout(1500) });
      if (res.ok) return;
    } catch {
      /* tenta de novo */
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('Preview não respondeu');
}

const browser = await chromium.launch();
try {
  await waitForServer();

  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'pt-BR' });
  const page = await desktop.newPage();

  const shot = async (name, opts = {}) => {
    await page.screenshot({ path: path.join(outDir, `${name}.png`), ...opts });
    console.log('capturado', name);
  };

  // Home
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await shot('d-home-hero');
  await page.locator('#ferramentas').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await shot('d-home-ferramentas', { fullPage: false });
  await page.locator('.sample-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await shot('d-home-amostra', { fullPage: false });
  await page.locator('#pro').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await shot('d-home-pro', { fullPage: false });
  await page.locator('.section-dark').last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await shot('d-home-privacidade', { fullPage: false });
  await page.locator('.site-footer').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await shot('d-home-footer', { fullPage: false });
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot('d-home-full', { fullPage: true });

  // Precificador
  await page.goto(`${BASE}/precificador`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await shot('d-calc-hero');
  await page.locator('.calc-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await shot('d-calc-grid', { fullPage: false });

  // Orçamento preenchido
  await page.goto(`${BASE}/orcamento`, { waitUntil: 'networkidle' });
  await page.locator('[data-profile-details]').evaluate((el) => { el.open = true; });
  const setVal = async (selector, value) => { await page.locator(selector).first().fill(value); };
  await setVal('[data-profile-field="businessName"]', 'Ana Martins Design');
  await setVal('[data-profile-field="name"]', 'Ana Martins');
  await setVal('[data-profile-field="document"]', '123.456.789-00');
  await setVal('[data-profile-field="email"]', 'ana@anamartins.design');
  await setVal('[data-profile-field="phone"]', '(11) 99999-0000');
  await setVal('[data-profile-field="address"]', 'Rua das Flores, 10 — São Paulo/SP');
  await setVal('[data-profile-field="pixKey"]', 'ana@anamartins.design');
  await page.setInputFiles('[data-logo-input]', path.resolve('tests/fixtures/logo.png'));
  await setVal('[name="clientName"]', 'Loja Exemplo Ltda.');
  await setVal('[name="clientDocument"]', '12.345.678/0001-90');
  await setVal('[name="clientEmail"]', 'contato@lojaexemplo.com.br');
  await setVal('[name="title"]', 'Site institucional');
  await setVal('#orcamento-form textarea[name="description"]', 'Criação de site responsivo com cinco páginas, painel de conteúdo e treinamento de uso.');
  const row1 = page.locator('[data-item-row]').nth(0);
  await row1.locator('[data-item-field="description"]').fill('Design de interface responsiva');
  await row1.locator('[data-item-field="quantity"]').fill('1');
  await row1.locator('[data-item-field="unitPrice"]').fill('2.400,00');
  await page.locator('[data-add-item]').click();
  const row2 = page.locator('[data-item-row]').nth(1);
  await row2.locator('[data-item-field="description"]').fill('Desenvolvimento front-end');
  await row2.locator('[data-item-field="quantity"]').fill('32');
  await row2.locator('[data-item-field="unitPrice"]').fill('150,00');
  await page.locator('[data-add-item]').click();
  const row3 = page.locator('[data-item-row]').nth(2);
  await row3.locator('[data-item-field="description"]').fill('Treinamento e publicação');
  await row3.locator('[data-item-field="quantity"]').fill('2');
  await row3.locator('[data-item-field="unitPrice"]').fill('250,00');
  await setVal('[name="discount"]', '200,00');
  await setVal('[name="paymentTerms"]', '50% na aprovação da proposta e 50% na entrega final, via Pix.');
  await setVal('[name="deadline"]', '30 dias após o envio dos conteúdos e acessos necessários.');
  await setVal('[name="notes"]', 'A proposta inclui duas rodadas de ajustes por etapa. Não inclui hospedagem e domínio.');
  await page.locator('[data-profile-details]').evaluate((el) => { el.open = false; });
  await page.waitForTimeout(500);
  await shot('d-orcamento-hero');
  await page.locator('.doc-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await shot('d-orcamento-editor', { fullPage: false });

  // Recibo preenchido
  await page.goto(`${BASE}/recibo`, { waitUntil: 'networkidle' });
  await page.locator('[data-profile-details]').evaluate((el) => { el.open = false; });
  await setVal('[name="city"]', 'São Paulo');
  await setVal('[name="payerName"]', 'Loja Exemplo Ltda.');
  await setVal('[name="payerDocument"]', '12.345.678/0001-90');
  await setVal('[name="amount"]', '3.200,50');
  await setVal('[name="referent"]', 'Primeira parcela dos serviços de design e desenvolvimento do site institucional');
  await setVal('[name="notes"]', 'Saldo de R$ 3.200,50 para a entrega final.');
  await page.locator('.doc-grid').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await shot('d-recibo-editor', { fullPage: false });

  // Contrato preenchido, com Pro ativo para visualizar o botão sem cadeado
  await page.addInitScript(() => {
    localStorage.setItem('freela-clara:v1:pro', JSON.stringify({ plan: 'pro-lifetime', method: 'usdc-base', txHash: '0x' + 'ab'.repeat(32), amountUnits: '6900000', paidAt: new Date().toISOString(), merchantAddress: '0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7', network: 'base' }));
  });
  await page.goto(`${BASE}/contrato`, { waitUntil: 'networkidle' });
  await setVal('[name="city"]', 'São Paulo');
  await setVal('[name="forumCity"]', 'São Paulo');
  await setVal('[name="clientName"]', 'Loja Exemplo Ltda.');
  await setVal('[name="clientDocument"]', '12.345.678/0001-90');
  await setVal('[name="clientEmail"]', 'contato@lojaexemplo.com.br');
  await setVal('[name="clientAddress"]', 'Av. Central, 100 — São Paulo/SP');
  await setVal('[name="projectTitle"]', 'Site institucional');
  await setVal('[name="projectDescription"]', 'Criação de site responsivo com cinco páginas, painel de conteúdo e treinamento de uso para a equipe da Loja Exemplo.');
  await setVal('[name="deliverables"]', 'Layout das cinco páginas\nPublicação do site\nTreinamento de uso do painel');
  await setVal('[name="deadline"]', '2027-01-31');
  await setVal('[name="totalValue"]', '6.400,00');
  await setVal('[name="paymentTerms"]', '50% na assinatura e 50% na entrega final, via Pix.');
  await setVal('[name="revisions"]', 'Duas rodadas de ajustes incluídas');
  await page.locator('#contrato-form .editor-section').first().scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -90));
  await page.waitForTimeout(600);
  await shot('d-contrato-editor', { fullPage: false });

  // Página Pro + checkout (contexto limpo, sem Pro ativo)
  const cleanCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'pt-BR' });
  const cp = await cleanCtx.newPage();
  const cshot = async (name, opts = {}) => {
    await cp.screenshot({ path: path.join(outDir, `${name}.png`), ...opts });
    console.log('capturado', name);
  };
  await cp.goto(`${BASE}/pro`, { waitUntil: 'networkidle' });
  await cp.waitForTimeout(500);
  await cshot('d-pro-hero');
  await cp.locator('.price-card [data-open-checkout]').click();
  await cp.waitForTimeout(700);
  await cshot('d-checkout');
  await cp.keyboard.press('Escape');

  // Artigo
  await cp.goto(`${BASE}/conteudo/quanto-cobrar-por-hora-freelancer`, { waitUntil: 'networkidle' });
  await cp.waitForTimeout(500);
  await cshot('d-artigo-top');
  await cleanCtx.close();

  // Mobile
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'pt-BR' });
  const mp = await mobile.newPage();
  const mshot = async (name, opts = {}) => {
    await mp.screenshot({ path: path.join(outDir, `${name}.png`), ...opts });
    console.log('capturado', name);
  };
  await mp.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await mp.waitForTimeout(600);
  await mshot('m-home-hero');
  await mp.goto(`${BASE}/precificador`, { waitUntil: 'networkidle' });
  await mp.waitForTimeout(400);
  await mshot('m-calc-top');
  await mp.locator('.calc-results').scrollIntoViewIfNeeded();
  await mp.waitForTimeout(500);
  await mshot('m-calc-resultados');
  await mp.goto(`${BASE}/orcamento`, { waitUntil: 'networkidle' });
  await mp.locator('[data-profile-details]').evaluate((el) => { el.open = true; });
  await mp.locator('[data-profile-field="businessName"]').fill('Ana Martins Design');
  await mp.locator('[name="clientName"]').fill('Loja Exemplo Ltda.');
  await mp.locator('[name="title"]').fill('Site institucional');
  const mrow = mp.locator('[data-item-row]').first();
  await mrow.locator('[data-item-field="description"]').fill('Design de interface responsiva');
  await mrow.locator('[data-item-field="unitPrice"]').fill('2.400,00');
  await mp.locator('[data-profile-details]').evaluate((el) => { el.open = false; });
  await mp.waitForTimeout(400);
  await mshot('m-orcamento-top');
  await mp.locator('.doc-grid').scrollIntoViewIfNeeded();
  await mp.waitForTimeout(500);
  await mshot('m-orcamento-editor');
  await mp.locator('.preview-pane').scrollIntoViewIfNeeded();
  await mp.waitForTimeout(500);
  await mshot('m-orcamento-preview');
  await mp.goto(`${BASE}/pro`, { waitUntil: 'networkidle' });
  await mp.waitForTimeout(400);
  await mshot('m-pro-top');
  await mp.locator('.price-card [data-open-checkout]').click();
  await mp.waitForTimeout(700);
  await mshot('m-checkout');

  await desktop.close();
  await mobile.close();
} finally {
  await browser.close();
  server.kill();
}
