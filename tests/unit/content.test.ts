import { describe, expect, it } from 'vitest';
import { articles, getRelatedArticles } from '@/data/articles';
import { professions } from '@/data/professions-all';
import { calculatePricing } from '@/lib/pricing';

describe('integridade dos guias (artigos)', () => {
  it('tem 10 guias com slugs e títulos únicos', () => {
    expect(articles).toHaveLength(10);
    expect(new Set(articles.map((article) => article.slug)).size).toBe(articles.length);
    expect(new Set(articles.map((article) => article.title)).size).toBe(articles.length);
  });

  it('inclui os novos guias e os pilares', () => {
    const slugs = articles.map((article) => article.slug);
    for (const slug of [
      'quanto-cobrar-por-hora-freelancer',
      'como-calcular-preco-de-projeto',
      'como-organizar-financas-de-freelancer',
      'como-fazer-recibo-mei',
      'modelo-de-orcamento-para-freelancers',
      'modelo-de-contrato-de-prestacao-de-servicos',
      'como-cobrar-entrada-sinal-freelancer',
      'como-reajustar-precos-freelancer-2027',
      'taxa-cartao-boleto-pix-no-preco-freelancer',
      'escopo-aberto-como-cobrar-extras',
    ]) {
      expect(slugs, `slug ausente: ${slug}`).toContain(slug);
    }
  });

  it('cada artigo tem metadados, seções e FAQ válidos', () => {
    const slugs = new Set(articles.map((article) => article.slug));
    for (const article of articles) {
      expect(article.title.length, `título de ${article.slug}`).toBeGreaterThanOrEqual(25);
      expect(article.title.length, `título de ${article.slug}`).toBeLessThanOrEqual(70);
      expect(article.description.length, `description de ${article.slug}`).toBeGreaterThanOrEqual(120);
      expect(article.description.length, `description de ${article.slug}`).toBeLessThanOrEqual(165);
      expect(article.sections.length, `seções de ${article.slug}`).toBeGreaterThanOrEqual(6);
      expect(article.faq.length, `FAQ de ${article.slug}`).toBeGreaterThanOrEqual(3);
      expect(article.readingMinutes).toBeGreaterThanOrEqual(5);
      expect(article.readingMinutes).toBeLessThanOrEqual(12);
      const ids = article.sections.map((section) => section.id);
      expect(new Set(ids).size, `ids duplicados em ${article.slug}`).toBe(ids.length);
      for (const section of article.sections) {
        expect(section.id).toMatch(/^[a-z0-9-]+$/);
        expect(section.heading.length).toBeGreaterThan(5);
        expect(section.html.length).toBeGreaterThan(300);
        expect(section.html, `h1/h2 dentro de html em ${article.slug}`).not.toMatch(/<h[12][\s>]/i);
      }
      for (const related of article.relatedSlugs) {
        expect(slugs.has(related), `relatedSlug inválido em ${article.slug}: ${related}`).toBe(true);
        expect(related).not.toBe(article.slug);
      }
      const related = getRelatedArticles(article, 3);
      expect(related).toHaveLength(3);
    }
  });

  it('todas as seções têm conteúdo substancial', () => {
    const totalWords = articles.reduce((sum, article) => {
      const text = [article.lead, ...article.sections.flatMap((section) => [section.heading, section.html]), ...article.faq.flatMap((item) => [item.question, item.answer])]
        .join(' ')
        .replace(/<[^>]+>/g, ' ');
      return sum + text.split(/\s+/).filter(Boolean).length;
    }, 0);
    expect(totalWords).toBeGreaterThan(12_000);
  });
});

describe('integridade das profissões', () => {
  it('tem 14 profissões com slugs e títulos únicos', () => {
    expect(professions).toHaveLength(14);
    expect(new Set(professions.map((profession) => profession.slug)).size).toBe(professions.length);
    expect(new Set(professions.map((profession) => profession.title)).size).toBe(professions.length);
  });

  it('inclui as 8 novas profissões', () => {
    const slugs = professions.map((profession) => profession.slug);
    for (const slug of ['videomaker', 'editor-de-video', 'consultor', 'tradutor', 'arquiteto', 'professor-particular', 'ilustrador', 'assistente-virtual']) {
      expect(slugs, `profissão ausente: ${slug}`).toContain(slug);
    }
  });

  it('cada profissão tem metadados, fatores, erros, FAQ e exemplo de cálculo válido', () => {
    for (const profession of professions) {
      expect(profession.title.length, `título de ${profession.slug}`).toBeGreaterThanOrEqual(25);
      expect(profession.title.length, `título de ${profession.slug}`).toBeLessThanOrEqual(70);
      expect(profession.description.length, `description de ${profession.slug}`).toBeGreaterThanOrEqual(120);
      expect(profession.description.length, `description de ${profession.slug}`).toBeLessThanOrEqual(165);
      expect(profession.introHtml, `introHtml de ${profession.slug}`).toContain('<p>');
      expect(profession.introHtml).not.toMatch(/<h[12][\s>]/i);
      expect(profession.factors, `fatores de ${profession.slug}`).toHaveLength(4);
      expect(profession.pitfalls, `erros de ${profession.slug}`).toHaveLength(4);
      expect(profession.faq, `FAQ de ${profession.slug}`).toHaveLength(3);
      expect(profession.exampleNote.length).toBeGreaterThan(40);
      const result = calculatePricing(profession.example);
      expect(result.valid, `exemplo inválido em ${profession.slug}`).toBe(true);
      expect(result.hourlyRate).toBeGreaterThan(0);
    }
  });

  it('todos os exemplos têm faturamento mensal e hora coerentes', () => {
    for (const profession of professions) {
      const result = calculatePricing(profession.example);
      expect(result.monthlyRevenue).toBeGreaterThanOrEqual(profession.example.proLabore);
      expect(result.projectPrice).toBeGreaterThanOrEqual(result.projectBasePrice);
    }
  });
});
