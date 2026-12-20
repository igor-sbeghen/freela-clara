import { describe, expect, it } from 'vitest';
import { PRICING_DEFAULTS, calculateHourlyRate, calculatePricing, type PricingInput } from '@/lib/pricing';

describe('calculatePricing', () => {
  it('calcula o exemplo padrão com a fórmula esperada', () => {
    const result = calculatePricing(PRICING_DEFAULTS);
    expect(result.valid).toBe(true);
    // (5000 + 600 + 80) / (1 - 0,21) = 7.189,8734...
    expect(result.monthlyRevenue).toBe(7189.87);
    // 25 h/semana × 46 semanas / 12 = 95,8333 h/mês
    expect(result.billableHoursPerMonth).toBe(95.83);
    expect(result.hourlyRate).toBe(75.02);
    expect(result.dailyRate).toBe(600.16);
    expect(result.projectBasePrice).toBe(1500.4);
    expect(result.projectPrice).toBe(1725.46);
    expect(result.scopeBufferValue).toBe(225.06);
    expect(result.contributionMarginPercent).toBeCloseTo(79, 5);
  });

  it('a composição do faturamento soma exatamente o faturamento', () => {
    const result = calculatePricing(PRICING_DEFAULTS);
    const b = result.breakdown;
    expect(b.proLabore + b.fixedCosts + b.fixedTaxes + b.variableCosts + b.revenueTaxes + b.reserve).toBeCloseTo(b.total, 2);
    expect(b.total).toBe(result.monthlyRevenue);
    expect(b.proLabore).toBe(5000);
    expect(b.fixedCosts).toBe(600);
    expect(b.fixedTaxes).toBe(80);
    expect(result.monthlyTaxesTotal).toBeCloseTo(80 + b.revenueTaxes, 2);
  });

  it('sem impostos, custos variáveis ou reserva, o faturamento é a soma das necessidades', () => {
    const input: PricingInput = {
      ...PRICING_DEFAULTS,
      proLabore: 4000,
      fixedCosts: 500,
      fixedTaxes: 0,
      taxPercent: 0,
      variableCostPercent: 0,
      reservePercent: 0,
      billableHoursPerWeek: 20,
      workWeeksPerYear: 48,
      projectHours: 10,
      scopeBufferPercent: 0,
    };
    const result = calculatePricing(input);
    expect(result.valid).toBe(true);
    expect(result.monthlyRevenue).toBe(4500);
    expect(result.billableHoursPerMonth).toBe(80);
    expect(result.hourlyRate).toBe(56.25);
    expect(result.projectBasePrice).toBe(562.5);
    expect(result.projectPrice).toBe(562.5);
    expect(result.breakdown.reserve).toBe(0);
  });

  it('rejeita deduções que consomem 95% ou mais', () => {
    const result = calculatePricing({ ...PRICING_DEFAULTS, taxPercent: 50, variableCostPercent: 25, reservePercent: 20 });
    expect(result.valid).toBe(false);
    expect(result.errors.reservePercent).toContain('95%');
    expect(result.hourlyRate).toBe(0);
  });

  it('valida horas, semanas e projeto', () => {
    let result = calculatePricing({ ...PRICING_DEFAULTS, billableHoursPerWeek: 0 });
    expect(result.valid).toBe(false);
    expect(result.errors.billableHoursPerWeek).toBeTruthy();

    result = calculatePricing({ ...PRICING_DEFAULTS, workWeeksPerYear: 53 });
    expect(result.valid).toBe(false);
    expect(result.errors.workWeeksPerYear).toBeTruthy();

    result = calculatePricing({ ...PRICING_DEFAULTS, projectHours: 0 });
    expect(result.valid).toBe(false);
    expect(result.errors.projectHours).toBeTruthy();
  });

  it('rejeita valores negativos, NaN e percentuais acima de 100', () => {
    let result = calculatePricing({ ...PRICING_DEFAULTS, proLabore: -1 });
    expect(result.valid).toBe(false);
    expect(result.errors.proLabore).toBeTruthy();

    result = calculatePricing({ ...PRICING_DEFAULTS, fixedCosts: Number.NaN });
    expect(result.valid).toBe(false);
    expect(result.errors.fixedCosts).toBeTruthy();

    result = calculatePricing({ ...PRICING_DEFAULTS, scopeBufferPercent: 120 });
    expect(result.valid).toBe(false);
    expect(result.errors.scopeBufferPercent).toBeTruthy();
  });

  it('exige alguma necessidade mensal', () => {
    const result = calculatePricing({ ...PRICING_DEFAULTS, proLabore: 0, fixedCosts: 0, fixedTaxes: 0 });
    expect(result.valid).toBe(false);
    expect(result.errors.proLabore).toBeTruthy();
  });

  it('calcula hora válida pelo atalho', () => {
    expect(calculateHourlyRate(PRICING_DEFAULTS)).toBe(75.02);
    expect(Number.isNaN(calculateHourlyRate({ ...PRICING_DEFAULTS, billableHoursPerWeek: 0 }))).toBe(true);
  });
});
