import { describe, expect, it } from 'vitest';
import {
  addDaysISO,
  addMonthsISO,
  amountInWordsBRL,
  formatBRL,
  formatDateBR,
  formatDateLongBR,
  formatQuantity,
  integerToWords,
  parseClamped,
  parseLocaleNumber,
  parseNonNegative,
  roundMoney,
  todayISO,
} from '@/lib/money';

describe('parseLocaleNumber', () => {
  it('entende o formato brasileiro', () => {
    expect(parseLocaleNumber('1.234,56')).toBe(1234.56);
    expect(parseLocaleNumber('R$ 1.234,56')).toBe(1234.56);
    expect(parseLocaleNumber('1234,5')).toBe(1234.5);
    expect(parseLocaleNumber('0,99')).toBe(0.99);
    expect(parseLocaleNumber('1.234')).toBe(1234);
    expect(parseLocaleNumber('1.000.000')).toBe(1000000);
  });

  it('aceita ponto decimal quando não parece separador de milhar', () => {
    expect(parseLocaleNumber('1234.56')).toBe(1234.56);
    expect(parseLocaleNumber('12.5')).toBe(12.5);
    expect(parseLocaleNumber('0.99')).toBe(0.99);
  });

  it('rejeita entradas inválidas', () => {
    expect(Number.isNaN(parseLocaleNumber(''))).toBe(true);
    expect(Number.isNaN(parseLocaleNumber('abc'))).toBe(true);
    expect(Number.isNaN(parseLocaleNumber('1,2,3'))).toBe(true);
    expect(Number.isNaN(parseLocaleNumber(null))).toBe(true);
  });

  it('trata negativos e limites', () => {
    expect(parseLocaleNumber('-150,50')).toBe(-150.5);
    expect(parseNonNegative('-50')).toBe(0);
    expect(parseNonNegative('abc')).toBe(0);
    expect(parseClamped('150', 0, 100, 10)).toBe(100);
    expect(parseClamped('abc', 0, 100, 10)).toBe(10);
  });
});

describe('formatação', () => {
  it('formata reais', () => {
    expect(formatBRL(1234.56)).toBe('R$ 1.234,56');
    expect(formatBRL(0)).toBe('R$ 0,00');
    expect(formatBRL(-0.001)).toBe('R$ 0,00');
  });

  it('formata quantidades sem zeros desnecessários', () => {
    expect(formatQuantity(12)).toBe('12');
    expect(formatQuantity(12.5)).toBe('12,5');
    expect(formatQuantity(12.345)).toBe('12,35');
  });

  it('arredonda para centavos', () => {
    expect(roundMoney(1.005)).toBe(1.01);
    expect(roundMoney(10 / 3)).toBe(3.33);
  });
});

describe('datas', () => {
  it('soma dias e meses preservando o dia quando possível', () => {
    expect(addDaysISO('2026-12-20', 10)).toBe('2026-12-30');
    expect(addDaysISO('2026-12-25', 10)).toBe('2027-01-04');
    expect(addMonthsISO('2027-01-31', 1)).toBe('2027-02-28');
    expect(addMonthsISO('2026-12-20', 2)).toBe('2027-02-20');
  });

  it('formata datas em pt-BR', () => {
    expect(formatDateBR('2026-12-20')).toBe('20/12/2026');
    expect(formatDateBR('inválida')).toBe('inválida');
    expect(formatDateLongBR('2026-12-20')).toBe('20 de dezembro de 2026');
  });

  it('todayISO usa componentes locais', () => {
    expect(todayISO(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05');
  });
});

describe('integerToWords', () => {
  it.each([
    [0, 'zero'],
    [1, 'um'],
    [10, 'dez'],
    [14, 'quatorze'],
    [21, 'vinte e um'],
    [100, 'cem'],
    [101, 'cento e um'],
    [999, 'novecentos e noventa e nove'],
    [1000, 'mil'],
    [1001, 'mil e um'],
    [1100, 'mil e cem'],
    [1234, 'mil duzentos e trinta e quatro'],
    [1000000, 'um milhão'],
    [1000001, 'um milhão e um'],
    [1234567, 'um milhão, duzentos e trinta e quatro mil, quinhentos e sessenta e sete'],
    [2000000, 'dois milhões'],
    [1000000000, 'um bilhão'],
  ])('converte %i', (value, expected) => {
    expect(integerToWords(value)).toBe(expected);
  });
});

describe('amountInWordsBRL', () => {
  it.each([
    [0, 'zero reais'],
    [1, 'um real'],
    [1.01, 'um real e um centavo'],
    [0.5, 'cinquenta centavos'],
    [5.25, 'cinco reais e vinte e cinco centavos'],
    [1234.56, 'mil duzentos e trinta e quatro reais e cinquenta e seis centavos'],
    [1500, 'mil e quinhentos reais'],
    [1000000, 'um milhão de reais'],
    [1500000, 'um milhão e quinhentos mil reais'],
    [2000000.1, 'dois milhões de reais e dez centavos'],
  ])('escreve %d por extenso', (value, expected) => {
    expect(amountInWordsBRL(value)).toBe(expected);
  });

  it('arredonda centavos corretamente', () => {
    expect(amountInWordsBRL(10.005)).toBe('dez reais e um centavo');
    expect(amountInWordsBRL(0.004)).toBe('zero reais');
  });
});
