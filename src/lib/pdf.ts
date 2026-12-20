import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { buildContractClauses, contractPartyLabel } from './contract-clauses';
import type { ContractData, OrcamentoData, Profile, ReciboData } from './documents';
import { orcamentoTotals, providerDisplayName } from './documents';
import {
  addDaysISO,
  amountInWordsBRL,
  formatBRL,
  formatDateBR,
  formatDateLongBR,
  formatPercent,
  formatQuantity,
  todayISO,
} from './money';
import type { PricingInput, PricingResult } from './pricing';

/* --------------------------------- Estilo --------------------------------- */

type RGB = [number, number, number];
type FontFamily = 'helvetica' | 'times';
type FontStyle = 'normal' | 'bold' | 'italic' | 'bolditalic';

const INK: RGB = [16, 35, 28];
const INK_SOFT: RGB = [66, 83, 75];
const MUTED: RGB = [104, 116, 109];
const LINE: RGB = [221, 216, 202];
const PAPER: RGB = [249, 247, 241];
const LIME: RGB = [217, 245, 107];
const GREEN: RGB = [31, 111, 84];
const WHITE: RGB = [255, 255, 255];

const MARGIN = 18;
const MIN_BOTTOM = 26;
/** URL exibida e clicável no rodapé dos PDFs gratuitos (loop de aquisição). */
export const FREE_PDF_FOOTER_URL = 'https://freela-clara.deed.page/';

interface DocContext {
  label: string;
  number?: string;
  profile: Profile;
  isPro: boolean;
}

export interface PdfOptions {
  isPro: boolean;
  generatedAt?: Date;
}

/* ------------------------------- Utilitários ------------------------------- */

/** Remove caracteres que as fontes padrão do PDF não renderizam e normaliza pontuação. */
export function pdfText(value: unknown): string {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/[\u2018\u2019\u2032]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00a0/g, ' ')
    .replace(/[\u2022\u25CF\u25AA]/g, '-')
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');
}

function setFont(doc: jsPDF, family: FontFamily, style: FontStyle, size: number, color: RGB = INK): void {
  doc.setFont(family, style);
  doc.setFontSize(size);
  doc.setTextColor(color[0], color[1], color[2]);
}

function setFill(doc: jsPDF, color: RGB): void {
  doc.setFillColor(color[0], color[1], color[2]);
}

function setDraw(doc: jsPDF, color: RGB): void {
  doc.setDrawColor(color[0], color[1], color[2]);
}

function pageWidth(doc: jsPDF): number {
  return doc.internal.pageSize.getWidth();
}

function pageHeight(doc: jsPDF): number {
  return doc.internal.pageSize.getHeight();
}

function drawTopAccent(doc: jsPDF): void {
  const w = pageWidth(doc);
  setFill(doc, INK);
  doc.rect(0, 0, w, 3, 'F');
  setFill(doc, LIME);
  doc.rect(0, 0, 38, 3, 'F');
}

function drawLabel(doc: jsPDF, text: string, x: number, y: number, color: RGB = GREEN): number {
  setFont(doc, 'helvetica', 'bold', 7.4, color);
  doc.text(pdfText(text).toUpperCase(), x, y);
  return y + 4.4;
}

function drawContinuationHeader(doc: jsPDF, ctx: DocContext): number {
  drawTopAccent(doc);
  const w = pageWidth(doc);
  setFont(doc, 'helvetica', 'normal', 7.5, MUTED);
  const left = `${ctx.label}${ctx.number ? ` nº ${ctx.number}` : ''}`;
  doc.text(pdfText(left), MARGIN, 13.2);
  doc.text(pdfText(providerDisplayName(ctx.profile) || 'Freela Clara'), w - MARGIN, 13.2, { align: 'right' });
  setDraw(doc, LINE);
  doc.setLineWidth(0.2);
  doc.line(MARGIN, 16.2, w - MARGIN, 16.2);
  return 26.5;
}

/** Garante espaço vertical; se faltar, cria nova página com cabeçalho de continuação. */
function ensureSpace(doc: jsPDF, ctx: DocContext, y: number, needed: number): number {
  const limit = pageHeight(doc) - MIN_BOTTOM;
  if (y + needed <= limit) return y;
  doc.addPage();
  return drawContinuationHeader(doc, ctx);
}

function drawWrapped(
  doc: jsPDF,
  ctx: DocContext,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  opts: {
    size?: number;
    color?: RGB;
    family?: FontFamily;
    style?: FontStyle;
    lineHeight?: number;
    paragraphGap?: number;
    minNeeded?: number;
  } = {},
): number {
  const size = opts.size ?? 9.6;
  const lineHeight = opts.lineHeight ?? size * 0.46;
  const paragraphGap = opts.paragraphGap ?? 1.8;
  setFont(doc, opts.family ?? 'helvetica', opts.style ?? 'normal', size, opts.color ?? INK);
  const raw = pdfText(text);
  const paragraphs = raw
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').replace(/[ \t]+/g, ' ').trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return y;
  for (let p = 0; p < paragraphs.length; p++) {
    const lines = doc.splitTextToSize(paragraphs[p], maxWidth) as string[];
    for (const line of lines) {
      y = ensureSpace(doc, ctx, y, opts.minNeeded ?? lineHeight + 2);
      doc.text(line, x, y);
      y += lineHeight;
    }
    if (p < paragraphs.length - 1) y += paragraphGap;
  }
  return y;
}

