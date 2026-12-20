import { roundMoney } from './money';

export interface PricingInput {
  /** Pró-labore desejado por mês (o que você quer receber pelo seu trabalho). */
  proLabore: number;
  /** Custos fixos mensais do negócio (ferramentas, internet, contador, equipamento etc.). */
  fixedCosts: number;
  /** Obrigações fixas mensais (ex.: DAS do MEI), independentes do faturamento. */
  fixedTaxes: number;
  /** Impostos percentuais sobre o faturamento (ex.: Simples Nacional, ISS). */
  taxPercent: number;
  /** Custos variáveis por projeto, em % do faturamento (materiais, freelancers, taxas). */
  variableCostPercent: number;
  /** Reserva de lucro/crescimento da empresa, em % do faturamento. */
  reservePercent: number;
  /** Horas por semana que você consegue efetivamente vender/faturar. */
  billableHoursPerWeek: number;
  /** Semanas trabalhadas por ano (desconte férias, feriados e semanas sem projeto). */
  workWeeksPerYear: number;
  /** Horas estimadas para o projeto que você quer precificar. */
  projectHours: number;
  /** Folga para escopo, retrabalho e imprevistos, em % sobre o preço do projeto. */
  scopeBufferPercent: number;
}

export type PricingField = keyof PricingInput;

export interface PricingBreakdown {
  proLabore: number;
  fixedCosts: number;
  fixedTaxes: number;
  variableCosts: number;
  revenueTaxes: number;
  reserve: number;
  total: number;
}

export interface PricingResult {
  valid: boolean;
  errors: Partial<Record<PricingField, string>>;
  /** Soma das deduções percentuais (impostos + custos variáveis + reserva). */
  deductionsPercent: number;
  /** Fração do faturamento que sobra para cobrir renda e custos fixos. */
  contributionMarginPercent: number;
  billableHoursPerMonth: number;
  monthlyRevenue: number;
  hourlyRate: number;
  dailyRate: number;
  projectBasePrice: number;
  projectPrice: number;
  scopeBufferValue: number;
  monthlyTaxesTotal: number;
  breakdown: PricingBreakdown;
}

export const PRICING_DEFAULTS: PricingInput = {
  proLabore: 5000,
  fixedCosts: 600,
  fixedTaxes: 80,
  taxPercent: 6,
  variableCostPercent: 5,
  reservePercent: 10,
  billableHoursPerWeek: 25,
  workWeeksPerYear: 46,
  projectHours: 20,
  scopeBufferPercent: 15,
};

const ZERO_BREAKDOWN: PricingBreakdown = {
  proLabore: 0,
  fixedCosts: 0,
  fixedTaxes: 0,
  variableCosts: 0,
  revenueTaxes: 0,
  reserve: 0,
  total: 0,
};

function invalid(errors: Partial<Record<PricingField, string>>): PricingResult {
  return {
    valid: false,
    errors,
    deductionsPercent: 0,
    contributionMarginPercent: 0,
    billableHoursPerMonth: 0,
    monthlyRevenue: 0,
    hourlyRate: 0,
    dailyRate: 0,
    projectBasePrice: 0,
    projectPrice: 0,
    scopeBufferValue: 0,
    monthlyTaxesTotal: 0,
    breakdown: { ...ZERO_BREAKDOWN },
  };
}

/**
 * Calcula quanto você precisa faturar por mês, sua hora e o preço de um projeto.
 *
 * Raciocínio:
 *   Faturamento (R) = pró-labore + custos fixos + obrigações fixas
 *                     + impostos%·R + custos variáveis%·R + reserva%·R
 *   R = (pró-labore + custos fixos + obrigações fixas) / (1 - impostos% - variáveis% - reserva%)
 *   Hora = R / horas faturáveis no mês
 *   Projeto sugerido = Hora × horas do projeto × (1 + folga de escopo%)
 */
