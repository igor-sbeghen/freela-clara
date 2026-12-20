import { formatBRL, formatInputNumber, formatQuantity, parseLocaleNumber } from '../lib/money';
import { PRICING_DEFAULTS, calculatePricing, type PricingField, type PricingInput, type PricingResult } from '../lib/pricing';
import { EMPTY_PROFILE, documentFilename } from '../lib/documents';
import { loadProfile } from '../lib/profile-store';

const ORDER: PricingField[] = [
  'proLabore',
  'fixedCosts',
  'fixedTaxes',
  'taxPercent',
  'variableCostPercent',
  'reservePercent',
  'billableHoursPerWeek',
  'workWeeksPerYear',
  'projectHours',
  'scopeBufferPercent',
];

const INPUT_FORMAT: Record<PricingField, 'money' | 'percent' | 'hours' | 'weeks'> = {
  proLabore: 'money',
  fixedCosts: 'money',
  fixedTaxes: 'money',
  taxPercent: 'percent',
  variableCostPercent: 'percent',
  reservePercent: 'percent',
  billableHoursPerWeek: 'hours',
  workWeeksPerYear: 'weeks',
  projectHours: 'hours',
  scopeBufferPercent: 'percent',
};

function fieldInput(field: PricingField): HTMLInputElement | null {
  return document.querySelector<HTMLInputElement>(`[data-calc-field="${field}"]`);
}

function formatForInput(field: PricingField, value: number): string {
  switch (INPUT_FORMAT[field]) {
    case 'money':
      return formatInputNumber(value, 2);
    case 'percent':
      return formatQuantity(value);
    case 'hours':
    case 'weeks':
      return formatQuantity(value);
  }
}

function setOutput(name: string, value: string): void {
  document.querySelectorAll<HTMLElement>(`[data-result="${name}"]`).forEach((element) => {
    element.textContent = value;
  });
}

function setBreakdown(name: string, value: string): void {
  document.querySelectorAll<HTMLElement>(`[data-breakdown="${name}"]`).forEach((element) => {
    element.textContent = value;
  });
}

function readInput(): PricingInput {
  const raw = {} as PricingInput;
  for (const field of ORDER) {
    const input = fieldInput(field);
    raw[field] = parseLocaleNumber(input?.value ?? '');
  }
  return raw;
}

function clearFieldErrors(): void {
  document.querySelectorAll<HTMLElement>('[data-calc-field]').forEach((input) => {
    const field = input.closest<HTMLElement>('.field');
    field?.classList.remove('has-error');
    input.removeAttribute('aria-invalid');
    const error = field?.querySelector<HTMLElement>('[data-calc-error-for]');
    if (error) error.textContent = '';
  });
}

function showFieldErrors(result: PricingResult): void {
  for (const field of ORDER) {
    const message = result.errors[field];
    if (!message) continue;
    const input = fieldInput(field);
    const wrapper = input?.closest<HTMLElement>('.field');
    wrapper?.classList.add('has-error');
    input?.setAttribute('aria-invalid', 'true');
    const error = wrapper?.querySelector<HTMLElement>('[data-calc-error-for]');
    if (error) error.textContent = message;
  }
}

function setSegment(name: string, value: number, total: number): void {
  const segment = document.querySelector<HTMLElement>(`[data-seg="${name}"]`);
  if (!segment) return;
  if (total <= 0 || value <= 0) {
    segment.style.display = 'none';
    return;
  }
  segment.style.display = 'block';
  segment.style.flex = `${value} 1 0`;
}

