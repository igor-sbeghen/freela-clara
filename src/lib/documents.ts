import { isValidISODate, roundMoney, todayISO } from './money';
import { readStored, writeStored } from './storage';

/* --------------------------------- Perfil --------------------------------- */

export interface Profile {
  name: string;
  businessName: string;
  document: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pixKey: string;
  logoDataUrl: string;
}

export const EMPTY_PROFILE: Profile = {
  name: '',
  businessName: '',
  document: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  pixKey: '',
  logoDataUrl: '',
};

export const PROFILE_FIELDS: (keyof Profile)[] = [
  'name',
  'businessName',
  'document',
  'email',
  'phone',
  'address',
  'city',
  'pixKey',
  'logoDataUrl',
];

/** Nome que aparece como prestador: marca primeiro, depois nome pessoal. */
export function providerDisplayName(profile: Profile): string {
  return (profile.businessName || profile.name || '').trim();
}

/* ------------------------------ Itens e totais ------------------------------ */

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface ItemsSummary {
  subtotal: number;
  discount: number;
  total: number;
  validItemCount: number;
}

export function computeItems(items: LineItem[], discountValue = 0): ItemsSummary {
  const valid = items.filter((item) => item && item.description.trim() !== '' && item.quantity > 0 && item.unitPrice >= 0);
  const subtotal = roundMoney(valid.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0));
  const discount = roundMoney(Math.min(subtotal, Math.max(0, Number.isFinite(discountValue) ? discountValue : 0)));
  const total = roundMoney(Math.max(0, subtotal - discount));
  return { subtotal, discount, total, validItemCount: valid.length };
}

/* -------------------------------- Orçamento -------------------------------- */

export interface OrcamentoData {
  number: string;
  issueDate: string;
  validityDays: number;
  clientName: string;
  clientDocument: string;
  clientEmail: string;
  clientPhone: string;
  clientAddress: string;
  title: string;
  description: string;
  items: LineItem[];
  discount: number;
  paymentTerms: string;
  deadline: string;
  notes: string;
  /** Exibe a chave Pix do perfil em um bloco de pagamento no PDF. */
  includePix: boolean;
}

export type ValidationErrors = Record<string, string>;

export function validateProfile(profile: Profile, opts: { requireDocument?: boolean; requireAddress?: boolean; requireCity?: boolean } = {}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!providerDisplayName(profile)) errors['profile.businessName'] = 'Informe seu nome ou o nome do seu negócio.';
  if (opts.requireDocument && !profile.document.trim()) errors['profile.document'] = 'Informe seu CPF ou CNPJ.';
  if (opts.requireAddress && !profile.address.trim()) errors['profile.address'] = 'Informe seu endereço (rua, número, cidade e UF).';
  if (opts.requireCity && !profile.city.trim()) errors['profile.city'] = 'Informe sua cidade.';
  if (profile.email.trim() && !isValidEmail(profile.email)) errors['profile.email'] = 'Confira o e-mail informado.';
  return errors;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function validateOrcamento(data: OrcamentoData, profile: Profile): ValidationErrors {
  const errors: ValidationErrors = validateProfile(profile);
  if (!data.clientName.trim()) errors.clientName = 'Informe o nome do cliente.';
  if (data.clientEmail.trim() && !isValidEmail(data.clientEmail)) errors.clientEmail = 'Confira o e-mail do cliente.';
  if (!data.title.trim()) errors.title = 'Dê um título para a proposta.';
  if (!isValidISODate(data.issueDate)) errors.issueDate = 'Informe uma data válida.';
  if (!Number.isFinite(data.validityDays) || data.validityDays < 1) errors.validityDays = 'A validade deve ser de pelo menos 1 dia.';
  const summary = computeItems(data.items, data.discount);
  if (summary.validItemCount === 0) errors.items = 'Adicione ao menos um item com descrição, quantidade e valor.';
  const rawSubtotal = roundMoney(
    data.items
      .filter((item) => item.description.trim() !== '' && item.quantity > 0 && item.unitPrice >= 0)
      .reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
  );
  if (!Number.isFinite(data.discount) || data.discount < 0) errors.discount = 'O desconto não pode ser negativo.';
  else if (rawSubtotal > 0 && data.discount >= rawSubtotal) errors.discount = 'O desconto deve ser menor que o subtotal.';
  if (data.items.some((item) => item.description.trim() !== '' && item.quantity <= 0)) errors.items = 'A quantidade de cada item deve ser maior que zero.';
  if (data.items.some((item) => item.description.trim() !== '' && item.unitPrice < 0)) errors.items = 'O valor unitário não pode ser negativo.';
  return errors;
}

export function orcamentoTotals(data: OrcamentoData): ItemsSummary {
  return computeItems(data.items, data.discount);
}

/* ---------------------------------- Recibo ---------------------------------- */

export const PAYMENT_METHODS = ['Pix', 'Transferência bancária', 'Cartão de crédito', 'Cartão de débito', 'Dinheiro', 'Boleto', 'Outro'] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export interface ReciboData {
  number: string;
  issueDate: string;
  payerName: string;
  payerDocument: string;
  payerEmail: string;
  amount: number;
  referent: string;
  paymentMethod: PaymentMethod | string;
  city: string;
  notes: string;
}