function drawBulletList(
  doc: jsPDF,
  ctx: DocContext,
  items: string[],
  x: number,
  y: number,
  maxWidth: number,
  opts: { size?: number; lineHeight?: number; color?: RGB } = {},
): number {
  const size = opts.size ?? 9.4;
  const lineHeight = opts.lineHeight ?? size * 0.46;
  for (const item of items) {
    // A fonte precisa estar configurada ANTES de medir as linhas.
    setFont(doc, 'helvetica', 'normal', size, opts.color ?? INK);
    const lines = doc.splitTextToSize(pdfText(item), maxWidth - 5) as string[];
    if (lines.length === 0) continue;
    y = ensureSpace(doc, ctx, y, lineHeight + 2);
    setFill(doc, opts.color ?? GREEN);
    doc.circle(x + 1.3, y - 1.25, 0.58, 'F');
    for (const line of lines) {
      y = ensureSpace(doc, ctx, y, lineHeight + 2);
      doc.text(line, x + 5, y);
      y += lineHeight;
    }
    y += 1.2;
  }
  return y;
}

function drawFooters(doc: jsPDF, ctx: DocContext, freeFooter = true): void {
  const total = doc.getNumberOfPages();
  const w = pageWidth(doc);
  const h = pageHeight(doc);
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    setDraw(doc, LINE);
    doc.setLineWidth(0.2);
    doc.line(MARGIN, h - 15.5, w - MARGIN, h - 15.5);
    const isFreeFooter = !ctx.isPro && freeFooter;
    const left = isFreeFooter
      ? 'Feito com Freela Clara · freela-clara.deed.page · versão gratuita'
      : `${ctx.label}${ctx.number ? ` nº ${ctx.number}` : ''}`;
    setFont(doc, 'helvetica', 'normal', 7.6, MUTED);
    const leftText = pdfText(left);
    doc.text(leftText, MARGIN, h - 10.6);
    if (isFreeFooter) {
      // Torna o endereço no rodapé clicável nos leitores de PDF.
      try {
        const textWidth = doc.getTextWidth(leftText);
        doc.link(MARGIN - 0.5, h - 13.4, textWidth + 2, 4.2, { url: FREE_PDF_FOOTER_URL });
      } catch {
        /* alguns visualizadores ignoram anotações de link; o texto continua legível */
      }
    }
    doc.text(`Página ${i} de ${total}`, w - MARGIN, h - 10.6, { align: 'right' });
  }
}

function drawLogo(doc: jsPDF, dataUrl: string, x: number, top: number, maxW: number, maxH: number): number {
  if (!dataUrl) return 0;
  try {
    const props = doc.getImageProperties(dataUrl);
    const ratio = Math.min(maxW / props.width, maxH / props.height);
    const w = props.width * ratio;
    const h = props.height * ratio;
    const format = /^data:image\/png/i.test(dataUrl) ? 'PNG' : 'JPEG';
    doc.addImage(dataUrl, format, x, top, w, h, undefined, 'FAST');
    return h;
  } catch {
    return 0;
  }
}

function drawFirstHeader(
  doc: jsPDF,
  ctx: DocContext,
  opts: { eyebrow: string; title: string; meta?: string[] },
): number {
  drawTopAccent(doc);
  const w = pageWidth(doc);
  const rightX = w - MARGIN;
  const profile = ctx.profile;
  let leftY = 16.8;

  if (profile.logoDataUrl) {
    const logoH = drawLogo(doc, profile.logoDataUrl, MARGIN, 12.5, 38, 15);
    if (logoH > 0) leftY = 12.5 + logoH + 4.6;
  }

  setFont(doc, 'times', 'bold', profile.logoDataUrl ? 13.5 : 17, INK);
  doc.text(pdfText(providerDisplayName(profile) || ctx.label), MARGIN, leftY);
  let leftBottom = leftY;
  leftY += 5.2;

  const contact: string[] = [];
  const docAndPhone = [profile.document ? `CPF/CNPJ: ${profile.document}` : '', profile.phone.trim()].filter(Boolean).join(' · ');
  if (docAndPhone) contact.push(docAndPhone);
  if (profile.email.trim()) contact.push(profile.email.trim());
  if (profile.address.trim()) contact.push(profile.address.trim());
  setFont(doc, 'helvetica', 'normal', 8.2, INK_SOFT);
  for (const line of contact) {
    const wrapped = doc.splitTextToSize(pdfText(line), 102) as string[];
    for (const part of wrapped.slice(0, 3)) {
      doc.text(part, MARGIN, leftY);
      leftBottom = leftY;
      leftY += 3.8;
    }
  }

  let rightY = 16.2;
  setFont(doc, 'helvetica', 'bold', 7.4, GREEN);
  doc.text(pdfText(opts.eyebrow).toUpperCase(), rightX, rightY, { align: 'right' });
  rightY += 9;
  const titleSize = opts.title.length <= 9 ? 21 : opts.title.length <= 15 ? 17 : 14;
  setFont(doc, 'times', 'bold', titleSize, INK);
  doc.text(pdfText(opts.title), rightX, rightY, { align: 'right' });
  let rightBottom = rightY + 1.5;
  rightY += 5.2;
  setFont(doc, 'helvetica', 'normal', 8.2, INK_SOFT);
  for (const line of opts.meta ?? []) {
    rightY += 3.8;
    doc.text(pdfText(line), rightX, rightY, { align: 'right' });
    rightBottom = rightY + 1.2;
  }

  const dividerY = Math.max(leftBottom, rightBottom) + 4;
  setDraw(doc, INK);
  doc.setLineWidth(0.45);
  doc.line(MARGIN, dividerY, w - MARGIN, dividerY);
  return dividerY + 8.5;
}