export function calculatePricing(input: PricingInput): PricingResult {
  const errors: Partial<Record<PricingField, string>> = {};
  const values = Object.keys(PRICING_DEFAULTS) as PricingField[];

  for (const field of values) {
    const value = input[field];
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      errors[field] = 'Informe um número válido.';
    } else if (value < 0) {
      errors[field] = 'O valor não pode ser negativo.';
    }
  }

  const maxMoney: Partial<Record<PricingField, number>> = {
    proLabore: 10_000_000,
    fixedCosts: 10_000_000,
    fixedTaxes: 10_000_000,
  };
  for (const [field, max] of Object.entries(maxMoney) as [PricingField, number][]) {
    if (!errors[field] && input[field] > max) errors[field] = 'Valor acima do limite permitido.';
  }

  const percentFields: PricingField[] = ['taxPercent', 'variableCostPercent', 'reservePercent', 'scopeBufferPercent'];
  for (const field of percentFields) {
    if (!errors[field] && input[field] > 100) errors[field] = 'Use um percentual entre 0 e 100.';
  }

  if (!errors.billableHoursPerWeek) {
    if (input.billableHoursPerWeek <= 0) errors.billableHoursPerWeek = 'Informe ao menos 1 hora por semana.';
    else if (input.billableHoursPerWeek > 80) errors.billableHoursPerWeek = 'Use no máximo 80 horas por semana.';
  }
  if (!errors.workWeeksPerYear) {
    if (input.workWeeksPerYear <= 0) errors.workWeeksPerYear = 'Informe ao menos 1 semana por ano.';
    else if (input.workWeeksPerYear > 52) errors.workWeeksPerYear = 'Use no máximo 52 semanas por ano.';
  }
  if (!errors.projectHours) {
    if (input.projectHours <= 0) errors.projectHours = 'Informe as horas estimadas do projeto.';
    else if (input.projectHours > 5000) errors.projectHours = 'Use no máximo 5.000 horas por projeto.';
  }

  if (!errors.taxPercent && !errors.variableCostPercent && !errors.reservePercent) {
    const totalDeductions = input.taxPercent + input.variableCostPercent + input.reservePercent;
    if (totalDeductions >= 95) {
      errors.reservePercent = 'Impostos, custos variáveis e reserva somam 95% ou mais. Reduza para sobrar algo para sua renda e seus custos.';
    }
  }

  if (!errors.proLabore && !errors.fixedCosts && !errors.fixedTaxes) {
    if (input.proLabore + input.fixedCosts + input.fixedTaxes <= 0) {
      errors.proLabore = 'Informe ao menos um valor de renda ou custo mensal.';
    }
  }

  if (Object.keys(errors).length > 0) return invalid(errors);

  const deductionsPercent = input.taxPercent + input.variableCostPercent + input.reservePercent;
  const contributionMarginPercent = 1 - deductionsPercent / 100;
  const billableHoursPerMonth = (input.billableHoursPerWeek * input.workWeeksPerYear) / 12;
  const fixedNeeds = input.proLabore + input.fixedCosts + input.fixedTaxes;
  const monthlyRevenue = roundMoney(fixedNeeds / contributionMarginPercent);
  const hourlyRate = roundMoney(monthlyRevenue / billableHoursPerMonth);
  const dailyRate = roundMoney(hourlyRate * 8);
  const projectBasePrice = roundMoney(hourlyRate * input.projectHours);
  const projectPrice = roundMoney(projectBasePrice * (1 + input.scopeBufferPercent / 100));
  const scopeBufferValue = roundMoney(projectPrice - projectBasePrice);

  const variableCosts = roundMoney((monthlyRevenue * input.variableCostPercent) / 100);
  const revenueTaxes = roundMoney((monthlyRevenue * input.taxPercent) / 100);
  const fixedCosts = roundMoney(input.fixedCosts);
  const fixedTaxes = roundMoney(input.fixedTaxes);
  const proLabore = roundMoney(input.proLabore);
  // A reserva fecha a conta com o arredondamento, garantindo que a soma bata com o faturamento.
  const reserve = roundMoney(monthlyRevenue - proLabore - fixedCosts - fixedTaxes - variableCosts - revenueTaxes);
  const monthlyTaxesTotal = roundMoney(fixedTaxes + revenueTaxes);

  return {
    valid: true,
    errors: {},
    deductionsPercent,
    contributionMarginPercent: contributionMarginPercent * 100,
    billableHoursPerMonth: Math.round(billableHoursPerMonth * 100) / 100,
    monthlyRevenue,
    hourlyRate,
    dailyRate,
    projectBasePrice,
    projectPrice,
    scopeBufferValue,
    monthlyTaxesTotal,
    breakdown: {
      proLabore,
      fixedCosts,
      fixedTaxes,
      variableCosts,
      revenueTaxes,
      reserve,
      total: monthlyRevenue,
    },
  };
}

/** Atalho: retorna apenas a hora calculada (NaN se inválido). */
export function calculateHourlyRate(input: PricingInput): number {
  const result = calculatePricing(input);
  return result.valid ? result.hourlyRate : NaN;
}
