import { expect, test, type Page, type Locator } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { PAYMENT_CONFIG } from '../../src/config/payment';
import { TRANSFER_TOPIC } from '../../src/lib/crypto';

const LOGO = path.resolve('tests/fixtures/logo.png');
const MOCK_TX = `0x${'ab'.repeat(32)}`;
const PROOF_KEY = 'freela-clara:v1:pro';

function collectPageErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  return errors;
}

async function downloadPdf(page: Page, trigger: Locator): Promise<{ name: string; size: number }> {
  const [download] = await Promise.all([page.waitForEvent('download'), trigger.click()]);
  expect(await download.failure()).toBeNull();
  const name = download.suggestedFilename();
  const filePath = await download.path();
  expect(filePath).toBeTruthy();
  const size = fs.statSync(filePath as string).size;
  return { name, size };
}

async function ensureProfileOpen(page: Page): Promise<void> {
  await page.locator('[data-profile-details]').evaluate((element) => {
    (element as HTMLDetailsElement).open = true;
  });
}

async function fillProfile(
  page: Page,
  opts: { business?: string; name?: string; document?: string; address?: string; city?: string; pix?: string; logo?: boolean } = {},
): Promise<void> {
  await ensureProfileOpen(page);
  const set = async (field: string, value: string): Promise<void> => {
    const input = page.locator(`[data-profile-field="${field}"]`);
    if (await input.count()) await input.first().fill(value);
  };
  await set('businessName', opts.business ?? 'Ana Martins Design');
  await set('name', opts.name ?? 'Ana Martins');
  await set('document', opts.document ?? '123.456.789-00');
  await set('email', 'ana@anamartins.design');
  await set('phone', '(11) 99999-0000');
  await set('address', opts.address ?? 'Rua das Flores, 10 — São Paulo/SP');
  if (opts.city) await set('city', opts.city);
  if (opts.pix) await set('pixKey', opts.pix);
  if (opts.logo) {
    await page.setInputFiles('[data-logo-input]', LOGO);
    await expect(page.locator('[data-logo-preview-img]')).toBeVisible();
  }
}

async function mockRpcFor(
  page: Page,
  opts: { rpcUrls: readonly string[]; tokenAddress: string; txHash: string },
): Promise<void> {
  const senderTopic = `0x${'0'.repeat(24)}${'1'.repeat(40)}`;
  const toTopic = `0x${'0'.repeat(24)}${PAYMENT_CONFIG.merchantAddress.slice(2).toLowerCase()}`;
  const receipt = {
    status: '0x1',
    blockNumber: '0x64',
    transactionHash: opts.txHash,
    logs: [
      {
        address: opts.tokenAddress,
        topics: [TRANSFER_TOPIC, senderTopic, toTopic],
        data: `0x${(6_900_000n).toString(16).padStart(64, '0')}`,
      },
    ],
  };

  for (const rpcUrl of opts.rpcUrls) {
    const pattern = new RegExp(`^${rpcUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/?$`);
    await page.route(pattern, async (route) => {
      const cors = {
        'access-control-allow-origin': '*',
        'access-control-allow-methods': 'POST, OPTIONS',
        'access-control-allow-headers': 'content-type',
      };
      if (route.request().method() === 'OPTIONS') {
        await route.fulfill({ status: 204, headers: cors });
        return;
      }
      const body = route.request().postDataJSON() as { id: number; method: string };
      const result = body.method === 'eth_getTransactionReceipt' ? receipt : body.method === 'eth_blockNumber' ? '0x65' : null;
      await route.fulfill({
        status: 200,
        headers: { ...cors, 'content-type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: body.id, result }),
      });
    });
  }
}

async function mockBaseRpc(page: Page, txHash: string): Promise<void> {
  await mockRpcFor(page, {
    rpcUrls: PAYMENT_CONFIG.rpcUrls,
    tokenAddress: PAYMENT_CONFIG.usdcAddress,
    txHash,
  });
}

test.describe('Página inicial', () => {
  test('carrega, mostra proposta de valor e navega pelas ferramentas', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/');
    await expect(page).toHaveTitle(/Freela Clara/);
    await expect(page.locator('h1')).toContainText('Preço certo.');
    await expect(page.locator('.hero-actions a[href="/precificador"]')).toBeVisible();
    await expect(page.locator('.tool-card')).toHaveCount(4);
    await expect(page.locator('.tool-card h3').first()).toContainText('Descubra sua hora');
    await expect(page.locator('.sample-sheet img')).toHaveCount(2);

    // FAQ abre e fecha.
    const firstFaq = page.locator('.faq-item').first();
    await expect(firstFaq).toHaveAttribute('open', '');
    await firstFaq.locator('summary').click();
    await expect(firstFaq).not.toHaveAttribute('open', '');

    // Navegação principal.
    await page.locator('.site-nav > a[href="/orcamento"]').click();
    await expect(page).toHaveURL(/\/orcamento\/?$/);
    await expect(page.locator('h1')).toContainText('Orçamento profissional');

    // Imagens locais carregaram.
    const brokenImages = await page.evaluate(() =>
      Array.from(document.images)
        .filter((image) => {
          const src = image.getAttribute('src');
          return Boolean(src) && image.complete && image.naturalWidth === 0;
        })
        .map((image) => image.currentSrc),
    );
    expect(brokenImages).toEqual([]);
    expect(errors).toEqual([]);
  });
});