function drawTotalBox(doc: jsPDF, totals: { subtotal: number; discount: number; total: number }, y: number): number {
  const w = pageWidth(doc);
  const boxW = 78;
  const boxX = w - MARGIN - boxW;
  if (totals.discount > 0) {
    setFont(doc, 'helvetica', 'normal', 8.6, INK_SOFT);
    doc.text('Subtotal', boxX, y);
    doc.text(pdfText(formatBRL(totals.subtotal)), w - MARGIN, y, { align: 'right' });
    y += 5;
    doc.text('Desconto', boxX, y);
    doc.text(pdfText(`- ${formatBRL(totals.discount)}`), w - MARGIN, y, { align: 'right' });
    y += 3.5;
  }
  setFill(doc, LIME);
  doc.roundedRect(boxX, y, boxW, 14, 1.6, 1.6, 'F');
  setFont(doc, 'helvetica', 'bold', 7.6, INK);
  doc.text('TOTAL', boxX + 4, y + 8.6);
  setFont(doc, 'times', 'bold', 17, INK);
  doc.text(pdfText(formatBRL(totals.total)), boxX + boxW - 4, y + 9.4, { align: 'right' });
  return y + 14;
}

function autoTableFinalY(doc: jsPDF, fallback: number): number {
  return (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? fallback;
}

/* ------------------------------- Orçamento ------------------------------- */

export function buildOrcamentoPdf(data: OrcamentoData, profile: Profile, options: PdfOptions): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  const ctx: DocContext = { label: 'Orçamento', number: data.number.trim() || '001', profile, isPro: options.isPro };
  const w = pageWidth(doc);
  const contentW = w - MARGIN * 2;
  const totals = orcamentoTotals(data);
  const validityDate = addDaysISO(data.issueDate, data.validityDays || 0);

  doc.setProperties({
    title: `Orçamento nº ${ctx.number} — ${data.title}`,
    author: providerDisplayName(profile) || 'Freela Clara',
    subject: 'Orçamento / proposta comercial',
    creator: 'Freela Clara',
  });

  let y = drawFirstHeader(doc, ctx, {
    eyebrow: 'Orçamento',
    title: `Nº ${ctx.number}`,
    meta: [`Data: ${formatDateBR(data.issueDate)}`, `Validade: ${formatDateBR(validityDate)} (${data.validityDays} dias)`],
  });

  // Cliente
  y = drawLabel(doc, 'Preparado para', MARGIN, y);
  setFont(doc, 'helvetica', 'bold', 11.2, INK);
  y = drawWrapped(doc, ctx, data.clientName || 'Cliente', MARGIN, y, contentW, { size: 11.2, style: 'bold', lineHeight: 5 });
  const clientInfo = [
    data.clientDocument.trim() ? `CPF/CNPJ: ${data.clientDocument.trim()}` : '',
    data.clientEmail.trim(),
    data.clientPhone.trim(),
    data.clientAddress.trim(),
  ]
    .filter(Boolean)
    .join(' · ');
  if (clientInfo) {
    y = drawWrapped(doc, ctx, clientInfo, MARGIN, y, contentW, { size: 8.5, color: INK_SOFT, lineHeight: 4 });
  }
  y += 4.5;

  // Projeto
  y = drawLabel(doc, 'Projeto', MARGIN, y);
  y = drawWrapped(doc, ctx, data.title || 'Proposta', MARGIN, y, contentW, {
    size: 15.5,
    family: 'times',
    style: 'bold',
    lineHeight: 6.2,
  });
  if (data.description.trim()) {
    y = drawWrapped(doc, ctx, data.description, MARGIN, y + 0.6, contentW, { size: 9.4, color: INK_SOFT, lineHeight: 4.55 });
  }
  y += 4.5;

  // Tabela de itens
  const validItems = data.items.filter((item) => item.description.trim() !== '' && item.quantity > 0 && item.unitPrice >= 0);
  autoTable(doc, {
    startY: y,
    margin: { top: 27, left: MARGIN, right: MARGIN, bottom: MIN_BOTTOM },
    head: [['DESCRIÇÃO', 'QTD.', 'VALOR UNIT.', 'TOTAL']],
    body: validItems.map((item) => [
      pdfText(item.description.trim()),
      formatQuantity(item.quantity),
      pdfText(formatBRL(item.unitPrice)),
      pdfText(formatBRL(item.quantity * item.unitPrice)),
    ]),
    theme: 'plain',
    styles: {
      font: 'helvetica',
      fontSize: 9,
      textColor: INK,
      cellPadding: { top: 3.1, right: 3, bottom: 3.1, left: 3 },
      lineColor: LINE,
      lineWidth: 0.15,
      overflow: 'linebreak',
      valign: 'middle',
    },
    headStyles: {
      fillColor: INK,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 7.3,
      cellPadding: { top: 2.9, right: 3, bottom: 2.9, left: 3 },
      lineWidth: 0,
    },
    alternateRowStyles: { fillColor: PAPER },
    columnStyles: {
      0: { cellWidth: 'auto' },
      1: { halign: 'right', cellWidth: 17 },
      2: { halign: 'right', cellWidth: 28 },
      3: { halign: 'right', cellWidth: 30, fontStyle: 'bold' },
    },
    didDrawPage: (hookData: { pageNumber: number }) => {
      if (hookData.pageNumber > 1) drawContinuationHeader(doc, ctx);
    },
  });
  y = autoTableFinalY(doc, y) + 7;

  // Totais
  y = ensureSpace(doc, ctx, y, totals.discount > 0 ? 34 : 24);
  y = drawTotalBox(doc, totals, y) + 7;

  // Blocos de condições
  const sections: { label: string; text: string }[] = [
    { label: 'Condições de pagamento', text: data.paymentTerms },
    { label: 'Prazo de entrega', text: data.deadline },
    { label: 'Observações', text: data.notes },
  ];
  for (const section of sections) {
    if (!section.text.trim()) continue;
    y = ensureSpace(doc, ctx, y, 16);
    y = drawLabel(doc, section.label, MARGIN, y);
    y = drawWrapped(doc, ctx, section.text, MARGIN, y, contentW, { size: 9.4, color: INK, lineHeight: 4.65 });
    y += 3.2;
  }

  // Chave Pix
  if (data.includePix && profile.pixKey.trim()) {
    y = ensureSpace(doc, ctx, y, 21);
    setFill(doc, PAPER);
    setDraw(doc, LINE);
    doc.setLineWidth(0.25);
    doc.roundedRect(MARGIN, y - 1, contentW, 17.5, 1.8, 1.8, 'FD');
    drawLabel(doc, 'Pagamento via Pix', MARGIN + 4.5, y + 4.7);
    setFont(doc, 'helvetica', 'bold', 10.2, INK);
    const keyLines = doc.splitTextToSize(pdfText(profile.pixKey.trim()), contentW - 9) as string[];
    let keyY = y + 10;
    for (const line of keyLines.slice(0, 2)) {
      doc.text(line, MARGIN + 4.5, keyY);
      keyY += 4.6;
    }
    y += 22.5;
  }

  // Aceite
  y = ensureSpace(doc, ctx, y, 25);
  y = drawLabel(doc, 'Aceite do cliente', MARGIN, y);
  y = drawWrapped(
    doc,
    ctx,
    'Ao assinar, o cliente declara estar de acordo com o escopo, o valor e as condições desta proposta.',
    MARGIN,
    y,
    contentW,
    { size: 8.6, color: INK_SOFT, lineHeight: 4.2 },
  );
  y += 9.3;
  setDraw(doc, INK_SOFT);
  doc.setLineWidth(0.25);
  doc.line(MARGIN, y, MARGIN + 92, y);
  doc.line(w - MARGIN - 62, y, w - MARGIN, y);
  setFont(doc, 'helvetica', 'normal', 8, MUTED);
  doc.text('Assinatura do cliente', MARGIN, y + 4.2);
  doc.text('Data', w - MARGIN - 62, y + 4.2);

  drawFooters(doc, ctx);
  return doc;
}