function renderResult(result: PricingResult): void {
  const content = document.querySelector<HTMLElement>('[data-calc-content]');
  const errorBox = document.querySelector<HTMLElement>('[data-calc-error]');
  if (!result.valid) {
    if (content) content.hidden = true;
    if (errorBox) errorBox.hidden = false;
    return;
  }
  if (content) content.hidden = false;
  if (errorBox) errorBox.hidden = true;

  setOutput('hourlyRate', formatBRL(result.hourlyRate));
  setOutput('monthlyRevenue', formatBRL(result.monthlyRevenue));
  setOutput('dailyRate', formatBRL(result.dailyRate));
  setOutput('projectPrice', formatBRL(result.projectPrice));
  setOutput('projectTitle', `Projeto de ${formatQuantity(inputHours())} h`);
  setOutput(
    'projectSub',
    `Preço mínimo: ${formatBRL(result.projectBasePrice)} · folga de ${formatQuantity(inputBuffer())}% para escopo`,
  );
  setOutput(
    'mainSub',
    `Isso equivale a ${formatBRL(result.dailyRate)} por dia de 8 h e a ${formatQuantity(result.billableHoursPerMonth)} h faturáveis por mês.`,
  );

  // Compartilhamento orgânico pelo WhatsApp: o visitante decide se e para quem enviar.
  const shareLink = document.querySelector<HTMLAnchorElement>('[data-share-whatsapp]');
  if (shareLink) {
    const message = `Calculei minha hora no Freela Clara: ${formatBRL(result.hourlyRate)}. Faça a sua conta grátis (sem login): https://freela-clara.deed.page/precificador`;
    shareLink.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
  }
  setOutput('totalRevenue', formatBRL(result.monthlyRevenue));
  setBreakdown('proLabore', formatBRL(result.breakdown.proLabore));
  setBreakdown('fixedCosts', formatBRL(result.breakdown.fixedCosts));
  setBreakdown('fixedTaxes', formatBRL(result.breakdown.fixedTaxes));
  setBreakdown('revenueTaxes', formatBRL(result.breakdown.revenueTaxes));
  setBreakdown('variableCosts', formatBRL(result.breakdown.variableCosts));
  setBreakdown('reserve', formatBRL(result.breakdown.reserve));

  const b = result.breakdown;
  const total = b.total;
  setSegment('proLabore', b.proLabore, total);
  setSegment('fixed', b.fixedCosts + b.fixedTaxes, total);
  setSegment('taxes', b.revenueTaxes, total);
  setSegment('variable', b.variableCosts, total);
  setSegment('reserve', b.reserve, total);
}

function inputHours(): number {
  const value = parseLocaleNumber(fieldInput('projectHours')?.value ?? '');
  return Number.isFinite(value) && value > 0 ? value : PRICING_DEFAULTS.projectHours;
}

function inputBuffer(): number {
  const value = parseLocaleNumber(fieldInput('scopeBufferPercent')?.value ?? '');
  return Number.isFinite(value) && value >= 0 ? value : PRICING_DEFAULTS.scopeBufferPercent;
}

function update(): PricingResult {
  const input = readInput();
  const result = calculatePricing(input);
  clearFieldErrors();
  if (!result.valid) showFieldErrors(result);
  renderResult(result);
  return result;
}

function fillDefaults(): void {
  for (const field of ORDER) {
    const input = fieldInput(field);
    if (input) input.value = formatForInput(field, PRICING_DEFAULTS[field]);
  }
}

function reportProfile() {
  const profile = loadProfile();
  // Se o perfil estiver vazio, o relatório ainda é gerado com o cabeçalho padrão do Freela Clara.
  return profile.name || profile.businessName ? profile : { ...EMPTY_PROFILE, businessName: 'Relatório de precificação' };
}

async function generateReport(input: PricingInput, result: PricingResult): Promise<void> {
  if (!result.valid) return;
  try {
    const { buildPricingReportPdf } = await import('../lib/pdf');
    const doc = buildPricingReportPdf(input, result, reportProfile(), { isPro: true });
    doc.save(documentFilename('relatorio', '', ''));
    window.FreelaClara?.toast('Relatório de precificação gerado em PDF.');
  } catch {
    window.FreelaClara?.toast('Não foi possível gerar o PDF agora. Recarregue a página e tente novamente.');
  }
}

function handleReportClick(): void {
  const input = readInput();
  const result = calculatePricing(input);
  if (!result.valid) {
    update();
    const firstError = document.querySelector<HTMLElement>('.field.has-error input');
    firstError?.focus();
    window.FreelaClara?.toast('Corrija os campos destacados antes de gerar o relatório.');
    return;
  }
  const run = (): Promise<void> => generateReport(input, result);
  if (!window.FreelaClara || window.FreelaClara.isPro()) {
    void run();
    return;
  }
  window.FreelaClara.openCheckout({
    reason: 'O relatório de precificação em PDF, com suas premissas e a composição do faturamento, faz parte do Pro. Desbloqueie uma vez e baixe quantos relatórios quiser.',
    onPaid: run,
  });
}

function handleRestoreExample(): void {
  fillDefaults();
  update();
}

function init(): void {
  const form = document.getElementById('calc-form');
  if (!form) return;

  for (const field of ORDER) {
    const input = fieldInput(field);
    if (!input) continue;
    if (input.value.trim() === '') input.value = formatForInput(field, PRICING_DEFAULTS[field]);
    input.addEventListener('input', () => update());
    input.addEventListener('blur', () => {
      const value = parseLocaleNumber(input.value);
      if (Number.isFinite(value) && value >= 0) input.value = formatForInput(field, value);
      update();
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    update();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-restore-example]').forEach((button) => {
    button.addEventListener('click', handleRestoreExample);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-download-report]').forEach((button) => {
    button.addEventListener('click', handleReportClick);
  });

  update();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
