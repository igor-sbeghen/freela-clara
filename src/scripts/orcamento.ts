import {
  addDaysISO,
  formatBRL,
  formatDateBR,
  formatQuantity,
  parseLocaleNumber,
  roundMoney,
  todayISO,
} from '../lib/money';
import {
  documentFilename,
  orcamentoTotals,
  providerDisplayName,
  rememberDocNumber,
  suggestDocNumber,
  validateOrcamento,
  type LineItem,
  type OrcamentoData,
  type Profile,
} from '../lib/documents';
import { isPro } from '../lib/license';
import {
  applyFieldErrors,
  attachErrorClearing,
  clearAllFieldErrors,
  escapeHtml,
  focusInvalid,
  getRaw,
  getText,
  showFormAlert,
} from './editor-utils';
import { initProfileEditor } from './profile-editor';

const form = document.getElementById('orcamento-form') as HTMLFormElement | null;

if (form) {
  const itemsBox = form.querySelector<HTMLElement>('[data-items]');
  const template = document.getElementById('item-row-template') as HTMLTemplateElement | null;
  const addButton = form.querySelector<HTMLButtonElement>('[data-add-item]');
  const itemsSummary = form.querySelector<HTMLElement>('[data-items-summary]');
  const discountInput = form.querySelector<HTMLInputElement>('[name="discount"]');
  const downloadButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-download]'));

  const setText = (selector: string, value: string, root: ParentNode = document): void => {
    root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      element.textContent = value;
    });
  };
  const setHidden = (selector: string, hidden: boolean): void => {
    document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      element.hidden = hidden;
    });
  };

  function rows(): HTMLElement[] {
    return Array.from(itemsBox?.querySelectorAll<HTMLElement>('[data-item-row]') ?? []);
  }

  function updateRowLabels(): void {
    const all = rows();
    all.forEach((row, index) => {
      const description = row.querySelector<HTMLInputElement>('[data-item-field="description"]');
      const quantity = row.querySelector<HTMLInputElement>('[data-item-field="quantity"]');
      const unit = row.querySelector<HTMLInputElement>('[data-item-field="unitPrice"]');
      const remove = row.querySelector<HTMLButtonElement>('[data-remove-item]');
      const n = index + 1;
      description?.setAttribute('aria-label', `Descrição do item ${n}`);
      quantity?.setAttribute('aria-label', `Quantidade do item ${n}`);
      unit?.setAttribute('aria-label', `Valor unitário do item ${n}`);
      remove?.setAttribute('aria-label', `Remover item ${n}`);
    });
  }

  function createRow(item: Partial<LineItem> = {}): HTMLElement | null {
    if (!template) return null;
    const fragment = template.content.cloneNode(true) as DocumentFragment;
    const row = fragment.querySelector<HTMLElement>('[data-item-row]');
    if (!row) return null;
    const description = row.querySelector<HTMLInputElement>('[data-item-field="description"]');
    const quantity = row.querySelector<HTMLInputElement>('[data-item-field="quantity"]');
    const unit = row.querySelector<HTMLInputElement>('[data-item-field="unitPrice"]');
    if (description) description.value = item.description ?? '';
    if (quantity) quantity.value = item.quantity != null ? formatQuantity(item.quantity) : '1';
    if (unit) unit.value = item.unitPrice != null ? formatQuantity(item.unitPrice) : '0,00';
    return row;
  }

  function addRow(item: Partial<LineItem> = {}, focus = false): void {
    if (!itemsBox) return;
    if (rows().length >= 50) {
      window.FreelaClara?.toast('Limite de 50 itens por orçamento.');
      return;
    }
    const row = createRow(item);
    if (!row) return;
    itemsBox.appendChild(row);
    updateRowLabels();
    bindRemove(row);
    if (focus) {
      const input = row.querySelector<HTMLInputElement>('[data-item-field="description"]');
      input?.focus();
      row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    render();
  }

  function bindRemove(row: HTMLElement): void {
    const remove = row.querySelector<HTMLButtonElement>('[data-remove-item]');
    remove?.addEventListener('click', () => {
      if (rows().length <= 1) {
        row.querySelectorAll<HTMLInputElement>('[data-item-field]').forEach((input) => {
          input.value = input.dataset.itemField === 'quantity' ? '1' : '0,00';
          if (input.dataset.itemField === 'description') input.value = '';
        });
      } else {
        row.remove();
      }
      updateRowLabels();
      render();
    });
  }

  function readData(): OrcamentoData {
    const items: LineItem[] = rows().map((row, index) => {
      const description = row.querySelector<HTMLInputElement>('[data-item-field="description"]')?.value.trim() ?? '';
      const quantityRaw = row.querySelector<HTMLInputElement>('[data-item-field="quantity"]')?.value ?? '';
      const unitRaw = row.querySelector<HTMLInputElement>('[data-item-field="unitPrice"]')?.value ?? '';
      const quantity = parseLocaleNumber(quantityRaw);
      const unitPrice = parseLocaleNumber(unitRaw);
      return {
        id: `item-${index + 1}`,
        description,
        quantity: Number.isFinite(quantity) ? quantity : 0,
        unitPrice: Number.isFinite(unitPrice) ? unitPrice : 0,
      };
    });
    const discountRaw = (discountInput?.value ?? '').trim();
    const discount = discountRaw === '' ? 0 : parseLocaleNumber(discountRaw);
    const validityRaw = getText(form!, 'validityDays').replace(/[^\d.,-]/g, '');
    const validityDays = parseLocaleNumber(validityRaw);
    return {
      number: getText(form!, 'number') || '001',
      issueDate: getRaw(form!, 'issueDate'),
      validityDays: Number.isFinite(validityDays) ? validityDays : 0,
      clientName: getText(form!, 'clientName'),
      clientDocument: getText(form!, 'clientDocument'),
      clientEmail: getText(form!, 'clientEmail'),
      clientPhone: getText(form!, 'clientPhone'),
      clientAddress: getText(form!, 'clientAddress'),
      title: getText(form!, 'title'),
      description: getText(form!, 'description'),
      items,
      discount: Number.isFinite(discount) ? discount : NaN,
      paymentTerms: getText(form!, 'paymentTerms'),
      deadline: getText(form!, 'deadline'),
      notes: getText(form!, 'notes'),
      includePix: Boolean(form!.querySelector<HTMLInputElement>('[name="includePix"]')?.checked),
    };
  }

  function contactLine(profile: Profile): string {
    return [profile.email.trim(), profile.phone.trim(), profile.address.trim()].filter(Boolean).join(' · ');
  }

  function renderPaper(data: OrcamentoData, profile: Profile, totals: ReturnType<typeof orcamentoTotals>): void {
    const providerName = providerDisplayName(profile) || 'Seu nome ou marca';
    const contact = contactLine(profile);
    const docLine = profile.document.trim() ? `CPF/CNPJ: ${profile.document.trim()}` : '';
    setText('[data-preview="providerName"]', providerName);
    setText('[data-preview="providerContact"]', [docLine, contact].filter(Boolean).join(' · ') || 'Seus dados de contato aparecem aqui');
    const logo = document.querySelector<HTMLImageElement>('[data-preview-logo]');
    if (logo) {
      if (profile.logoDataUrl) {
        logo.src = profile.logoDataUrl;
        logo.hidden = false;
      } else {
        logo.hidden = true;
        logo.removeAttribute('src');
      }
    }

    setText('[data-preview="number"]', data.number || '001');
    setText('[data-preview="issueDate"]', data.issueDate ? `Data: ${formatDateBR(data.issueDate)}` : 'Data: —');
    const validity = data.validityDays >= 1 && data.issueDate ? addDaysISO(data.issueDate, data.validityDays) : '';
    setText(
      '[data-preview="validity"]',
      validity ? `Validade: ${formatDateBR(validity)} (${formatQuantity(data.validityDays)} dias)` : 'Validade: —',
    );

    setText('[data-preview="clientName"]', data.clientName || 'Nome do cliente');
    const clientInfo = [
      data.clientDocument.trim() ? `CPF/CNPJ: ${data.clientDocument.trim()}` : '',
      data.clientEmail.trim(),
      data.clientPhone.trim(),
      data.clientAddress.trim(),
    ]
      .filter(Boolean)
      .join(' · ');
    setText('[data-preview="clientInfo"]', clientInfo || 'CPF/CNPJ, e-mail, telefone e endereço (opcionais)');
    setText('[data-preview="title"]', data.title || 'Título da proposta');
    setText('[data-preview="description"]', data.description || 'Descreva o escopo, o que está incluído e o que não está.');

    const validItems = data.items.filter((item) => item.description.trim() !== '' && item.quantity > 0 && item.unitPrice >= 0);
    const tbody = document.querySelector<HTMLElement>('[data-preview="items"]');
    if (tbody) {
      if (validItems.length === 0) {
        tbody.innerHTML =
          '<tr><td colspan="4" style="color:#64756c;text-align:center;padding:14px 7px">Adicione itens ao orçamento para vê-los aqui.</td></tr>';
      } else {
        tbody.innerHTML = validItems
          .map(
            (item) =>
              `<tr><td>${escapeHtml(item.description)}</td><td>${escapeHtml(formatQuantity(item.quantity))}</td><td>${escapeHtml(
                formatBRL(item.unitPrice),
              )}</td><td>${escapeHtml(formatBRL(roundMoney(item.quantity * item.unitPrice)))}</td></tr>`,
          )
          .join('');
      }
    }
    setHidden('[data-preview-row="subtotal"]', totals.discount <= 0);
    setText('[data-preview="subtotal"]', formatBRL(totals.subtotal));
    setText('[data-preview="discount"]', `- ${formatBRL(totals.discount)}`);
    setText('[data-preview="total"]', formatBRL(totals.total));

    const sections: Array<'paymentTerms' | 'deadline' | 'notes'> = ['paymentTerms', 'deadline', 'notes'];
    for (const key of sections) {
      const hasContent = data[key].trim() !== '';
      setHidden(`[data-preview-section="${key}"]`, !hasContent);
      setText(`[data-preview="${key}"]`, data[key]);
    }

    const showPix = data.includePix && profile.pixKey.trim() !== '';
    setHidden('[data-preview-section="pix"]', !showPix);
    setText('[data-preview="pixKey"]', profile.pixKey.trim());
  }

  function render(): void {
    const data = readData();
    const profile = profileEditor.getProfile();
    const totals = orcamentoTotals(data);

    rows().forEach((row) => {
      const quantity = parseLocaleNumber(row.querySelector<HTMLInputElement>('[data-item-field="quantity"]')?.value ?? '');
      const unit = parseLocaleNumber(row.querySelector<HTMLInputElement>('[data-item-field="unitPrice"]')?.value ?? '');
      const subtotal = roundMoney((Number.isFinite(quantity) ? quantity : 0) * (Number.isFinite(unit) ? unit : 0));
      const subtotalEl = row.querySelector<HTMLElement>('[data-item-subtotal]');
      if (subtotalEl) subtotalEl.textContent = formatBRL(subtotal);
    });

    if (itemsSummary) {
      const count = totals.validItemCount;
      itemsSummary.innerHTML = `${count} ${count === 1 ? 'item' : 'itens'} · Subtotal <strong>${escapeHtml(
        formatBRL(totals.subtotal),
      )}</strong> · Total <strong>${escapeHtml(formatBRL(totals.total))}</strong>`;
    }
    renderPaper(data, profile, totals);
  }

  async function generatePdf(data: OrcamentoData, profile: Profile, free: boolean): Promise<void> {
    const { buildOrcamentoPdf } = await import('../lib/pdf');
    const doc = buildOrcamentoPdf(data, profile, { isPro: !free });
    doc.save(documentFilename('orcamento', data.number, data.clientName));
    rememberDocNumber('orcamento', data.number);
    window.FreelaClara?.toast(
      free
        ? 'Orçamento em PDF gerado. No Pro, o rodapé com a marca Freela Clara sai.'
        : 'Orçamento em PDF gerado sem marca.',
    );
  }

  let generating = false;
  async function handleDownload(): Promise<void> {
    if (generating) return;
    const data = readData();
    const profile = profileEditor.getProfile();
    const errors = validateOrcamento(data, profile);
    if (Number.isNaN(data.discount)) errors.discount = 'Informe um desconto válido ou deixe em branco.';
    if (Number.isNaN(parseLocaleNumber(getRaw(form!, 'validityDays')))) {
      errors.validityDays = 'Informe a validade em dias (ex.: 10).';
    }
    const firstInvalid = applyFieldErrors(form!, errors, { summaryPrefix: 'Quase lá: revise os campos destacados' });
    if (firstInvalid) {
      focusInvalid(firstInvalid);
      window.FreelaClara?.toast('Faltam alguns dados para gerar o orçamento.');
      return;
    }

    const free = !isPro();
    generating = true;
    downloadButtons.forEach((button) => button.setAttribute('aria-disabled', 'true'));
    try {
      await generatePdf(data, profile, free);
    } catch {
      showFormAlert(form!, 'Não foi possível gerar o PDF agora. Confira se o navegador permite downloads e tente novamente.');
      window.FreelaClara?.toast('Não foi possível gerar o PDF agora. Tente novamente.');
    } finally {
      generating = false;
      downloadButtons.forEach((button) => button.removeAttribute('aria-disabled'));
    }
  }

  const profileEditor = initProfileEditor(render);

  if (getInputValue('number') === '') setInputValue('number', suggestDocNumber('orcamento'));
  if (getInputValue('issueDate') === '') setInputValue('issueDate', todayISO());

  function getInputValue(name: string): string {
    return form!.querySelector<HTMLInputElement>(`[name="${name}"]`)?.value ?? '';
  }
  function setInputValue(name: string, value: string): void {
    const input = form!.querySelector<HTMLInputElement>(`[name="${name}"]`);
    if (input) input.value = value;
  }

  // Linha inicial de item.
  if (rows().length === 0) {
    const initial = createRow({ quantity: 1, unitPrice: 0 });
    if (initial) {
      itemsBox?.appendChild(initial);
      bindRemove(initial);
    }
  }
  updateRowLabels();

  addButton?.addEventListener('click', () => addRow({ quantity: 1, unitPrice: 0 }, true));

  // Recalcula a prévia e limpa erros conforme a pessoa edita.
  attachErrorClearing(form);
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void handleDownload();
  });

  discountInput?.addEventListener('blur', () => {
    const value = parseLocaleNumber(discountInput.value);
    if (discountInput.value.trim() !== '' && Number.isFinite(value) && value >= 0) discountInput.value = formatQuantity(value);
    render();
  });

  window.addEventListener('pro:changed', render);
  downloadButtons.forEach((button) => button.addEventListener('click', () => void handleDownload()));

  // Se o navegador restaurar valores de formulário ao voltar para a página, a prévia continua correta.
  window.addEventListener('pageshow', render);
  clearAllFieldErrors(form);
  render();
}
