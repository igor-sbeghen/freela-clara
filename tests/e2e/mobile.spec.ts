import { expect, test } from '@playwright/test';
import fs from 'node:fs';

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });

test.describe('Experiência mobile (390 × 844)', () => {
  test('home e páginas principais não têm rolagem horizontal; menu mobile funciona', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Preço certo.');
    const overflowHome = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflowHome).toBeLessThanOrEqual(1);

    const toggle = page.locator('[data-nav-toggle]');
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#site-nav')).toBeVisible();
    await page.locator('#site-nav > a[href="/precificador"]').click();
    await expect(page).toHaveURL(/\/precificador\/?$/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    for (const route of ['/', '/precificador', '/orcamento', '/recibo', '/contrato', '/pro', '/conteudo', '/conteudo/quanto-cobrar-por-hora-freelancer']) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `overflow horizontal em ${route}`).toBeLessThanOrEqual(1);
    }
    expect(errors).toEqual([]);
  });

  test('precificador mobile mostra o resultado e restaura o exemplo', async ({ page }) => {
    await page.goto('/precificador');
    await expect(page.locator('[data-result="hourlyRate"]')).toHaveText('R$ 75,02');
    const input = page.locator('[data-calc-field="projectHours"]');
    await input.scrollIntoViewIfNeeded();
    await input.fill('40');
    await input.blur();
    await expect(page.locator('[data-result="projectTitle"]')).toHaveText('Projeto de 40 h');
    await expect(page.locator('[data-result="projectPrice"]')).toHaveText('R$ 3.450,92');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('orçamento mobile: barra fixa baixa o PDF e prévia não estoura a tela', async ({ page }) => {
    await page.goto('/orcamento');
    await page.locator('[data-profile-details]').evaluate((element) => {
      (element as HTMLDetailsElement).open = true;
    });
    await page.locator('[data-profile-field="businessName"]').fill('Ana Martins Design');
    await page.locator('[name="clientName"]').fill('Loja Exemplo Ltda.');
    await page.locator('[name="title"]').fill('Site institucional');
    const row = page.locator('[data-item-row]').first();
    await row.locator('[data-item-field="description"]').fill('Design de interface');
    await row.locator('[data-item-field="quantity"]').fill('1');
    await row.locator('[data-item-field="unitPrice"]').fill('2.400,00');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);

    const bar = page.locator('.mobile-action-bar');
    await expect(bar).toBeVisible();
    const [download] = await Promise.all([page.waitForEvent('download'), bar.locator('[data-download]').click()]);
    expect(download.suggestedFilename()).toBe('orcamento-001-loja-exemplo-ltda.pdf');
    const filePath = await download.path();
    expect(fs.statSync(filePath as string).size).toBeGreaterThan(3000);
  });
});