/* --------------------------------- Recibo --------------------------------- */

export function buildReciboPdf(data: ReciboData, profile: Profile, options: PdfOptions): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  const ctx: DocContext = { label: 'Recibo', number: data.number.trim() || '001', profile, isPro: options.isPro };
  const w = pageWidth(doc);
  const contentW = w - MARGIN * 2;
  const amount = Math.max(0, Number.isFinite(data.amount) ? data.amount : 0);
  const words = amountInWordsBRL(amount);
  const providerName = providerDisplayName(profile) || 'Prestador';

  doc.setProperties({
    title: `Recibo nº ${ctx.number} — ${data.payerName}`,
    author: providerName,
    subject: 'Recibo de prestação de serviços',
    creator: 'Freela Clara',
  });

  let y = drawFirstHeader(doc, ctx, {
    eyebrow: 'Recibo',
    title: `Nº ${ctx.number}`,
    meta: [`Data: ${formatDateBR(data.issueDate)}`, `Valor: ${formatBRL(amount)}`],
  });
  y += 2;

  // Valor em destaque
  y = drawLabel(doc, 'Valor recebido', MARGIN, y);
  setFont(doc, 'times', 'bold', 27, INK);
  doc.text(pdfText(formatBRL(amount)), MARGIN, y + 8.8);
  // À direita: forma de pagamento e cidade
  setFont(doc, 'helvetica', 'bold', 7.2, GREEN);
  doc.text('FORMA DE PAGAMENTO', w - MARGIN, y + 0.4, { align: 'right' });
  setFont(doc, 'helvetica', 'normal', 9.4, INK);
  doc.text(pdfText(data.paymentMethod || 'Não informada'), w - MARGIN, y + 5.2, { align: 'right' });
  setFont(doc, 'helvetica', 'bold', 7.2, GREEN);
  doc.text('LOCAL', w - MARGIN, y + 10.6, { align: 'right' });
  setFont(doc, 'helvetica', 'normal', 9.4, INK);
  doc.text(pdfText(data.city || profile.city || ''), w - MARGIN, y + 15.4, { align: 'right' });
  y += 17.5;

  setFont(doc, 'helvetica', 'italic', 9.2, INK_SOFT);
  y = drawWrapped(doc, ctx, `Valor em palavras: ${words}.`, MARGIN, y, contentW, {
    size: 9.2,
    style: 'italic',
    color: INK_SOFT,
    lineHeight: 4.5,
  });
  y += 3.2;
  setDraw(doc, LINE);
  doc.setLineWidth(0.25);
  doc.line(MARGIN, y, w - MARGIN, y);
  y += 9;

  const payerDoc = data.payerDocument.trim() ? `, inscrito(a) no CPF/CNPJ nº ${data.payerDocument.trim()}` : '';
  const formal = `Recebi de ${data.payerName.trim() || 'pagador'}${payerDoc}, a importância de ${formatBRL(amount)} (${words}), referente a: ${data.referent.trim() || 'serviços prestados'}; pagamento realizado via ${data.paymentMethod || 'forma informada'}.`;
  setFont(doc, 'helvetica', 'normal', 10.6, INK);
  y = drawWrapped(doc, ctx, formal, MARGIN, y, contentW, { size: 10.6, lineHeight: 5.6, paragraphGap: 2.6 });
  y += 2.4;
  y = drawWrapped(doc, ctx, 'Para clareza, firmo o presente recibo.', MARGIN, y, contentW, {
    size: 10.2,
    lineHeight: 5.2,
  });

  if (data.notes.trim()) {
    y += 6;
    y = ensureSpace(doc, ctx, y, 18);
    y = drawLabel(doc, 'Observações', MARGIN, y);
    y = drawWrapped(doc, ctx, data.notes, MARGIN, y, contentW, { size: 9.2, color: INK_SOFT, lineHeight: 4.6 });
  }

  // Assinatura
  y = ensureSpace(doc, ctx, y, 50);
  y += 23;
  const sigW = 88;
  const sigX = (w - sigW) / 2;
  setDraw(doc, INK_SOFT);
  doc.setLineWidth(0.3);
  doc.line(sigX, y, sigX + sigW, y);
  setFont(doc, 'helvetica', 'bold', 9.8, INK);
  doc.text(pdfText(providerName), w / 2, y + 5.2, { align: 'center' });
  const providerDoc = [profile.document.trim() ? `CPF/CNPJ: ${profile.document.trim()}` : '', profile.email.trim()].filter(Boolean).join(' · ');
  if (providerDoc) {
    setFont(doc, 'helvetica', 'normal', 8.4, INK_SOFT);
    doc.text(pdfText(providerDoc), w / 2, y + 9.8, { align: 'center' });
  }
  setFont(doc, 'helvetica', 'normal', 8, MUTED);
  doc.text(pdfText(`${data.city || profile.city || ''}, ${formatDateBR(data.issueDate)}`), w / 2, y + 15.2, { align: 'center' });

  drawFooters(doc, ctx);
  return doc;
}

