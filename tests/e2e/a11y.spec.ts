import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = ['/', '/precificador', '/orcamento', '/recibo', '/contrato', '/pro', '/conteudo', '/conteudo/quanto-cobrar-por-hora-freelancer', '/quanto-cobrar/designer', '/termos', '/suporte'];

test.describe('Acessibilidade (axe-core, WCAG 2.2 A/AA)', () => {
  for (const route of pages) {
    test(`sem violações graves ou críticas em ${route}`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const serious = results.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical');
      const summary = serious.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.slice(0, 4).map((node) => node.target.join(' ')),
      }));
      if (summary.length > 0) {
        const details = serious.flatMap((violation) =>
          violation.nodes.map((node) => `${violation.id} | ${node.target.join(' ')} | ${node.any[0]?.data?.message ?? node.any[0]?.message ?? node.none[0]?.message ?? ''}`),
        );
        console.log(`[a11y] ${route} -> ${JSON.stringify(details)}`);
      }
      expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
    });
  }
});
