/**
 * Gera PDFs de exemplo para inspeção visual e validação.
 * Uso: npx tsx ops/sample-pdfs.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import type { ContractData, OrcamentoData, Profile, ReciboData } from '../src/lib/documents';
import { EMPTY_PROFILE } from '../src/lib/documents';
import { PRICING_DEFAULTS, calculatePricing } from '../src/lib/pricing';
import { buildContractPdf, buildOrcamentoPdf, buildPricingReportPdf, buildReciboPdf } from '../src/lib/pdf';

const outDir = path.resolve('ops/samples');
fs.mkdirSync(outDir, { recursive: true });

const profile: Profile = {
  ...EMPTY_PROFILE,
  name: 'Ana Martins',
  businessName: 'Ana Martins Design',
  document: '123.456.789-00',
  email: 'ana@anamartins.design',
  phone: '(11) 99999-0000',
  address: 'Rua das Flores, 10 — São Paulo/SP',
  city: 'São Paulo',
  pixKey: 'ana@anamartins.design',
};

const orcamento: OrcamentoData = {
  number: '001',
  issueDate: '2026-12-20',
  validityDays: 10,
  clientName: 'Loja Exemplo Ltda.',
  clientDocument: '12.345.678/0001-90',
  clientEmail: 'contato@lojaexemplo.com.br',
  clientPhone: '(11) 98888-7777',
  clientAddress: 'Av. Central, 100 — São Paulo/SP',
  title: 'Site institucional',
  description:
    'Criação de site responsivo com cinco páginas, painel de conteúdo e treinamento de uso para a equipe da Loja Exemplo.',
  items: [
    { id: '1', description: 'Briefing, arquitetura da informação e wireframes', quantity: 1, unitPrice: 1200 },
    { id: '2', description: 'Design de interface responsiva (5 páginas)', quantity: 1, unitPrice: 2400 },
    { id: '3', description: 'Desenvolvimento front-end e integração com painel', quantity: 32, unitPrice: 150 },
    { id: '4', description: 'Treinamento de uso e publicação', quantity: 2, unitPrice: 250 },
  ],
  discount: 200,
  paymentTerms: '50% na aprovação da proposta e 50% na entrega final, via Pix.',
  deadline: '30 dias após o envio dos conteúdos e acessos necessários.',
  notes: 'A proposta inclui duas rodadas de ajustes por etapa.\n\nNão inclui hospedagem, domínio nem produção de fotos e textos.',
  includePix: true,
};

const recibo: ReciboData = {
  number: '001',
  issueDate: '2026-12-20',
  payerName: 'Loja Exemplo Ltda.',
  payerDocument: '12.345.678/0001-90',
  payerEmail: 'contato@lojaexemplo.com.br',
  amount: 3200.5,
  referent: 'primeira parcela dos serviços de design e desenvolvimento do site institucional',
  paymentMethod: 'Pix',
  city: 'São Paulo',
  notes: 'Saldo de R$ 3.200,50 para a entrega final.',
};

const contrato: ContractData = {
  number: '001',
  issueDate: '2026-12-20',
  clientName: 'Loja Exemplo Ltda.',
  clientDocument: '12.345.678/0001-90',
  clientAddress: 'Av. Central, 100 — São Paulo/SP',
  clientEmail: 'contato@lojaexemplo.com.br',
  clientPhone: '(11) 98888-7777',
  projectTitle: 'Site institucional',
  projectDescription:
    'Criação de site responsivo com cinco páginas, painel de conteúdo e treinamento de uso para a equipe da Loja Exemplo.',
  deliverables: '- Layout das cinco páginas\n- Publicação do site\n- Treinamento de uso do painel',
  startDate: '2026-12-22',
  deadline: '2027-01-31',
  totalValue: 6400,
  paymentTerms: '50% na assinatura e 50% na entrega final, via Pix.',
  revisions: 'duas rodadas de ajustes incluídas',
  city: 'São Paulo',
  forumCity: 'São Paulo',
};

const report = calculatePricing(PRICING_DEFAULTS);

const files: [string, ArrayBuffer][] = [
  ['orcamento-gratis.pdf', buildOrcamentoPdf(orcamento, profile, { isPro: false }).output('arraybuffer') as ArrayBuffer],
  ['orcamento-pro.pdf', buildOrcamentoPdf(orcamento, profile, { isPro: true }).output('arraybuffer') as ArrayBuffer],
  ['recibo-gratis.pdf', buildReciboPdf(recibo, profile, { isPro: false }).output('arraybuffer') as ArrayBuffer],
  ['contrato-pro.pdf', buildContractPdf(contrato, profile, { isPro: true }).output('arraybuffer') as ArrayBuffer],
  ['relatorio-preco-pro.pdf', buildPricingReportPdf(PRICING_DEFAULTS, report, profile, { isPro: true }).output('arraybuffer') as ArrayBuffer],
];

for (const [name, buffer] of files) {
  const target = path.join(outDir, name);
  fs.writeFileSync(target, Buffer.from(buffer));
  console.log(name, Buffer.from(buffer).byteLength, 'bytes');
}