/* -------------------------------- Contrato -------------------------------- */

export function buildContractPdf(data: ContractData, profile: Profile, options: PdfOptions): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  const number = data.number.trim() || '001';
  const ctx: DocContext = { label: 'Contrato de prestação de serviços', number, profile, isPro: options.isPro };
  const w = pageWidth(doc);
  const contentW = w - MARGIN * 2;
  const providerName = providerDisplayName(profile) || 'Contratada';
  const providerLegal = contractPartyLabel(profile) || providerName;

  doc.setProperties({
    title: `Contrato de prestação de serviços nº ${number} — ${data.projectTitle}`,
    author: providerName,
    subject: 'Contrato de prestação de serviços',
    creator: 'Freela Clara',
  });

  let y = drawFirstHeader(doc, ctx, {
    eyebrow: 'Contrato de serviços',
    title: `Nº ${number}`,
    meta: [`Data: ${formatDateBR(data.issueDate)}`, `Valor: ${formatBRL(data.totalValue)}`],
  });
  y += 2;

  // Título
  setFont(doc, 'times', 'bold', 14.5, INK);
  doc.text('CONTRATO DE PRESTAÇÃO DE SERVIÇOS', w / 2, y, { align: 'center' });
  y += 8.5;

  // Preâmbulo
  y = drawWrapped(
    doc,
    ctx,
    'As partes abaixo qualificadas celebram o presente contrato de prestação de serviços, que se regerá pelas cláusulas e condições a seguir:',
    MARGIN,
    y,
    contentW,
    { size: 9.7, lineHeight: 4.8 },
  );
  y += 4.5;

  // Qualificação das partes
  y = drawLabel(doc, 'Contratada', MARGIN, y);
  const providerEmail = profile.email.trim() ? `, e-mail ${profile.email.trim()}` : '';
  y = drawWrapped(
    doc,
    ctx,
    `${providerLegal}, inscrito(a) no CPF/CNPJ nº ${profile.document.trim()}, com endereço em ${profile.address.trim()}${providerEmail}.`,
    MARGIN,
    y,
    contentW,
    { size: 9.6, lineHeight: 4.75 },
  );
  y += 4.2;
  y = drawLabel(doc, 'Contratante', MARGIN, y);
  const clientPhone = data.clientPhone.trim() ? `, telefone ${data.clientPhone.trim()}` : '';
  y = drawWrapped(
    doc,
    ctx,
    `${data.clientName.trim()}, inscrito(a) no CPF/CNPJ nº ${data.clientDocument.trim()}, com endereço em ${data.clientAddress.trim()}, e-mail ${data.clientEmail.trim()}${clientPhone}.`,
    MARGIN,
    y,
    contentW,
    { size: 9.6, lineHeight: 4.75 },
  );
  y += 7;

  // Quadro-resumo
  y = ensureSpace(doc, ctx, y, 62);
  const paymentSummary = data.paymentTerms.trim().replace(/\s+/g, ' ');
  autoTable(doc, {
    startY: y,
    margin: { top: 27, left: MARGIN, right: MARGIN, bottom: MIN_BOTTOM },
    head: [['Resumo do contrato', '']],
    body: [
      ['Objeto', pdfText(data.projectTitle.trim())],
      ['Valor total', pdfText(formatBRL(data.totalValue))],
      ['Início', formatDateBR(data.startDate)],
      ['Prazo de entrega', formatDateBR(data.deadline)],
      ['Pagamento', pdfText(paymentSummary)],
      ['Revisões incluídas', pdfText(data.revisions.trim() || 'Duas rodadas de ajustes sobre o escopo contratado')],
    ],
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.8,
      textColor: INK,
      cellPadding: { top: 2.5, right: 3, bottom: 2.5, left: 3 },
      lineColor: LINE,
      lineWidth: 0.2,
      overflow: 'linebreak',
      valign: 'top',
    },
    headStyles: {
      fillColor: INK,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 7.6,
      cellPadding: { top: 2.6, right: 3, bottom: 2.6, left: 3 },
      lineWidth: 0,
    },
    columnStyles: {
      0: { cellWidth: 40, fontStyle: 'bold', textColor: INK_SOFT, fillColor: PAPER },
      1: { cellWidth: 'auto' },
    },
    didDrawPage: (hookData: { pageNumber: number }) => {
      if (hookData.pageNumber > 1) drawContinuationHeader(doc, ctx);
    },
  });
  y = autoTableFinalY(doc, y) + 10;

  // Cláusulas
  const clauses = buildContractClauses(profile, data);
  clauses.forEach((clause, index) => {
    y = ensureSpace(doc, ctx, y, 24);
    setFont(doc, 'times', 'bold', 11.2, INK);
    const heading = `Cláusula ${index + 1}ª — ${clause.title}`;
    const headingLines = doc.splitTextToSize(pdfText(heading), contentW) as string[];
    for (const line of headingLines) {
      y = ensureSpace(doc, ctx, y, 6);
      doc.text(line, MARGIN, y);
      y += 5.4;
    }
    y += 0.8;
    for (const paragraph of clause.paragraphs) {
      y = drawWrapped(doc, ctx, paragraph, MARGIN, y + 0.8, contentW, {
        size: 9.6,
        lineHeight: 4.75,
        paragraphGap: 2.2,
      });
      y += 1.4;
    }
    if (clause.bullets?.length) {
      // O primeiro item é apenas o rótulo "Entregáveis incluídos:"; os demais são bullets.
      for (const bullet of clause.bullets) {
        if (bullet.trim().toLowerCase().startsWith('entregáveis incluídos')) {
          y = drawWrapped(doc, ctx, bullet, MARGIN, y + 1.2, contentW, {
            size: 9.4,
            style: 'bold',
            lineHeight: 4.6,
          });
          y += 1.6;
        } else {
          y = drawBulletList(doc, ctx, [bullet], MARGIN + 3, y, contentW - 6, { size: 9.3, lineHeight: 4.5 });
        }
      }
      y += 1;
    }
    y += 4.2;
  });

  // Fechamento e assinaturas
  y = ensureSpace(doc, ctx, y, 76);
  y += 1;
  y = drawWrapped(
    doc,
    ctx,
    'E por estarem de acordo, as partes assinam o presente contrato em 2 (duas) vias de igual teor, podendo utilizar assinatura física ou eletrônica.',
    MARGIN,
    y,
    contentW,
    { size: 9.7, lineHeight: 4.8 },
  );
  y += 6;
  y = drawWrapped(doc, ctx, `${data.city.trim()}, ${formatDateLongBR(data.issueDate)}.`, MARGIN, y, contentW, {
    size: 9.7,
    lineHeight: 4.8,
  });
  y += 24;

  // Assinaturas lado a lado
  const colGap = 14;
  const colW = (contentW - colGap) / 2;
  const leftX = MARGIN;
  const rightX = MARGIN + colW + colGap;
  setDraw(doc, INK_SOFT);
  doc.setLineWidth(0.3);
  doc.line(leftX, y, leftX + colW, y);
  doc.line(rightX, y, rightX + colW, y);
  setFont(doc, 'helvetica', 'bold', 9.6, INK);
  let leftY = y + 5.3;
  let rightY = y + 5.3;

  const drawSignatureName = (x: number, startY: number, name: string, docLine: string, role: string): number => {
    let cursor = startY;
    const nameLines = doc.splitTextToSize(pdfText(name), colW) as string[];
    setFont(doc, 'helvetica', 'bold', 9.6, INK);
    for (const line of nameLines.slice(0, 2)) {
      doc.text(line, x, cursor);
      cursor += 4.3;
    }
    setFont(doc, 'helvetica', 'normal', 8.3, INK_SOFT);
    const infoLines = doc.splitTextToSize(pdfText(docLine), colW) as string[];
    for (const line of infoLines.slice(0, 3)) {
      doc.text(line, x, cursor);
      cursor += 3.7;
    }
    setFont(doc, 'helvetica', 'bold', 7.2, GREEN);
    doc.text(pdfText(role).toUpperCase(), x, cursor + 1);
    return cursor + 5;
  };

  leftY = drawSignatureName(leftX, leftY, providerName, `CPF/CNPJ: ${profile.document.trim()}`, 'Contratada');
  rightY = drawSignatureName(rightX, rightY, data.clientName, `CPF/CNPJ: ${data.clientDocument.trim()}`, 'Contratante');

  drawFooters(doc, ctx);
  return doc;
}