test.describe('Precificador', () => {
  test('calcula, valida, ativa o Pro com pagamento verificado e baixa o relatório', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/precificador');
    await expect(page.locator('[data-result="hourlyRate"]')).toHaveText('R$ 75,02');
    await expect(page.locator('[data-result="monthlyRevenue"]')).toHaveText('R$ 7.189,87');
    await expect(page.locator('[data-result="projectPrice"]')).toHaveText('R$ 1.725,46');
    await expect(page.locator('[data-breakdown="proLabore"]')).toHaveText('R$ 5.000,00');
    await expect(page.locator('[data-breakdown="fixedCosts"]')).toHaveText('R$ 600,00');
    await expect(page.locator('[data-breakdown="fixedTaxes"]')).toHaveText('R$ 80,00');
    await expect(page.locator('[data-breakdown="revenueTaxes"]')).toHaveText('R$ 431,39');
    await expect(page.locator('[data-breakdown="variableCosts"]')).toHaveText('R$ 359,49');
    await expect(page.locator('[data-breakdown="reserve"]')).toHaveText('R$ 718,99');

    // Link de compartilhamento orgânico pelo WhatsApp (o visitante decide se envia).
    const shareHref = await page.locator('[data-share-whatsapp]').getAttribute('href');
    expect(shareHref).toContain('https://wa.me/?text=');
    expect(decodeURIComponent(shareHref ?? '')).toContain('R$ 75,02');
    expect(decodeURIComponent(shareHref ?? '')).toContain('https://freela-clara.deed.page/precificador');

    const proLabore = page.locator('[data-calc-field="proLabore"]');
    await proLabore.fill('6.000,00');
    await proLabore.blur();
    await expect(page.locator('[data-result="hourlyRate"]')).toHaveText('R$ 88,23');
    expect(decodeURIComponent((await page.locator('[data-share-whatsapp]').getAttribute('href')) ?? '')).toContain('R$ 88,23');

    // Valor inválido mostra erro de campo e esconde o resultado.
    const hours = page.locator('[data-calc-field="billableHoursPerWeek"]');
    await hours.fill('0');
    await hours.blur();
    await expect(page.locator('[data-calc-error-for="billableHoursPerWeek"]')).not.toBeEmpty();
    await expect(page.locator('[data-calc-content]')).toBeHidden();
    await expect(page.locator('[data-calc-error]')).toBeVisible();

    await page.locator('[data-restore-example]').click();
    await expect(page.locator('[data-result="hourlyRate"]')).toHaveText('R$ 75,02');

    // Sem Pro, o relatório abre o checkout.
    await mockBaseRpc(page, MOCK_TX);
    await page.locator('[data-download-report]').click();
    const dialog = page.locator('#checkout-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('US$ 6,90');
    await expect(dialog.locator('[data-pay-address]')).toHaveText(PAYMENT_CONFIG.merchantAddress);
    await expect(dialog.locator('[data-pay-qr] img')).toBeVisible();

    // Hash inválido.
    await dialog.locator('[data-checkout-tx]').fill('0x123');
    await dialog.locator('[data-checkout-verify]').click();
    await expect(dialog.locator('[data-checkout-status]')).toContainText('Hash inválido');
    await expect(dialog.locator('[data-checkout-status]')).toHaveAttribute('data-tone', 'error');

    // Hash válido sem "0x" é normalizado e verificado no RPC (mockado).
    await dialog.locator('[data-checkout-tx]').fill('ab'.repeat(32));
    await dialog.locator('[data-checkout-verify]').click();
    await expect(dialog.locator('[data-checkout-success]')).toBeVisible();
    await expect(dialog.locator('[data-receipt-amount]')).toContainText('6,90 USDC');
    await expect(dialog.locator('[data-receipt-tx]')).toHaveAttribute('href', `https://basescan.org/tx/${MOCK_TX}`);

    const storedProof = await page.evaluate((key) => localStorage.getItem(key), PROOF_KEY);
    expect(storedProof).toBeTruthy();
    expect(JSON.parse(storedProof as string).txHash).toBe(MOCK_TX);
    await expect(page.locator('html')).toHaveAttribute('data-pro', 'true');
    await expect(page.locator('[data-pro-badge]')).toBeVisible();

    const result = await downloadPdf(page, dialog.locator('[data-checkout-continue]'));
    expect(result.name).toBe('relatorio-preco.pdf');
    expect(result.size).toBeGreaterThan(4000);
    await expect(dialog).toBeHidden();

    // Com o Pro ativo, o próximo relatório baixa direto, sem checkout.
    const second = await downloadPdf(page, page.locator('[data-download-report]'));
    expect(second.name).toBe('relatorio-preco.pdf');
    expect(second.size).toBeGreaterThan(4000);
    await expect(dialog).toBeHidden();

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-pro', 'true');
    await expect(page.locator('[data-pro-badge]')).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe('Orçamento', () => {
  test('preenche, valida, atualiza a prévia e gera PDF grátis com logo', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/orcamento');
    await fillProfile(page, { pix: 'ana@anamartins.design', logo: true });

    await page.locator('[name="clientName"]').fill('Loja Exemplo Ltda.');
    await page.locator('[name="clientDocument"]').fill('12.345.678/0001-90');
    await page.locator('[name="clientEmail"]').fill('contato@lojaexemplo.com.br');
    await page.locator('[name="title"]').fill('Site institucional');
    await page.locator('#orcamento-form [name="description"]').fill('Criação de site responsivo com cinco páginas.');
    await page.locator('[name="paymentTerms"]').fill('50% na aprovação e 50% na entrega, via Pix.');
    await page.locator('[name="deadline"]').fill('30 dias após o envio dos conteúdos.');
    await page.locator('[name="notes"]').fill('Inclui duas rodadas de ajustes.');

    const firstRow = page.locator('[data-item-row]').nth(0);
    await firstRow.locator('[data-item-field="description"]').fill('Design de interface');
    await firstRow.locator('[data-item-field="quantity"]').fill('2');
    await firstRow.locator('[data-item-field="unitPrice"]').fill('1.200,00');

    await page.locator('[data-add-item]').click();
    await expect(page.locator('[data-item-row]')).toHaveCount(2);
    const secondRow = page.locator('[data-item-row]').nth(1);
    await secondRow.locator('[data-item-field="description"]').fill('Desenvolvimento front-end');
    await secondRow.locator('[data-item-field="quantity"]').fill('10');
    await secondRow.locator('[data-item-field="unitPrice"]').fill('150,00');
    await page.locator('[name="discount"]').fill('300,00');

    // Prévia ao vivo.
    await expect(page.locator('[data-preview="providerName"]')).toHaveText('Ana Martins Design');
    await expect(page.locator('[data-preview="clientName"]')).toHaveText('Loja Exemplo Ltda.');
    await expect(page.locator('[data-preview="items"] tr')).toHaveCount(2);
    await expect(page.locator('[data-preview="total"]')).toHaveText('R$ 3.600,00');
    await expect(page.locator('[data-preview="discount"]')).toHaveText('- R$ 300,00');
    await expect(page.locator('[data-preview-section="pix"]')).toBeVisible();
    await expect(page.locator('[data-preview="pixKey"]')).toHaveText('ana@anamartins.design');
    await expect(page.locator('[data-preview-logo]')).toBeVisible();
    await expect(page.locator('[data-items-summary]')).toContainText('2 itens');

    // Validação.
    await page.locator('[name="clientName"]').fill('');
    await page.locator('[name="title"]').fill('');
    await page.locator('.preview-actions [data-download]').click();
    await expect(page.locator('#orcamento-form [data-form-alert]')).toBeVisible();
    await expect(page.locator('#orcamento-form [data-field="clientName"] [data-error]')).not.toBeEmpty();
    await expect(page.locator('#orcamento-form [data-field="title"] [data-error]')).not.toBeEmpty();

    await page.locator('[name="clientName"]').fill('Loja Exemplo Ltda.');
    await page.locator('[name="title"]').fill('Site institucional');

    const result = await downloadPdf(page, page.locator('.preview-actions [data-download]'));
    expect(result.name).toBe('orcamento-001-loja-exemplo-ltda.pdf');
    expect(result.size).toBeGreaterThan(3500);

    // Perfil e numeração persistem após recarregar.
    await page.reload();
    await ensureProfileOpen(page);
    await expect(page.locator('[data-profile-field="businessName"]')).toHaveValue('Ana Martins Design');
    await expect(page.locator('[name="number"]')).toHaveValue('002');
    await expect(page.locator('[data-logo-preview-img]')).toBeVisible();
    expect(errors).toEqual([]);
  });
});

test.describe('Recibo', () => {
  test('calcula valor por extenso, valida e gera PDF grátis', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/recibo');
    await fillProfile(page, { city: 'São Paulo' });

    await page.locator('[name="city"]').fill('São Paulo');
    await page.locator('[name="payerName"]').fill('Loja Exemplo Ltda.');
    await page.locator('[name="payerDocument"]').fill('12.345.678/0001-90');
    await page.locator('[name="amount"]').fill('1.250,75');
    await page.locator('[name="referent"]').fill('Serviços de design gráfico para campanha de verão');
    await page.locator('[name="notes"]').fill('Parcela única.');

    await expect(page.locator('[data-preview="amount"]')).toHaveText('R$ 1.250,75');
    await expect(page.locator('[data-preview="words"]')).toContainText('mil duzentos e cinquenta reais e setenta e cinco centavos');
    await expect(page.locator('[data-preview="formal"]')).toContainText('Recebi de Loja Exemplo Ltda.');
    await expect(page.locator('[data-preview="formal"]')).toContainText('pagamento realizado via Pix');
    await expect(page.locator('[data-preview="signatureName"]')).toHaveText('Ana Martins Design');
    await expect(page.locator('[data-preview="signatureDate"]')).toHaveText(/^São Paulo, \d{2}\/\d{2}\/\d{4}$/);

    // Validação de campos obrigatórios.
    await page.locator('[name="payerName"]').fill('');
    await page.locator('[name="amount"]').fill('');
    await page.locator('.preview-actions [data-download]').click();
    await expect(page.locator('#recibo-form [data-form-alert]')).toBeVisible();
    await expect(page.locator('#recibo-form [data-field="payerName"] [data-error]')).not.toBeEmpty();
    await expect(page.locator('#recibo-form [data-field="amount"] [data-error]')).not.toBeEmpty();

    await page.locator('[name="payerName"]').fill('Loja Exemplo Ltda.');
    await page.locator('[name="amount"]').fill('1.250,75');
    const result = await downloadPdf(page, page.locator('.preview-actions [data-download]'));
    expect(result.name).toBe('recibo-001-loja-exemplo-ltda.pdf');
    expect(result.size).toBeGreaterThan(3000);
    expect(errors).toEqual([]);
  });
});

test.describe('Contrato', () => {
  test('mostra cláusulas, exige o Pro e gera o PDF completo', async ({ page }) => {
    const errors = collectPageErrors(page);
    await page.goto('/contrato');
    await fillProfile(page, { city: 'São Paulo' });

    await page.locator('[name="city"]').fill('São Paulo');
    await page.locator('[name="forumCity"]').fill('São Paulo');
    await page.locator('[name="clientName"]').fill('Loja Exemplo Ltda.');
    await page.locator('[name="clientDocument"]').fill('12.345.678/0001-90');
    await page.locator('[name="clientEmail"]').fill('contato@lojaexemplo.com.br');
    await page.locator('[name="clientAddress"]').fill('Av. Central, 100 — São Paulo/SP');
    await page.locator('[name="projectTitle"]').fill('Site institucional');
    await page.locator('[name="projectDescription"]').fill('Criação de site responsivo com cinco páginas, painel de conteúdo e treinamento de uso.');
    await page.locator('[name="deliverables"]').fill('Layout das cinco páginas\nPublicação do site\nTreinamento de uso do painel');
    await page.locator('[name="startDate"]').fill('2026-12-22');
    await page.locator('[name="deadline"]').fill('2027-01-31');
    await page.locator('[name="totalValue"]').fill('6.000,00');
    await page.locator('[name="paymentTerms"]').fill('50% na assinatura e 50% na entrega final, via Pix.');
    await page.locator('[name="revisions"]').fill('Duas rodadas de ajustes incluídas');

    await expect(page.locator('[data-preview="clauses"]')).toContainText('Cláusula 13ª — Do foro');
    await expect(page.locator('[data-preview="clauses"]')).toContainText('Código de Defesa do Consumidor');
    await expect(page.locator('[data-preview="parties"]')).toContainText('Ana Martins Design (Ana Martins)');
    await expect(page.locator('[data-preview="summaryBody"]')).toContainText('R$ 6.000,00');
    await expect(page.locator('[data-preview="clauses"]')).toContainText('Publicação do site');

    // Sem Pro: abre o checkout e não baixa.
    await page.locator('.preview-actions [data-download]').click();
    const dialog = page.locator('#checkout-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-checkout-reason]')).toContainText('contrato de prestação de serviços completo');
    await dialog.locator('[data-checkout-close]').click();
    await expect(dialog).toBeHidden();

    // Simula o Pro já ativo neste navegador (o fluxo real de compra é testado no Precificador).
    await page.evaluate(
      ({ key, txHash, merchant }) => {
        localStorage.setItem(
          key,
          JSON.stringify({
            plan: 'pro-lifetime',
            method: 'usdc-base',
            txHash,
            amountUnits: '6900000',
            paidAt: new Date().toISOString(),
            merchantAddress: merchant,
            network: 'base',
          }),
        );
        window.FreelaClara?.refreshPro();
      },
      { key: PROOF_KEY, txHash: `0x${'cd'.repeat(32)}`, merchant: PAYMENT_CONFIG.merchantAddress },
    );
    await expect(page.locator('html')).toHaveAttribute('data-pro', 'true');
    await expect(page.locator('.preview-actions .lock-inline')).toBeHidden();
    await expect(page.locator('.preview-actions a[href="/exemplos/contrato-pro.pdf"]')).toBeVisible();

    const result = await downloadPdf(page, page.locator('.preview-actions [data-download]'));
    expect(result.name).toBe('contrato-001-loja-exemplo-ltda.pdf');
    expect(result.size).toBeGreaterThan(8000);

    // Validação com Pro ativo: não gera PDF nem abre checkout se faltam dados.
    await page.locator('[name="clientName"]').fill('');
    await page.locator('[name="totalValue"]').fill('');
    await page.locator('.preview-actions [data-download]').click();
    await expect(page.locator('#contrato-form [data-form-alert]')).toBeVisible();
    await expect(dialog).toBeHidden();
    await expect(page.locator('#contrato-form [data-field="clientName"] [data-error]')).not.toBeEmpty();
    expect(errors).toEqual([]);
  });
});

test.describe('Página Pro', () => {
  test('mostra preço, abre checkout, copia endereço e restaura acesso', async ({ page, context }) => {
    const errors = collectPageErrors(page);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/pro');
    await expect(page.locator('h1')).toHaveText('Pague uma vez. Use sempre.');
    await expect(page.locator('.price-line strong')).toHaveText('US$ 6,90');
    await expect(page.locator('[data-open-checkout]').first()).toBeVisible();

    await page.locator('[data-open-checkout]').first().click();
    const dialog = page.locator('#checkout-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-pay-address]')).toHaveText(PAYMENT_CONFIG.merchantAddress);
    await expect(dialog.locator('[data-pay-qr] img')).toBeVisible();

    const copyButton = dialog.locator('.copy-btn').nth(1);
    await copyButton.click();
    await expect(copyButton).toHaveText('Copiado!');
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe(PAYMENT_CONFIG.merchantAddress);

    await dialog.locator('[data-checkout-close]').click();
    await expect(dialog).toBeHidden();

    await page.locator('[data-restore-access]').click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('[data-checkout-reason]')).toContainText('Já pagou antes?');
    await expect(dialog.locator('[data-checkout-tx]')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    expect(errors).toEqual([]);
  });

  test('paga com USDT na Polygon: troca de aba, contrato, verificação e comprovante', async ({ page }) => {
    const errors = collectPageErrors(page);
    const polygon = PAYMENT_CONFIG.networks['polygon-usdt'];
    await mockRpcFor(page, { rpcUrls: polygon.rpcUrls, tokenAddress: polygon.tokenAddress, txHash: MOCK_TX });

    await page.goto('/pro');
    await page.locator('[data-open-checkout]').first().click();
    const dialog = page.locator('#checkout-dialog');
    await expect(dialog).toBeVisible();

    // Aba inicial é Base/USDC.
    const baseTab = dialog.locator('[data-network-tab="base-usdc"]');
    const polygonTab = dialog.locator('[data-network-tab="polygon-usdt"]');
    await expect(baseTab).toHaveAttribute('aria-selected', 'true');
    await expect(dialog.locator('[data-pay-amount-label]')).toHaveText('6,90 USDC');
    await expect(dialog.locator('[data-pay-warning-contract]')).toHaveText(PAYMENT_CONFIG.usdcAddress);

    // Teclado: seta para a direita seleciona Polygon/USDT.
    await baseTab.focus();
    await page.keyboard.press('ArrowRight');
    await expect(polygonTab).toHaveAttribute('aria-selected', 'true');
    await expect(polygonTab).toBeFocused();
    await expect(baseTab).toHaveAttribute('aria-selected', 'false');
    await expect(dialog.locator('[data-pay-amount-label]')).toHaveText('6,90 USDT');
    await expect(dialog.locator('[data-pay-warning-contract]')).toHaveText(polygon.tokenAddress);
    await expect(dialog.locator('[data-pay-warning-network]')).toHaveText('Polygon');
    await expect(dialog.locator('[data-pay-warning-extra]')).toContainText('USDT0');
    await expect(dialog.locator('[data-pay-explorer-link]')).toHaveAttribute('href', polygon.walletUrl);

    // Trocar de rede limpa o hash digitado.
    await dialog.locator('[data-checkout-tx]').fill('0x123');
    await baseTab.click();
    await expect(dialog.locator('[data-checkout-tx]')).toHaveValue('');
    await polygonTab.click();

    await dialog.locator('[data-checkout-tx]').fill(MOCK_TX);
    await dialog.locator('[data-checkout-verify]').click();
    await expect(dialog.locator('[data-checkout-success]')).toBeVisible();
    await expect(dialog.locator('[data-receipt-network]')).toHaveText('Polygon · USDT');
    await expect(dialog.locator('[data-receipt-amount]')).toContainText('6,90 USDT');
    await expect(dialog.locator('[data-receipt-tx]')).toHaveAttribute('href', `https://polygonscan.com/tx/${MOCK_TX}`);

    const storedProof = await page.evaluate((key) => localStorage.getItem(key), PROOF_KEY);
    expect(storedProof).toBeTruthy();
    expect(JSON.parse(storedProof as string)).toMatchObject({
      method: 'usdt-polygon',
      network: 'polygon',
      txHash: MOCK_TX,
    });
    expect(errors).toEqual([]);
  });
});