export function validateRecibo(data: ReciboData, profile: Profile): ValidationErrors {
  // A cidade do recibo é um campo próprio (data.city); o perfil não precisa ter cidade para emitir o recibo.
  const errors: ValidationErrors = validateProfile(profile);
  if (!data.payerName.trim()) errors.payerName = 'Informe quem fez o pagamento.';
  if (data.payerEmail.trim() && !isValidEmail(data.payerEmail)) errors.payerEmail = 'Confira o e-mail informado.';
  if (!Number.isFinite(data.amount) || data.amount <= 0) errors.amount = 'Informe um valor maior que zero.';
  if (data.amount > 1_000_000_000) errors.amount = 'Valor acima do limite suportado (R$ 1 bilhão).';
  if (!data.referent.trim()) errors.referent = 'Descreva a que se refere o pagamento.';
  if (!data.paymentMethod.trim()) errors.paymentMethod = 'Escolha a forma de pagamento.';
  if (!isValidISODate(data.issueDate)) errors.issueDate = 'Informe uma data válida.';
  if (!data.city.trim()) errors.city = 'Informe a cidade do recibo.';
  return errors;
}

/* --------------------------------- Contrato --------------------------------- */

export interface ContractData {
  number: string;
  issueDate: string;
  clientName: string;
  clientDocument: string;
  clientAddress: string;
  clientEmail: string;
  clientPhone: string;
  projectTitle: string;
  projectDescription: string;
  deliverables: string;
  startDate: string;
  deadline: string;
  totalValue: number;
  paymentTerms: string;
  revisions: string;
  city: string;
  forumCity: string;
}

export function parseDeliverables(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-•*\d.)\s]+/, '').trim())
    .filter(Boolean);
}

export function validateContract(data: ContractData, profile: Profile): ValidationErrors {
  const errors: ValidationErrors = validateProfile(profile, { requireDocument: true, requireAddress: true, requireCity: true });
  if (!data.clientName.trim()) errors.clientName = 'Informe o nome do contratante.';
  if (!data.clientDocument.trim()) errors.clientDocument = 'Informe o CPF ou CNPJ do contratante.';
  if (!data.clientAddress.trim()) errors.clientAddress = 'Informe o endereço do contratante.';
  if (!data.clientEmail.trim()) errors.clientEmail = 'Informe o e-mail do contratante.';
  else if (!isValidEmail(data.clientEmail)) errors.clientEmail = 'Confira o e-mail do contratante.';
  if (!data.projectTitle.trim()) errors.projectTitle = 'Dê um título ao projeto.';
  if (!data.projectDescription.trim()) errors.projectDescription = 'Descreva o objeto do contrato.';
  if (!isValidISODate(data.issueDate)) errors.issueDate = 'Informe uma data válida.';
  if (!isValidISODate(data.startDate)) errors.startDate = 'Informe a data de início.';
  if (!isValidISODate(data.deadline)) errors.deadline = 'Informe o prazo de entrega.';
  if (isValidISODate(data.startDate) && isValidISODate(data.deadline) && data.deadline < data.startDate) {
    errors.deadline = 'O prazo deve ser igual ou posterior ao início.';
  }
  if (!Number.isFinite(data.totalValue) || data.totalValue <= 0) errors.totalValue = 'Informe um valor maior que zero.';
  if (data.totalValue > 1_000_000_000) errors.totalValue = 'Valor acima do limite suportado (R$ 1 bilhão).';
  if (!data.paymentTerms.trim()) errors.paymentTerms = 'Descreva a forma e as condições de pagamento.';
  if (!data.city.trim()) errors.city = 'Informe a cidade de assinatura.';
  if (!data.forumCity.trim()) errors.forumCity = 'Informe a comarca (cidade) para foro.';
  return errors;
}

/* ------------------------------ Nomes e números ------------------------------ */

export function slugify(text: string, fallback = 'documento'): string {
  const slug = (text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
    .replace(/-+$/g, '');
  return slug || fallback;
}

export function documentFilename(kind: 'orcamento' | 'recibo' | 'contrato' | 'relatorio', number: string, clientOrTitle: string): string {
  const prefix = kind === 'orcamento' ? 'orcamento' : kind === 'recibo' ? 'recibo' : kind === 'contrato' ? 'contrato' : 'relatorio-preco';
  const num = slugify(number || '', '').slice(0, 12);
  const name = slugify(clientOrTitle || '', '');
  return [prefix, num, name].filter(Boolean).join('-') + '.pdf';
}

const LAST_NUMBER_PREFIX = 'freela-clara:v1:last-number:';

export function suggestDocNumber(kind: 'orcamento' | 'recibo' | 'contrato'): string {
  const last = readStored(`${LAST_NUMBER_PREFIX}${kind}`);
  const parsed = last ? Number.parseInt(last, 10) : 0;
  const next = Number.isFinite(parsed) && parsed >= 0 ? parsed + 1 : 1;
  return String(next).padStart(3, '0');
}

export function rememberDocNumber(kind: 'orcamento' | 'recibo' | 'contrato', used: string): void {
  const digits = (used || '').replace(/\D/g, '');
  if (!digits) return;
  writeStored(`${LAST_NUMBER_PREFIX}${kind}`, String(Math.min(999_999, Number.parseInt(digits, 10))));
}

/** Data padrão de hoje em formato ISO local (reexport para conveniência dos consumidores). */
export function defaultIssueDate(): string {
  return todayISO();
}
