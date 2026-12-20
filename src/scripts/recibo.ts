import { amountInWordsBRL, formatBRL, formatDateBR, parseLocaleNumber, todayISO } from '../lib/money';
import {
  documentFilename,
  providerDisplayName,
  rememberDocNumber,
  suggestDocNumber,
  validateRecibo,
  type Profile,
  type ReciboData,
} from '../lib/documents';
import { isPro } from '../lib/license';
import {
  applyFieldErrors,
  attachErrorClearing,
  clearAllFieldErrors,
  focusInvalid,
  getRaw,
  getText,
  showFormAlert,
} from './editor-utils';
import { initProfileEditor } from './profile-editor';

const form = document.getElementById('recibo-form') as HTMLFormElement | null;

if (form) {
  const downloadButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-download]'));
  const amountInput = form.querySelector<HTMLInputElement>('[name="amount"]');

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

  function readData(): ReciboData {
    const amountRaw = (amountInput?.value ?? '').trim();
    const amount = amountRaw === '' ? 0 : parseLocaleNumber(amountRaw);
    return {
      number: getText(form!, 'number') || '001',
      issueDate: getRaw(form!, 'issueDate'),
      payerName: getText(form!, 'payerName'),
      payerDocument: getText(form!, 'payerDocument'),
      payerEmail: getText(form!, 'payerEmail'),
      amount: Number.isFinite(amount) ? amount : 0,
      referent: getText(form!, 'referent'),
      paymentMethod: getText(form!, 'paymentMethod') || 'Pix',
      city: getText(form!, 'city'),
      notes: getText(form!, 'notes'),
    };
  }

  function contactLine(profile: Profile): string {
    return [profile.email.trim(), profile.phone.trim(), profile.address.trim()].filter(Boolean).join(' · ');
  }

  function formalText(data: ReciboData, amount: number, words: string): string {
    const payerDoc = data.payerDocument.trim() ? `, inscrito(a) no CPF/CNPJ nº ${data.payerDocument.trim()}` : '';
    return `Recebi de ${data.payerName.trim() || 'pagador'}${payerDoc}, a importância de ${formatBRL(amount)} (${words}), referente a: ${
      data.referent.trim() || 'serviços prestados'
    }; pagamento realizado via ${data.paymentMethod || 'forma informada'}.`;
  }

  function render(): void {
    const data = readData();
    const profile = profileEditor.getProfile();
    const providerName = providerDisplayName(profile) || 'Seu nome ou marca';
    const docLine = profile.document.trim() ? `CPF/CNPJ: ${profile.document.trim()}` : '';
    const amount = Number.isFinite(data.amount) && data.amount > 0 ? data.amount : 0;
    const words = amountInWordsBRL(amount);
    const city = data.city || profile.city || 'Cidade';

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
    setText('[data-preview="issueDate"]', data.issueDate ? `Data: ${formatDateBR(data.issueDate)}` : 'Data: —');
    setText('[data-preview="amount"]', formatBRL(amount));
    setText('[data-preview="words"]', `Valor em palavras: ${words}.`);
    setText('[data-preview="paymentMethod"]', data.paymentMethod || 'Não informada');
    setText('[data-preview="city"]', city);
    setText('[data-preview="formal"]', formalText(data, amount, words));
    setText('[data-preview="signatureName"]', providerName);
    setText(
      '[data-preview="signatureInfo"]',
      [profile.document.trim() ? `CPF/CNPJ: ${profile.document.trim()}` : '', profile.email.trim()].filter(Boolean).join(' · ') || 'CPF/CNPJ e e-mail',
    );
    setText('[data-preview="signatureDate"]', `${city}, ${data.issueDate ? formatDateBR(data.issueDate) : '—'}`);
    setHidden('[data-preview-section="notes"]', data.notes.trim() === '');
    setText('[data-preview="notes"]', data.notes);
  }

  async function generatePdf(data: ReciboData, profile: Profile, free: boolean): Promise<void> {
    const { buildReciboPdf } = await import('../lib/pdf');
    const doc = buildReciboPdf(data, profile, { isPro: !free });
    doc.save(documentFilename('recibo', data.number, data.payerName));
    rememberDocNumber('recibo', data.number);
    window.FreelaClara?.toast(
      free ? 'Recibo em PDF gerado. No Pro, o rodapé com a marca Freela Clara sai.' : 'Recibo em PDF gerado sem marca.',
    );
  }

  let generating = false;
  async function handleDownload(): Promise<void> {
    if (generating) return;
    const data = readData();
    const profile = profileEditor.getProfile();
    const errors = validateRecibo(data, profile);
    const firstInvalid = applyFieldErrors(form!, errors, { summaryPrefix: 'Quase lá: revise os campos destacados' });
    if (firstInvalid) {
      focusInvalid(firstInvalid);
      window.FreelaClara?.toast('Faltam alguns dados para gerar o recibo.');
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

  const numberInput = form.querySelector<HTMLInputElement>('[name="number"]');
  const dateInput = form.querySelector<HTMLInputElement>('[name="issueDate"]');
  const cityInput = form.querySelector<HTMLInputElement>('[name="city"]');
  if (numberInput && numberInput.value.trim() === '') numberInput.value = suggestDocNumber('recibo');
  if (dateInput && dateInput.value === '') dateInput.value = todayISO();
  if (cityInput && cityInput.value.trim() === '') cityInput.value = loadProfileCity();

  function loadProfileCity(): string {
    return profileEditor.getProfile().city.trim();
  }

  attachErrorClearing(form);
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void handleDownload();
  });

  amountInput?.addEventListener('blur', () => {
    const value = parseLocaleNumber(amountInput.value);
    if (amountInput.value.trim() !== '' && Number.isFinite(value) && value >= 0) {
      amountInput.value = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
    }
    render();
  });

  window.addEventListener('pro:changed', render);
  downloadButtons.forEach((button) => button.addEventListener('click', () => void handleDownload()));
  window.addEventListener('pageshow', render);
  clearAllFieldErrors(form);
  render();
}