/* --------------------------- Relatório de preço --------------------------- */

export function buildPricingReportPdf(
  input: PricingInput,
  result: PricingResult,
  profile: Profile,
  options: PdfOptions,
): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  const date = todayISO(options.generatedAt ?? new Date());
  const ctx: DocContext = { label: 'Relatório de precificação', profile, isPro: options.isPro };
  const w = pageWidth(doc);
  const contentW = w - MARGIN * 2;

  doc.setProperties({
    title: 'Relatório de precificação — Freela Clara',
    author: providerDisplayName(profile) || 'Freela Clara',
    subject: 'Relatório de precificação',
    creator: 'Freela Clara',
  });

  let y = drawFirstHeader(doc, ctx, {
    eyebrow: 'Relatório',
    title: 'Precificação',
    meta: [`Data: ${formatDateBR(date)}`],
  });
  y += 1;
  y = drawWrapped(
    doc,
    ctx,
    'Este relatório mostra quanto você precisa faturar por mês e qual é o preço da sua hora e do seu projeto para cobrir custos, impostos e reserva, garantindo o pró-labore que você deseja.',
    MARGIN,
    y,
    contentW,
    { size: 9.7, color: INK_SOFT, lineHeight: 4.8 },
  );
  y += 6;

  // Cartões de destaque
  const cardGap = 6;
  const cardW = (contentW - cardGap) / 2;
  const cardH = 25;
  const cards = [
    { label: 'Faturamento mensal necessário', value: formatBRL(result.monthlyRevenue), note: 'para cobrir tudo e pagar seu pró-labore', dark: false },
    { label: 'Sua hora de trabalho', value: formatBRL(result.hourlyRate), note: `${formatQuantity(result.billableHoursPerMonth)} h faturáveis por mês`, dark: true },
    { label: 'Diária de 8 horas', value: formatBRL(result.dailyRate), note: 'referência para contratos por dia', dark: false },
    {
      label: `Projeto de ${formatQuantity(input.projectHours)} h`,
      value: formatBRL(result.projectPrice),
      note: `inclui folga de ${formatQuantity(input.scopeBufferPercent)}% para escopo`,
      dark: false,
    },
  ];
  y = ensureSpace(doc, ctx, y, cardH * 2 + cardGap + 8);
  cards.forEach((card, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = MARGIN + col * (cardW + cardGap);
    const top = y + row * (cardH + cardGap);
    if (card.dark) {
      setFill(doc, INK);
      doc.roundedRect(x, top, cardW, cardH, 2, 2, 'F');
    } else {
      setFill(doc, PAPER);
      setDraw(doc, LINE);
      doc.setLineWidth(0.25);
      doc.roundedRect(x, top, cardW, cardH, 2, 2, 'FD');
    }
    setFont(doc, 'helvetica', 'bold', 7.2, card.dark ? LIME : GREEN);
    doc.text(pdfText(card.label).toUpperCase(), x + 4.5, top + 5.6);
    setFont(doc, 'times', 'bold', 18, card.dark ? LIME : INK);
    doc.text(pdfText(card.value), x + 4.5, top + 14.2);
    setFont(doc, 'helvetica', 'normal', 7.6, card.dark ? [226, 238, 232] : MUTED);
    doc.text(pdfText(card.note), x + 4.5, top + 20.4);
  });
  y += cardH * 2 + cardGap + 10;

  const pct = (value: number): string => (result.monthlyRevenue > 0 ? formatPercent((value / result.monthlyRevenue) * 100, 1) : '0%');
  const tableCommon = {
    margin: { top: 27, left: MARGIN, right: MARGIN, bottom: MIN_BOTTOM },
    theme: 'plain' as const,
    styles: {
      font: 'helvetica',
      fontSize: 8.9,
      textColor: INK,
      cellPadding: { top: 2.7, right: 3, bottom: 2.7, left: 3 },
      lineColor: LINE,
      lineWidth: 0.15,
      overflow: 'linebreak' as const,
      valign: 'middle' as const,
    },
    headStyles: {
      fillColor: INK,
      textColor: WHITE,
      fontStyle: 'bold' as const,
      fontSize: 7.3,
      cellPadding: { top: 2.8, right: 3, bottom: 2.8, left: 3 },
      lineWidth: 0,
    },
    alternateRowStyles: { fillColor: PAPER },
    didDrawPage: (hookData: { pageNumber: number }) => {
      if (hookData.pageNumber > 1) drawContinuationHeader(doc, ctx);
    },
  };

  // Premissas
  y = ensureSpace(doc, ctx, y, 72);
  y = drawLabel(doc, 'Premissas usadas no cálculo', MARGIN, y);
  autoTable(doc, {
    ...tableCommon,
    startY: y,
    head: [['Premissa', 'Valor']],
    body: [
      ['Pró-labore desejado por mês', pdfText(formatBRL(input.proLabore))],
      ['Custos fixos mensais', pdfText(formatBRL(input.fixedCosts))],
      ['Obrigações fixas mensais (ex.: DAS)', pdfText(formatBRL(input.fixedTaxes))],
      ['Impostos sobre o faturamento', `${formatQuantity(input.taxPercent)}%`],
      ['Custos variáveis por projeto', `${formatQuantity(input.variableCostPercent)}%`],
      ['Reserva de lucro/crescimento', `${formatQuantity(input.reservePercent)}%`],
      ['Horas faturáveis por semana', `${formatQuantity(input.billableHoursPerWeek)} h`],
      ['Semanas trabalhadas por ano', `${formatQuantity(input.workWeeksPerYear)} semanas`],
      ['Horas faturáveis por mês', `${formatQuantity(result.billableHoursPerMonth)} h`],
      ['Horas estimadas do projeto', `${formatQuantity(input.projectHours)} h`],
      ['Folga para escopo e imprevistos', `${formatQuantity(input.scopeBufferPercent)}%`],
      ['Preço mínimo do projeto (sem folga de escopo)', pdfText(formatBRL(result.projectBasePrice))],
      ['Preço sugerido do projeto', pdfText(formatBRL(result.projectPrice))],
    ],
    columnStyles: {
      0: { cellWidth: 'auto' },
      1: { halign: 'right', cellWidth: 48, fontStyle: 'bold' },
    },
  });
  y = autoTableFinalY(doc, y) + 10;

  // Composição do faturamento
  y = ensureSpace(doc, ctx, y, 76);
  y = drawLabel(doc, 'Para onde vai o seu faturamento', MARGIN, y);
  autoTable(doc, {
    ...tableCommon,
    startY: y,
    head: [['Componente', '% do faturamento', 'Valor mensal']],
    body: [
      ['Pró-labore (sua renda)', pct(result.breakdown.proLabore), pdfText(formatBRL(result.breakdown.proLabore))],
      ['Custos fixos do negócio', pct(result.breakdown.fixedCosts), pdfText(formatBRL(result.breakdown.fixedCosts))],
      ['Obrigações fixas (ex.: DAS)', pct(result.breakdown.fixedTaxes), pdfText(formatBRL(result.breakdown.fixedTaxes))],
      ['Impostos sobre o faturamento', pct(result.breakdown.revenueTaxes), pdfText(formatBRL(result.breakdown.revenueTaxes))],
      ['Custos variáveis por projeto', pct(result.breakdown.variableCosts), pdfText(formatBRL(result.breakdown.variableCosts))],
      ['Reserva de lucro/crescimento', pct(result.breakdown.reserve), pdfText(formatBRL(result.breakdown.reserve))],
      ['Total = faturamento mensal necessário', '100,0%', pdfText(formatBRL(result.breakdown.total))],
    ],
    columnStyles: {
      0: { cellWidth: 'auto' },
      1: { halign: 'right', cellWidth: 36 },
      2: { halign: 'right', cellWidth: 36, fontStyle: 'bold' },
    },
    didParseCell: (hookData: { row: { index: number }; cell: { styles: { fontStyle: string } } }) => {
      if (hookData.row.index === 6) hookData.cell.styles.fontStyle = 'bold';
    },
  });
  y = autoTableFinalY(doc, y) + 11;

  // Como usar
  y = ensureSpace(doc, ctx, y, 52);
  y = drawLabel(doc, 'Como usar esses números', MARGIN, y);
  y = drawBulletList(
    doc,
    ctx,
    [
      'Use o preço sugerido como ponto de partida da negociação, não como teto. O preço mínimo cobre sua estrutura e seu pró-labore, mas não a folga para escopo extra.',
      'O faturamento mensal necessário é uma meta: se você faturar menos, a conta não fecha; se faturar mais, a reserva e o seu pró-labore podem crescer.',
      'Revise os números a cada 6 meses ou sempre que mudarem seus custos, impostos, horas faturáveis ou a renda que você deseja.',
      'O cálculo não inclui tributos sobre o lucro, contribuições específicas do seu regime, 13º ou férias. Consulte um contador para ajustar os percentuais à sua realidade.',
    ],
    MARGIN,
    y,
    contentW,
    { size: 9.2, lineHeight: 4.5 },
  );
  y += 5;

  y = ensureSpace(doc, ctx, y, 24);
  setFill(doc, PAPER);
  setDraw(doc, LINE);
  doc.setLineWidth(0.25);
  const disclaimer =
    'Este relatório é uma ferramenta de apoio à decisão e usa apenas os valores informados por você. Não constitui consultoria contábil, tributária ou jurídica. Confirme percentuais e obrigações com um profissional habilitado.';
  setFont(doc, 'helvetica', 'normal', 8, MUTED);
  const disclaimerLines = doc.splitTextToSize(pdfText(disclaimer), contentW - 9) as string[];
  const boxH = disclaimerLines.length * 3.7 + 5.5;
  doc.roundedRect(MARGIN, y - 2, contentW, boxH, 1.8, 1.8, 'FD');
  let dy = y + 2.2;
  for (const line of disclaimerLines) {
    doc.text(line, MARGIN + 4.5, dy);
    dy += 3.7;
  }

  drawFooters(doc, ctx, false);
  return doc;
}

