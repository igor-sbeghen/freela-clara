/**
 * Utilitários de dinheiro, datas e números em pt-BR.
 * Tudo aqui é puro e testável (sem DOM, sem rede).
 */

export function roundMoney(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Converte texto digitado por uma pessoa no Brasil em número.
 * Aceita "1.234,56", "1234,56", "1234.56", "R$ 1.234,56", "1.234" (mil duzentos e trinta e quatro).
 * Retorna NaN quando não há número válido.
 */
export function parseLocaleNumber(raw: string | number | null | undefined): number {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : NaN;
  if (raw == null) return NaN;
  let text = String(raw)
    .replace(/\u00a0/g, ' ')
    .replace(/\s/g, '')
    .replace(/R\$/gi, '')
    .replace(/%/g, '')
    .replace(/[^\d.,-]/g, '');
  if (!text || text === '-' || text === '.' || text === ',') return NaN;
  const negative = text.startsWith('-');
  text = text.replace(/-/g, '');
  let normalized: string;
  const hasComma = text.includes(',');
  const hasDot = text.includes('.');
  if (hasComma) {
    // pt-BR: vírgula é decimal; pontos são milhares.
    normalized = text.replace(/\./g, '').replace(',', '.');
    if (normalized.indexOf('.') !== normalized.lastIndexOf('.')) return NaN;
  } else if (hasDot) {
    const parts = text.split('.');
    const last = parts[parts.length - 1];
    const looksLikeThousands = parts.length > 2 || (last.length === 3 && parts[0].length >= 1 && parts[0].length <= 3);
    if (looksLikeThousands) {
      normalized = parts.join('');
    } else if (parts.length === 2) {
      normalized = text;
    } else {
      return NaN;
    }
  } else {
    normalized = text;
  }
  if (!/^\d+(\.\d+)?$/.test(normalized)) return NaN;
  const value = Number(normalized);
  if (!Number.isFinite(value)) return NaN;
  return negative ? -value : value;
}

/** Converte entrada de texto em número não negativo; inválido vira 0. */
export function parseNonNegative(raw: string | number | null | undefined): number {
  const value = parseLocaleNumber(raw);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/** Converte entrada de texto em número limitado a [min, max]; inválido vira `fallback`. */
export function parseClamped(raw: string | number | null | undefined, min: number, max: number, fallback = min): number {
  const value = parseLocaleNumber(raw);
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const brlCompactFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatBRL(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  // Evita "-R$ 0,00".
  const normalized = Math.abs(safe) < 0.005 ? 0 : safe;
  return brlFormatter.format(normalized).replace(/\u00a0/g, ' ');
}

export function formatBRLCompact(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return brlCompactFormatter.format(Math.abs(safe) < 0.5 ? 0 : safe).replace(/\u00a0/g, ' ');
}

/** Formata número para edição em campo de texto pt-BR (sem símbolo). */
export function formatInputNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '';
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/** Formata quantidade com até 2 casas, sem zeros desnecessários. */
export function formatQuantity(value: number): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return '0%';
  return `${new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)}%`;
}

export function formatUSD(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return 'US$ 0,00';
  return `US$ ${new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)}`;
}

/* ------------------------------- Datas ------------------------------- */

/** Converte "YYYY-MM-DD" em Date local ao meio-dia, evitando virada por fuso. */
export function parseISODate(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

export function isValidISODate(iso: string): boolean {
  return parseISODate(iso) !== null;
}

export function todayISO(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateBR(iso: string): string {
  const date = parseISODate(iso);
  if (!date) return iso || '';
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
}

export function formatDateLongBR(iso: string): string {
  const date = parseISODate(iso);
  if (!date) return iso || '';
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export function addDaysISO(iso: string, days: number): string {
  const date = parseISODate(iso);
  if (!date) return iso;
  date.setDate(date.getDate() + Math.max(0, Math.trunc(days)));
  return todayISO(date);
}

/** Soma meses preservando o dia quando possível (31/01 + 1 mês = 28/02). */
export function addMonthsISO(iso: string, months: number): string {
  const date = parseISODate(iso);
  if (!date) return iso;
  const day = date.getDate();
  const target = new Date(date.getFullYear(), date.getMonth() + Math.trunc(months), 1, 12, 0, 0, 0);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(day, lastDay));
  return todayISO(target);
}

/* --------------------------- Valor por extenso --------------------------- */

const UNITS = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
const TEENS = ['dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const TENS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const HUNDREDS = ['', 'cem', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

function under1000(n: number): string {
  if (n === 0) return '';
  if (n === 100) return 'cem';
  const h = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (h > 0) parts.push(h === 1 ? 'cento' : HUNDREDS[h]);
  if (rest > 0) {
    if (rest < 10) parts.push(UNITS[rest]);
    else if (rest < 20) parts.push(TEENS[rest - 10]);
    else {
      const t = Math.floor(rest / 10);
      const u = rest % 10;
      parts.push(u > 0 ? `${TENS[t]} e ${UNITS[u]}` : TENS[t]);
    }
  }
  return parts.join(' e ');
}

const SCALES = [
  { singular: '', plural: '' },
  { singular: 'mil', plural: 'mil' },
  { singular: 'milhão', plural: 'milhões' },
  { singular: 'bilhão', plural: 'bilhões' },
  { singular: 'trilhão', plural: 'trilhões' },
];

/** Converte inteiro não negativo (até trilhões) em palavras. */
export function integerToWords(value: number): string {
  let n = Math.floor(Math.abs(value));
  if (!Number.isFinite(n)) return '';
  if (n === 0) return 'zero';
  if (n >= 1_000_000_000_000_000) return String(Math.floor(n));
  const groups: number[] = [];
  while (n > 0) {
    groups.push(n % 1000);
    n = Math.floor(n / 1000);
  }
  const chunks: { text: string; value: number; index: number }[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i];
    if (g === 0) continue;
    let text: string;
    if (i === 0) {
      text = under1000(g);
    } else if (i === 1) {
      text = g === 1 ? 'mil' : `${under1000(g)} mil`;
    } else {
      const scale = SCALES[i];
      text = `${g === 1 ? 'um' : under1000(g)} ${g === 1 ? scale.singular : scale.plural}`;
    }
    chunks.push({ text, value: g, index: i });
  }
  if (chunks.length === 1) return chunks[0].text;
  let out = '';
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    if (i === 0) {
      out = chunk.text;
      continue;
    }
    const isLast = i === chunks.length - 1;
    const lastChunk = chunks[chunks.length - 1];
    if (isLast && (lastChunk.value < 100 || lastChunk.value % 100 === 0)) {
      out += ` e ${chunk.text}`;
    } else if (isLast && chunks.length === 2) {
      out += ` ${chunk.text}`;
    } else {
      out += `, ${chunk.text}`;
    }
  }
  return out;
}

/**
 * Valor monetário em reais por extenso.
 * Ex.: 1.234,56 -> "mil duzentos e trinta e quatro reais e cinquenta e seis centavos".
 */
export function amountInWordsBRL(value: number): string {
  if (!Number.isFinite(value)) return '';
  const negative = value < 0;
  const totalCents = Math.round(Math.abs(value) * 100 + Number.EPSILON);
  const reais = Math.floor(totalCents / 100);
  const cents = totalCents % 100;
  const parts: string[] = [];
  if (reais > 0 || cents === 0) {
    const words = integerToWords(reais);
    if (reais === 1) {
      parts.push('um real');
    } else if (reais >= 1_000_000 && reais % 1_000_000 === 0) {
      parts.push(`${words} de reais`);
    } else {
      parts.push(`${words} reais`);
    }
  }
  if (cents > 0) {
    parts.push(`${integerToWords(cents)} ${cents === 1 ? 'centavo' : 'centavos'}`);
  }
  return `${negative ? 'menos ' : ''}${parts.join(' e ')}`;
}

/** Primeira letra maiúscula (para iniciar frase com o extenso). */
export function capitalizeFirst(text: string): string {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}