test.describe('Conteúdo e páginas institucionais', () => {
  const pages = [
    '/',
    '/precificador',
    '/orcamento',
    '/recibo',
    '/contrato',
    '/pro',
    '/conteudo',
    '/conteudo/quanto-cobrar-por-hora-freelancer',
    '/conteudo/como-calcular-preco-de-projeto',
    '/conteudo/como-organizar-financas-de-freelancer',
    '/conteudo/como-fazer-recibo-mei',
    '/conteudo/modelo-de-orcamento-para-freelancers',
    '/conteudo/modelo-de-contrato-de-prestacao-de-servicos',
    '/conteudo/como-cobrar-entrada-sinal-freelancer',
    '/conteudo/como-reajustar-precos-freelancer-2027',
    '/conteudo/taxa-cartao-boleto-pix-no-preco-freelancer',
    '/conteudo/escopo-aberto-como-cobrar-extras',
    '/quanto-cobrar/designer',
    '/quanto-cobrar/desenvolvedor',
    '/quanto-cobrar/social-media',
    '/quanto-cobrar/redator',
    '/quanto-cobrar/fotografo',
    '/quanto-cobrar/gestor-de-trafego',
    '/quanto-cobrar/videomaker',
    '/quanto-cobrar/editor-de-video',
    '/quanto-cobrar/consultor',
    '/quanto-cobrar/tradutor',
    '/quanto-cobrar/arquiteto',
    '/quanto-cobrar/professor-particular',
    '/quanto-cobrar/ilustrador',
    '/quanto-cobrar/assistente-virtual',
    '/termos',
    '/privacidade',
    '/reembolso',
    '/suporte',
  ];

  test('todas as páginas têm título, descrição, canonical, um h1 e nenhum erro de console', async ({ page }) => {
    const errors = collectPageErrors(page);
    for (const route of pages) {
      const response = await page.goto(route);
      expect(response?.status(), `status de ${route}`).toBe(200);
      await expect(page.locator('h1'), `h1 de ${route}`).toHaveCount(1);
      await expect(page, `title de ${route}`).toHaveTitle(/\S/);
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description?.length ?? 0, `description de ${route}`).toBeGreaterThanOrEqual(70);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical, `canonical de ${route}`).toBe(`https://freela-clara.deed.page${route === '/' ? '/' : `${route}/`}`);
      const jsonLd = await page.locator('script[type="application/ld+json"]').count();
      expect(jsonLd, `JSON-LD de ${route}`).toBeGreaterThanOrEqual(2);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `overflow horizontal em ${route}`).toBeLessThanOrEqual(1);
    }
    expect(errors).toEqual([]);
  });

  test('artigos exibem sumário, FAQ e links relacionados', async ({ page }) => {
    await page.goto('/conteudo/como-fazer-recibo-mei');
    await expect(page.locator('.toc a').first()).toBeVisible();
    await expect(page.locator('.article-faq .faq-item')).toHaveCount(4);
    await expect(page.locator('.related .guide-card').first()).toBeVisible();
    await expect(page.locator('.article-cta a')).toHaveAttribute('href', '/recibo');

    await page.goto('/conteudo/quanto-cobrar-por-hora-freelancer');
    await expect(page.locator('.prose h2').first()).toContainText('Por que calcular a hora');
    await expect(page.locator('.article-faq .faq-item')).toHaveCount(5);

    await page.goto('/quanto-cobrar/designer');
    await expect(page.locator('.example-calc strong').first()).toHaveText('R$ 77,85');
    await expect(page.locator('.factor-card')).toHaveCount(4);
    await expect(page.locator('.article-faq .faq-item')).toHaveCount(3);
  });

  test('página inexistente responde 404 com página amigável', async ({ page }) => {
    const response = await page.goto('/pagina-que-nao-existe');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText('Essa página saiu do escopo.');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });
});
