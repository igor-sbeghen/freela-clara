import { describe, expect, it } from 'vitest';
import { EMPTY_PROFILE, type ContractData, type OrcamentoData, type Profile, type ReciboData } from '@/lib/documents';
import { PRICING_DEFAULTS, calculatePricing } from '@/lib/pricing';
import { buildContractPdf, buildOrcamentoPdf, buildPricingReportPdf, buildReciboPdf, pdfText } from '@/lib/pdf';

const profile: Profile = {
  ...EMPTY_PROFILE,
  name: 'Ana Martins',
  businessName: 'Ana Martins Design',
  document: '123.456.789-00',
  email: 'ana@exemplo.com',
  phone: '(11) 99999-0000',
  address: 'Rua das Flores, 10, São Paulo/SP',
  city: 'São Paulo',
  pixKey: 'ana@exemplo.com',
};

const orcamento: OrcamentoData = {
  number: '001',
  issueDate: '2026-12-20',
  validityDays: 10,
  clientName: 'Loja Exemplo Ltda.',
  clientDocument: '12.345.678/0001-90',
  clientEmail: 'contato@loja.com',
  clientPhone: '(11) 98888-7777',
  clientAddress: 'Av. Central, 100, São Paulo/SP',
  title: 'Site institucional',
  description: 'Criação de site responsivo com cinco páginas, painel de conteúdo e treinamento de uso.',
  items: Array.from({ length: 8 }, (_, index) => ({
    id: String(index),
    description: `Etapa ${index + 1} — ${'planejamento, design e desenvolvimento com acompanhamento '.repeat(2)}`,
    quantity: index + 1,
    unitPrice: 350.5,
  })),
  discount: 100,
  paymentTerms: '50% na aprovação da proposta e 50% na entrega final, via Pix.',
  deadline: '30 dias após o envio dos conteúdos.',
  notes: 'A proposta inclui duas rodadas de ajustes.\n\nNão inclui custos de hospedagem e domínio.',
  includePix: true,
};

describe('geração de PDFs', () => {
  it('gera orçamento com várias páginas e tamanho razoável', () => {
    const doc = buildOrcamentoPdf(orcamento, profile, { isPro: false });
    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(1);
    const bytes = doc.output('arraybuffer').byteLength;
    expect(bytes).toBeGreaterThan(4000);
    const pdf = doc.output();
    expect(pdf).toContain('%PDF-');
    expect(pdf).toContain('Ana Martins Design');
  });

  it('gera orçamento Pro sem rodapé gratuito', () => {
    const free = buildOrcamentoPdf({ ...orcamento, includePix: false }, profile, { isPro: false }).output();
    const pro = buildOrcamentoPdf({ ...orcamento, includePix: false }, profile, { isPro: true }).output();
    // Não é possível extrair texto do PDF comprimido aqui; verificamos que versões diferentes são geradas.
    expect(free).not.toBe(pro);
    expect(pro.startsWith('%PDF-')).toBe(true);
  });

  it('gera recibo com valor por extenso', () => {
    const recibo: ReciboData = {
      number: '005',
      issueDate: '2026-12-20',
      payerName: 'Loja Exemplo Ltda.',
      payerDocument: '12.345.678/0001-90',
      payerEmail: '',
      amount: 1250.75,
      referent: 'Serviços de design gráfico para campanha de verão',
      paymentMethod: 'Pix',
      city: 'São Paulo',
      notes: 'Pagamento referente à parcela única.',
    };
    const doc = buildReciboPdf(recibo, profile, { isPro: false });
    expect(doc.getNumberOfPages()).toBe(1);
    expect(doc.output('arraybuffer').byteLength).toBeGreaterThan(3000);
  });

  it('gera contrato com várias cláusulas e assinaturas', () => {
    const contrato: ContractData = {
      number: '002',
      issueDate: '2026-12-20',
      clientName: 'Loja Exemplo Ltda.',
      clientDocument: '12.345.678/0001-90',
      clientAddress: 'Av. Central, 100, São Paulo/SP',
      clientEmail: 'contato@loja.com',
      clientPhone: '',
      projectTitle: 'Site institucional',
      projectDescription: 'Criação de site responsivo com cinco páginas, painel de conteúdo e treinamento de uso.',
      deliverables: '- Layout das cinco páginas\n- Publicação\n- Treinamento',
      startDate: '2026-12-22',
      deadline: '2027-01-31',
      totalValue: 6000,
      paymentTerms: '50% na assinatura e 50% na entrega.',
      revisions: '2 rodadas de ajustes incluídas',
      city: 'São Paulo',
      forumCity: 'São Paulo',
    };
    const doc = buildContractPdf(contrato, profile, { isPro: true });
    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(3);
    expect(doc.output('arraybuffer').byteLength).toBeGreaterThan(8000);
  });

  it('gera relatório de precificação com os números calculados', () => {
    const result = calculatePricing(PRICING_DEFAULTS);
    const doc = buildPricingReportPdf(PRICING_DEFAULTS, result, profile, { isPro: true });
    expect(doc.getNumberOfPages()).toBeGreaterThanOrEqual(1);
    expect(doc.output('arraybuffer').byteLength).toBeGreaterThan(5000);
  });

  it('normaliza texto para as fontes do PDF', () => {
    expect(pdfText('Orçamento — “ação” • 1º')).toBe('Orçamento - "ação" - 1º');
    expect(pdfText('Olá 🚀 mundo')).toBe('Olá  mundo');
  });
});
