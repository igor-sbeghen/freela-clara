import { formatBRL, formatDateBR, formatDateLongBR, parseLocaleNumber, todayISO } from '../lib/money';
import { buildContractClauses, contractPartyLabel } from '../lib/contract-clauses';
import {
  documentFilename,
  parseDeliverables,
  providerDisplayName,
  rememberDocNumber,
  suggestDocNumber,
  validateContract,
  type ContractData,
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

const form = document.getElementById('contrato-form') as HTMLFormElement | null;

if (form) {
  const downloadButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-download]'));
  const valueInput = form.querySelector<HTMLInputElement>('[name="totalValue"]');

  const setText = (selector: string, value: string, root: ParentNode = document): void => {
    root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      element.textContent = value;
    });
  };

  function readData(): ContractData {
    const rawValue = (valueInput?.value ?? '').trim();
    const parsedValue = rawValue === '' ? 0 : parseLocaleNumber(rawValue);
    return {
      number: getText(form!, 'number') || '001',
      issueDate: getRaw(form!, 'issueDate'),
      clientName: getText(form!, 'clientName'),
      clientDocument: getText(form!, 'clientDocument'),
      clientAddress: getText(form!, 'clientAddress'),
      clientEmail: getText(form!, 'clientEmail'),
      clientPhone: getText(form!, 'clientPhone'),
      projectTitle: getText(form!, 'projectTitle'),
      projectDescription: getText(form!, 'projectDescription'),
      deliverables: getRaw(form!, 'deliverables'),
      startDate: getRaw(form!, 'startDate'),
      deadline: getRaw(form!, 'deadline'),
      totalValue: Number.isFinite(parsedValue) ? parsedValue : 0,
      paymentTerms: getText(form!, 'paymentTerms'),
      revisions: getText(form!, 'revisions'),
      city: getText(form!, 'city'),
      forumCity: getText(form!, 'forumCity'),
    };
  }

  function contactLine(profile: Profile): string {
    return [profile.email.trim(), profile.phone.trim(), profile.address.trim()].filter(Boolean).join(' · ');
  }

  function partyParagraphs(profile: Profile, data: ContractData): string {
    const providerName = contractPartyLabel(profile) || 'Contratada';
    const providerEmail = profile.email.trim() ? `, e-mail ${profile.email.trim()}` : '';
    const clientPhone = data.clientPhone.trim() ? `, telefone ${data.clientPhone.trim()}` : '';
    const provider = `${providerName}, inscrito(a) no CPF/CNPJ nº ${profile.document.trim() || '—'}, com endereço em ${
      profile.address.trim() || '—'
    }${providerEmail}.`;
    const client = `${data.clientName.trim() || 'Contratante'}, inscrito(a) no CPF/CNPJ nº ${data.clientDocument.trim() || '—'}, com endereço em ${
      data.clientAddress.trim() || '—'
    }, e-mail ${data.clientEmail.trim() || '—'}${clientPhone}.`;
    return `<div class="paper-label">Contratada</div><p>${escapeHtml(provider)}</p><div class="paper-label" style="margin-top:7px">Contratante</div><p>${escapeHtml(client)}</p>`;
  }

  function render(): void {
    const data = readData();
    const profile = profileEditor.getProfile();
    const providerName = providerDisplayName(profile) || 'Seu nome ou marca';
    const docLine = profile.document.trim() ? `CPF/CNPJ: ${profile.document.trim()}` : '';

    setText('[data-preview="providerName"]', providerName);
    setText('[data-preview="providerContact"]', [docLine, contactLine(profile)].filter(Boolean).join(' · ') || 'Seus dados de contato aparecem aqui');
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
    setText('[data-preview="footNumber"]', data.number || '001');
    setText('[data-preview="issueDate"]', data.issueDate ? `Data: ${formatDateBR(data.issueDate)}` : 'Data: —');
    const summaryValue = formatBRL(Number.isFinite(data.totalValue) ? data.totalValue : 0);
    setText('[data-preview="metaValue"]', `Valor: ${summaryValue}`);

    const partiesEl = document.querySelector<HTMLElement>('[data-preview="parties"]');
    if (partiesEl) partiesEl.innerHTML = partyParagraphs(profile, data);

    const summaryBody = document.querySelector<HTMLElement>('[data-preview="summaryBody"]');
    if (summaryBody) {
      const rows: [string, string][] = [
        ['Objeto', data.projectTitle.trim() || 'Título do projeto'],
        ['Valor total', summaryValue],
        ['Início', data.startDate ? formatDateBR(data.startDate) : '—'],
        ['Prazo de entrega', data.deadline ? formatDateBR(data.deadline) : '—'],
        ['Pagamento', data.paymentTerms.trim() || 'Condições de pagamento'],
        ['Revisões incluídas', data.revisions.trim() || 'Duas rodadas de ajustes sobre o escopo contratado'],
      ];
      summaryBody.innerHTML = rows.map(([label, value]) => `<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(value)}</td></tr>`).join('');
    }

    const clausesEl = document.querySelector<HTMLElement>('[data-preview="clauses"]');
    if (clausesEl) {
      const clauses = buildContractClauses(profile, data);
      clausesEl.innerHTML = clauses
        .map((clause, index) => {
          const paragraphs = clause.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('');
          let bullets = '';
          const deliverables = parseDeliverables(data.deliverables);
          if (deliverables.length > 0) {
            // Mantém a ordem original: rótulo, lista de entregáveis e ressalva final.
            bullets = `<p><strong>Entregáveis incluídos:</strong></p><ul>${deliverables
              .map((item) => `<li>${escapeHtml(item)}</li>`)
              .join('')}</ul><p>${escapeHtml('Serviços não descritos neste contrato ou em proposta aceita não estão incluídos, salvo ajuste escrito entre as partes.')}</p>`;
          } else if (clause.bullets?.length) {
            bullets = `<ul>${clause.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>`;
          }
          return `<div class="paper-clause"><h4>Cláusula ${index + 1}ª — ${escapeHtml(clause.title)}</h4>${paragraphs}${bullets}</div>`;
        })
        .join('');
    }

    setText('[data-preview="closingDate"]', `${data.city.trim() || 'Cidade'}, ${data.issueDate ? formatDateLongBR(data.issueDate) : '—'}.`);
    setText('[data-preview="signProviderName"]', providerName);
    setText('[data-preview="signProviderDoc"]', `CPF/CNPJ: ${profile.document.trim() || '—'}`);
    setText('[data-preview="signClientName"]', data.clientName.trim() || 'Contratante');
    setText('[data-preview="signClientDoc"]', `CPF/CNPJ: ${data.clientDocument.trim() || '—'}`);
  }

  async function generatePdf(data: ContractData, profile: Profile): Promise<void> {
    const { buildContractPdf } = await import('../lib/pdf');
    const doc = buildContractPdf(data, profile, { isPro: true });
    doc.save(documentFilename('contrato', data.number, data.clientName));
    rememberDocNumber('contrato', data.number);
    window.FreelaClara?.toast('Contrato em PDF gerado sem marca.');
  }

  function collectAndValidate(): { data: ContractData; profile: Profile; valid: boolean } {
    const data = readData();
    const profile = profileEditor.getProfile();
    const errors = validateContract(data, profile);
    const firstInvalid = applyFieldErrors(form!, errors, { summaryPrefix: 'Quase lá: revise os campos destacados' });
    if (firstInvalid) {
      focusInvalid(firstInvalid);
      window.FreelaClara?.toast('Faltam alguns dados para gerar o contrato.');
      return { data, profile, valid: false };
    }
    return { data, profile, valid: true };
  }

  let generating = false;
  async function runGeneration(data: ContractData, profile: Profile): Promise<void> {
    if (generating) return;
    generating = true;
    downloadButtons.forEach((button) => button.setAttribute('aria-disabled', 'true'));
    try {
      await generatePdf(data, profile);
    } catch {
      showFormAlert(form!, 'Não foi possível gerar o PDF agora. Confira se o navegador permite downloads e tente novamente.');
      window.FreelaClara?.toast('Não foi possível gerar o PDF agora. Tente novamente.');
    } finally {
      generating = false;
      downloadButtons.forEach((button) => button.removeAttribute('aria-disabled'));
    }
  }

  function handleDownload(): void {
    const { data, profile, valid } = collectAndValidate();
    if (!valid) return;
    if (window.FreelaClara && !window.FreelaClara.isPro() && !isPro()) {
      window.FreelaClara.openCheckout({
        reason: 'O contrato de prestação de serviços completo faz parte do Pro. Desbloqueie uma vez, baixe quantos contratos quiser e ainda gere orçamentos e recibos sem marca.',
        onPaid: () => {
          const fresh = collectAndValidate();
          if (fresh.valid) return runGeneration(fresh.data, fresh.profile);
          return undefined;
        },
      });
      return;
    }
    void runGeneration(data, profile);
  }

  const profileEditor = initProfileEditor(render);

  const numberInput = form.querySelector<HTMLInputElement>('[name="number"]');
  const dateInput = form.querySelector<HTMLInputElement>('[name="issueDate"]');
  const startInput = form.querySelector<HTMLInputElement>('[name="startDate"]');
  const cityInput = form.querySelector<HTMLInputElement>('[name="city"]');
  const forumInput = form.querySelector<HTMLInputElement>('[name="forumCity"]');
  if (numberInput && numberInput.value.trim() === '') numberInput.value = suggestDocNumber('contrato');
  if (dateInput && dateInput.value === '') dateInput.value = todayISO();
  if (startInput && startInput.value === '') startInput.value = todayISO();
  const profileCity = profileEditor.getProfile().city.trim();
  if (cityInput && cityInput.value.trim() === '') cityInput.value = profileCity;
  if (forumInput && forumInput.value.trim() === '') forumInput.value = profileCity;

  attachErrorClearing(form);
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    handleDownload();
  });

  valueInput?.addEventListener('blur', () => {
    const value = parseLocaleNumber(valueInput.value);
    if (valueInput.value.trim() !== '' && Number.isFinite(value) && value >= 0) {
      valueInput.value = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
    }
    render();
  });

  window.addEventListener('pro:changed', render);
  downloadButtons.forEach((button) => button.addEventListener('click', handleDownload));
  window.addEventListener('pageshow', render);
  clearAllFieldErrors(form);
  render();
}
