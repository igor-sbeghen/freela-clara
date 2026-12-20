import { describe, expect, it } from 'vitest';
import { buildContractClauses } from '@/lib/contract-clauses';
import {
  EMPTY_PROFILE,
  computeItems,
  documentFilename,
  parseDeliverables,
  providerDisplayName,
  slugify,
  validateContract,
  validateOrcamento,
  validateRecibo,
  type ContractData,
  type OrcamentoData,
  type Profile,
  type ReciboData,
} from '@/lib/documents';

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
  clientPhone: '',
  clientAddress: '',
  title: 'Site institucional',
  description: 'Criação de site responsivo com cinco páginas.',
  items: [
    { id: '1', description: 'Design de interface', quantity: 1, unitPrice: 2400 },
    { id: '2', description: 'Desenvolvimento', quantity: 30, unitPrice: 120 },
  ],
  discount: 200,
  paymentTerms: '50% na aprovação e 50% na entrega.',
  deadline: '30 dias após o envio dos conteúdos.',
  notes: '',
  includePix: true,
};

describe('itens e totais', () => {
  it('ignora itens vazios e calcula subtotal, desconto e total', () => {
    const summary = computeItems(
      [...orcamento.items, { id: '3', description: '', quantity: 1, unitPrice: 999 }, { id: '4', description: 'Inválido', quantity: 0, unitPrice: 100 }],
      200,
    );
    expect(summary.subtotal).toBe(6000);
    expect(summary.discount).toBe(200);
    expect(summary.total).toBe(5800);
    expect(summary.validItemCount).toBe(2);
  });

  it('limita desconto ao subtotal e nunca retorna total negativo', () => {
    expect(computeItems(orcamento.items, 999999).total).toBe(0);
    expect(computeItems(orcamento.items, -50).discount).toBe(0);
  });
});

describe('validação do orçamento', () => {
  it('aceita um orçamento completo', () => {
    expect(validateOrcamento(orcamento, profile)).toEqual({});
  });

  it('aponta campos obrigatórios', () => {
    const errors = validateOrcamento(
      { ...orcamento, clientName: '', title: '', items: [{ id: '1', description: '', quantity: 1, unitPrice: 0 }] },
      { ...profile, businessName: '', name: '' },
    );
    expect(errors.clientName).toBeTruthy();
    expect(errors.title).toBeTruthy();
    expect(errors.items).toBeTruthy();
    expect(errors['profile.businessName']).toBeTruthy();
  });

  it('rejeita desconto igual ou maior que o subtotal', () => {
    const errors = validateOrcamento({ ...orcamento, discount: 6000 }, profile);
    expect(errors.discount).toBeTruthy();
  });
});

describe('validação do recibo', () => {
  const recibo: ReciboData = {
    number: '001',
    issueDate: '2026-12-20',
    payerName: 'Loja Exemplo Ltda.',
    payerDocument: '12.345.678/0001-90',
    payerEmail: '',
    amount: 1500,
    referent: 'Serviços de design gráfico',
    paymentMethod: 'Pix',
    city: 'São Paulo',
    notes: '',
  };

  it('aceita recibo completo', () => {
    expect(validateRecibo(recibo, profile)).toEqual({});
  });

  it('exige valor, referente e cidade', () => {
    const errors = validateRecibo({ ...recibo, amount: 0, referent: '', city: '' }, profile);
    expect(errors.amount).toBeTruthy();
    expect(errors.referent).toBeTruthy();
    expect(errors.city).toBeTruthy();
  });
});

