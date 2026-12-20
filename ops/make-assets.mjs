/**
 * Gera a imagem Open Graph (1200x630) e o ícone Apple Touch (180x180)
 * a partir de HTML com as fontes locais do projeto.
 * Uso: node ops/make-assets.mjs
 */
import { chromium } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs/promises';

const root = process.cwd();
const fraunces = pathToFileURL(path.join(root, 'node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2')).href;
const frauncesItalic = pathToFileURL(path.join(root, 'node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2')).href;
const inter = pathToFileURL(path.join(root, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).href;

const fontCss = `
  @font-face { font-family: 'Fraunces'; src: url('${fraunces}') format('woff2-variations'); font-weight: 100 900; font-style: normal; }
  @font-face { font-family: 'Fraunces'; src: url('${frauncesItalic}') format('woff2-variations'); font-weight: 100 900; font-style: italic; }
  @font-face { font-family: 'Inter'; src: url('${inter}') format('woff2-variations'); font-weight: 100 900; font-style: normal; }
`;

const mark = (bg, stroke, dot1, dot2) => `
  <svg width="46" height="46" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="38" height="38" rx="12" fill="${bg}"/>
    <path d="M12.5 27.5 27.5 12.5" stroke="${stroke}" stroke-width="4.2" stroke-linecap="round"/>
    <circle cx="14" cy="14" r="3.3" fill="${dot1}"/>
    <circle cx="26" cy="26" r="3.3" fill="${dot2}"/>
  </svg>`;

const ogHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss}
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  body { position: relative; background: #f7f4ec; font-family: 'Inter', sans-serif; color: #10231c; }
  .glow { position: absolute; right: -140px; top: -240px; width: 760px; height: 760px; border-radius: 50%; background: radial-gradient(circle at center, rgba(217,245,107,.85) 0%, rgba(217,245,107,.25) 44%, rgba(217,245,107,0) 70%); }
  .coral { position: absolute; left: -120px; bottom: -220px; width: 460px; height: 460px; border-radius: 50%; background: radial-gradient(circle at center, rgba(255,122,77,.18) 0%, rgba(255,122,77,0) 68%); }
  .brand { position: absolute; left: 64px; top: 46px; display: flex; align-items: center; gap: 13px; }
  .brand strong { font-family: 'Fraunces', serif; font-size: 35px; font-weight: 650; letter-spacing: -0.035em; line-height: 1; }
  .brand strong i { color: #ff7a4d; font-style: normal; }
  .headline { position: absolute; left: 62px; top: 136px; width: 720px; font-family: 'Fraunces', serif; font-weight: 640; font-size: 86px; line-height: 0.96; letter-spacing: -0.045em; }
  .headline em { font-style: italic; font-weight: 520; color: #1f6f54; }
  .sub { position: absolute; left: 66px; top: 428px; width: 610px; color: #40564c; font-size: 22px; line-height: 1.45; font-weight: 450; }
  .pills { position: absolute; left: 64px; bottom: 42px; display: flex; gap: 12px; align-items: center; }
  .pill { padding: 12px 22px; border-radius: 999px; font-size: 19px; font-weight: 650; }
  .pill.dark { background: #10231c; color: #fff; }
  .pill.light { background: rgba(255,253,248,.88); border: 1px solid #ddd7c8; color: #40564c; font-weight: 600; }
  .panel { position: absolute; right: -26px; top: 88px; width: 420px; height: 560px; border-radius: 44px; background: linear-gradient(145deg, #10231c, #254a3c); transform: rotate(5deg); box-shadow: 0 34px 70px rgba(16,35,28,.26); }
  .panel:after { content: ''; position: absolute; right: -10px; top: 26px; width: 128px; height: 128px; border-radius: 50%; background: repeating-radial-gradient(circle at center, rgba(255,122,77,.8) 0 2px, transparent 2px 9px); opacity: .9; }
  .paper { position: absolute; right: 38px; top: 112px; width: 344px; background: #fffdf8; border-radius: 9px; box-shadow: 0 34px 60px rgba(8,22,17,.36); transform: rotate(-3deg); padding: 24px 25px 20px; font-size: 11.5px; line-height: 1.45; }
  .paper:before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 7px; border-radius: 9px 9px 0 0; background: linear-gradient(90deg, #d9f56b 0 26%, #10231c 26% 100%); }
  .phead { display: flex; justify-content: space-between; gap: 16px; padding-bottom: 11px; border-bottom: 1.5px solid #10231c; }
  .phead strong { display: block; font-family: 'Fraunces', serif; font-size: 17px; letter-spacing: -0.02em; line-height: 1.1; }
  .phead span { display: block; color: #64756c; font-size: 10px; line-height: 1.5; }
  .plabel { color: #1f6f54; font-size: 9px; font-weight: 750; letter-spacing: .09em; text-transform: uppercase; }
  .ptitle { margin-top: 3px; font-family: 'Fraunces', serif; font-size: 24px; font-weight: 640; letter-spacing: -0.025em; line-height: 1.1; }
  .pdesc { margin-top: 3px; color: #40564c; font-size: 10.5px; }
  .ptable { margin-top: 13px; border-top: 1px solid #ddd7c8; }
  .prow { display: flex; justify-content: space-between; gap: 10px; padding: 7px 0; border-bottom: 1px solid #ece7db; }
  .prow b { font-weight: 650; white-space: nowrap; }
  .ptotal { display: flex; justify-content: space-between; align-items: center; width: 74%; margin: 12px 0 0 auto; padding: 9px 13px; border-radius: 7px; background: #d9f56b; font-weight: 700; }
  .ptotal strong { font-family: 'Fraunces', serif; font-size: 21px; letter-spacing: -0.02em; }
  .pfoot { display: flex; justify-content: space-between; margin-top: 14px; padding-top: 8px; border-top: 1px solid #ddd7c8; color: #64756c; font-size: 9px; }
  .rate { position: absolute; right: 2px; top: 468px; width: 216px; padding: 16px 20px 17px; border-radius: 20px; background: #d9f56b; color: #10231c; transform: rotate(-4deg); box-shadow: 0 24px 44px rgba(8,22,17,.28); }
  .rate span { display: block; font-size: 10.5px; font-weight: 750; letter-spacing: .09em; text-transform: uppercase; }
  .rate strong { display: block; margin-top: 3px; font-family: 'Fraunces', serif; font-size: 39px; font-weight: 650; letter-spacing: -0.04em; line-height: 1; }
  .rate small { display: block; margin-top: 5px; font-size: 11.5px; font-weight: 600; }
</style></head><body>
  <div class="glow"></div><div class="coral"></div>
  <div class="brand">${mark('#10231c', '#d9f56b', '#d9f56b', '#ff7a4d')}<strong>freela clara<i>.</i></strong></div>
  <div class="headline">Preço certo.<br>Proposta pronta.<br><em>Freela tranquilo.</em></div>
  <div class="sub">Calculadora de preço, orçamento, recibo e contrato para freelancers e MEIs. Sem login, sem planilha e sem mensalidade.</div>
  <div class="pills"><span class="pill dark">freela-clara.deed.page</span><span class="pill light">Grátis para começar</span></div>
  <div class="panel"></div>
  <div class="paper">
    <div class="phead">
      <div><strong>Ana Martins Design</strong><span>ana@anamartins.design</span></div>
      <div style="text-align:right"><span class="plabel">Orçamento</span><strong>Nº 001</strong><span>20/12/2026</span></div>
    </div>
    <div style="margin-top:13px"><span class="plabel">Projeto</span><div class="ptitle">Site institucional</div><div class="pdesc">Site responsivo com cinco páginas e painel de conteúdo.</div></div>
    <div class="ptable">
      <div class="prow"><span>Design de interface responsiva</span><b>R$ 2.400,00</b></div>
      <div class="prow"><span>Desenvolvimento front-end</span><b>R$ 4.800,00</b></div>
      <div class="prow"><span>Treinamento e publicação</span><b>R$ 1.500,00</b></div>
    </div>
    <div class="ptotal"><span>TOTAL</span><strong>R$ 8.700,00</strong></div>
    <div class="pfoot"><span>Válido por 10 dias</span><span>Página 1 de 1</span></div>
  </div>
  <div class="rate"><span>Sua hora de trabalho</span><strong>R$ 75,02</strong><small>Cobre custos, impostos e reserva</small></div>
</body></html>`;

const iconHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss}
  html, body { margin: 0; width: 180px; height: 180px; background: #10231c; display: grid; place-items: center; }
  svg { width: 150px; height: 150px; }
</style></head><body>
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="40" height="40" rx="11" fill="#10231c"/>
    <path d="M12 28 28 12" stroke="#d9f56b" stroke-width="4" stroke-linecap="round"/>
    <circle cx="13.6" cy="13.6" r="3.2" fill="#d9f56b"/>
    <circle cx="26.4" cy="26.4" r="3.2" fill="#ff7a4d"/>
  </svg>
</body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(ogHtml, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await fs.mkdir(path.join(root, 'public'), { recursive: true });
  await page.screenshot({ path: path.join(root, 'public/og.png') });
  console.log('public/og.png gerado');

  const iconPage = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
  await iconPage.setContent(iconHtml, { waitUntil: 'load' });
  await iconPage.screenshot({ path: path.join(root, 'public/apple-touch-icon.png'), omitBackground: false });
  console.log('public/apple-touch-icon.png gerado');
} finally {
  await browser.close();
}
