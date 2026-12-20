/** Utilitários compartilhados pelos editores de documentos (orçamento, recibo e contrato). */

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fieldWrapper(form: HTMLElement, field: string): HTMLElement | null {
  const wrappers = form.querySelectorAll<HTMLElement>('[data-field]');
  for (const wrapper of wrappers) {
    if (wrapper.dataset.field === field) return wrapper;
  }
  return null;
}

export function clearAllFieldErrors(form: HTMLElement): void {
  form.querySelectorAll<HTMLElement>('.has-error').forEach((wrapper) => {
    wrapper.classList.remove('has-error');
    wrapper.querySelectorAll<HTMLElement>('[aria-invalid="true"]').forEach((input) => input.removeAttribute('aria-invalid'));
    wrapper.querySelectorAll<HTMLElement>('[data-error]').forEach((error) => {
      error.textContent = '';
    });
  });
  const alert = form.querySelector<HTMLElement>('[data-form-alert]');
  if (alert) {
    alert.hidden = true;
    alert.textContent = '';
  }
}

/**
 * Marca os campos com erro, escreve as mensagens e mostra um resumo no topo.
 * Retorna o primeiro elemento inválido (para foco) ou null.
 */
export function applyFieldErrors(
  form: HTMLElement,
  errors: Record<string, string>,
  opts: { summaryPrefix?: string } = {},
): HTMLElement | null {
  clearAllFieldErrors(form);
  const keys = Object.keys(errors);
  if (keys.length === 0) return null;

  let firstInvalid: HTMLElement | null = null;
  for (const key of keys) {
    const wrapper = fieldWrapper(form, key);
    const message = errors[key];
    if (!wrapper) continue;
    wrapper.classList.add('has-error');
    const errorEl = wrapper.querySelector<HTMLElement>('[data-error]');
    if (errorEl) errorEl.textContent = message;
    const control = wrapper.querySelector<HTMLElement>('input:not([type="hidden"]), select, textarea, button');
    if (control) {
      control.setAttribute('aria-invalid', 'true');
      if (!firstInvalid) firstInvalid = control;
    }
  }

  const alert = form.querySelector<HTMLElement>('[data-form-alert]');
  if (alert) {
    const prefix = opts.summaryPrefix ?? 'Revise os campos destacados';
    alert.textContent = `${prefix} (${keys.length} ${keys.length === 1 ? 'ponto' : 'pontos'}).`;
    alert.hidden = false;
  }
  return firstInvalid;
}

/** Limpa o erro do campo assim que a pessoa começa a corrigi-lo. */
export function attachErrorClearing(form: HTMLElement): void {
  const clearOne = (target: EventTarget | null): void => {
    const node = target as HTMLElement | null;
    const wrapper = node?.closest<HTMLElement>('[data-field]');
    if (!wrapper || !wrapper.classList.contains('has-error')) return;
    wrapper.classList.remove('has-error');
    wrapper.querySelectorAll<HTMLElement>('[aria-invalid="true"]').forEach((input) => input.removeAttribute('aria-invalid'));
    const errorEl = wrapper.querySelector<HTMLElement>('[data-error]');
    if (errorEl) errorEl.textContent = '';
  };
  form.addEventListener('input', (event) => clearOne(event.target));
  form.addEventListener('change', (event) => clearOne(event.target));
}

/** Mostra um aviso no topo do formulário (usado para falhas de PDF, por exemplo). */
export function showFormAlert(form: HTMLElement, message: string): void {
  const alert = form.querySelector<HTMLElement>('[data-form-alert]');
  if (!alert) return;
  alert.textContent = message;
  alert.hidden = false;
}

/** Move o foco para o primeiro campo inválido, rolando até ele. */
export function focusInvalid(element: HTMLElement | null): void {
  if (!element) return;
  const details = element.closest('details');
  if (details instanceof HTMLDetailsElement) details.open = true;
  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  window.setTimeout(() => element.focus({ preventScroll: true }), 220);
}

/** Lê o valor de um campo de texto do formulário pelo atributo name. */
export function getInput(form: HTMLFormElement, name: string): HTMLInputElement | null {
  return form.querySelector<HTMLInputElement>(`[name="${name}"]`);
}

export function getText(form: HTMLFormElement, name: string): string {
  const el = form.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[name="${name}"]`);
  return el ? el.value.trim() : '';
}

export function getRaw(form: HTMLFormElement, name: string): string {
  const el = form.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[name="${name}"]`);
  return el ? el.value : '';
}