describe('validação do contrato', () => {
  const contrato: ContractData = {
    number: '001',
    issueDate: '2026-12-20',
    clientName: 'Loja Exemplo Ltda.',
    clientDocument: '12.345.678/0001-90',
    clientAddress: 'Av. Central, 100, São Paulo/SP',
    clientEmail: 'contato@loja.com',
    clientPhone: '',
    projectTitle: 'Site institucional',
    projectDescription: 'Criação de site responsivo com cinco páginas.',
    deliverables: '- Layout das cinco páginas\n- Publicação',
    startDate: '2026-12-22',
    deadline: '2027-01-31',
    totalValue: 6000,
    paymentTerms: '50% na assinatura e 50% na entrega.',
    revisions: '2 rodadas de ajustes incluídas',
    city: 'São Paulo',
    forumCity: 'São Paulo',
  };

  it('aceita contrato completo', () => {
    expect(validateContract(contrato, profile)).toEqual({});
  });

  it('exige dados do contratante, objeto, prazo e valor', () => {
    const errors = validateContract(
      { ...contrato, clientName: '', clientDocument: '', projectDescription: '', startDate: '2027-02-01', deadline: '2027-01-31', totalValue: 0 },
      profile,
    );
    expect(errors.clientName).toBeTruthy();
    expect(errors.clientDocument).toBeTruthy();
    expect(errors.projectDescription).toBeTruthy();
    expect(errors.deadline).toBeTruthy();
    expect(errors.totalValue).toBeTruthy();
  });

  it('exige CPF/CNPJ e endereço do prestador', () => {
    const errors = validateContract(contrato, { ...profile, document: '', address: '' });
    expect(errors['profile.document']).toBeTruthy();
    expect(errors['profile.address']).toBeTruthy();
  });
});

describe('cláusulas do contrato', () => {
  it('gera todas as cláusulas com dados do contrato', () => {
    const clauses = buildContractClauses(profile, {
      number: '001',
      issueDate: '2026-12-20',
      clientName: 'Loja Exemplo Ltda.',
      clientDocument: '12.345.678/0001-90',
      clientAddress: 'Av. Central, 100, São Paulo/SP',
      clientEmail: 'contato@loja.com',
      clientPhone: '',
      projectTitle: 'Site institucional',
      projectDescription: 'Criação de site responsivo com cinco páginas.',
      deliverables: '- Layout\n- Publicação',
      startDate: '2026-12-22',
      deadline: '2027-01-31',
      totalValue: 6000,
      paymentTerms: '50% na assinatura e 50% na entrega.',
      revisions: '',
      city: 'São Paulo',
      forumCity: 'São Paulo',
    });
    expect(clauses).toHaveLength(13);
    const fullText = clauses.map((c) => [c.title, ...c.paragraphs, ...(c.bullets ?? [])].join(' ')).join(' ');
    expect(fullText).toContain('R$ 6.000,00');
    expect(fullText).toContain('seis mil reais');
    expect(fullText).toContain('São Paulo');
    expect(fullText).toContain('Código de Defesa do Consumidor');
    expect(fullText).toContain('Lei nº 13.709/2018');
    expect(fullText).toContain('Layout');
  });
});

describe('utilitários de documento', () => {
  it('gera nomes de arquivo sem acentos', () => {
    expect(slugify('Orçamento Ação — São Paulo')).toBe('orcamento-acao-sao-paulo');
    expect(documentFilename('orcamento', '001', 'Loja Exemplo')).toBe('orcamento-001-loja-exemplo.pdf');
    expect(documentFilename('recibo', '12', 'João Silva')).toBe('recibo-12-joao-silva.pdf');
    expect(documentFilename('contrato', '003', 'Site institucional')).toBe('contrato-003-site-institucional.pdf');
    expect(documentFilename('relatorio', '', '')).toBe('relatorio-preco.pdf');
  });

  it('separa entregáveis por linha', () => {
    expect(parseDeliverables('- Layout\n2. Publicação\n\n• Treinamento')).toEqual(['Layout', 'Publicação', 'Treinamento']);
  });

  it('usa a marca antes do nome pessoal', () => {
    expect(providerDisplayName(profile)).toBe('Ana Martins Design');
    expect(providerDisplayName({ ...profile, businessName: '' })).toBe('Ana Martins');
  });
});
