import { isPro } from '../lib/license';
import { initCheckout, openCheckout, openRestore } from './checkout';

function showToast(message: string): void {
  const toast = document.getElementById('fc-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout((toast as HTMLElement & { _timer?: number })._timer);
  (toast as HTMLElement & { _timer?: number })._timer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3200);
}

function initNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setOpen = (open: boolean): void => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    document.body.classList.toggle('nav-open', open);
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && nav.classList.contains('is-open')) setOpen(false);
  });
}

function initHeaderScroll(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const update = (): void => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* tenta o fallback abaixo */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    // Fallback legado (execCommand está depreciado): acessado via Reflect para não gerar ruído de tipo.
    const legacyExec = Reflect.get(document, 'execCommand') as ((commandId: string) => boolean) | undefined;
    const ok = typeof legacyExec === 'function' ? legacyExec.call(document, 'copy') : false;
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function initCopyButtons(): void {
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const button = target?.closest<HTMLButtonElement>('[data-copy-value]');
    if (!button) return;
    event.preventDefault();
    const value = button.dataset.copyValue ?? '';
    if (!value) return;

    const original = button.dataset.originalHtml ?? button.innerHTML;
    button.dataset.originalHtml = original;
    const doneLabel = button.dataset.copiedLabel ?? 'Copiado!';
    const isIconAction = button.classList.contains('icon-btn');

    void copyText(value).then((ok) => {
      if (ok) {
        if (isIconAction) {
          const previous = button.getAttribute('aria-label') ?? '';
          button.setAttribute('aria-label', doneLabel);
          window.setTimeout(() => button.setAttribute('aria-label', previous), 1800);
        } else {
          button.textContent = doneLabel;
          window.setTimeout(() => {
            if (button.isConnected) button.innerHTML = original;
          }, 1800);
        }
      } else {
        showToast('Não foi possível copiar automaticamente. Selecione o texto e copie manualmente.');
      }
    });
  });
}

function initReveal(): void {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (elements.length === 0) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  elements.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
  });
}

function syncProUI(): void {
  const pro = isPro();
  document.documentElement.dataset.pro = pro ? 'true' : 'false';
  document.querySelectorAll<HTMLElement>('[data-pro-badge]').forEach((element) => {
    element.hidden = !pro;
  });
  document.querySelectorAll<HTMLElement>('[data-pro-only]').forEach((element) => {
    element.hidden = !pro;
  });
  document.querySelectorAll<HTMLElement>('[data-free-only]').forEach((element) => {
    element.hidden = pro;
  });
}

function init(): void {
  initNav();
  initHeaderScroll();
  initCopyButtons();
  initCheckout();
  initReveal();
  syncProUI();

  document.addEventListener('pro:changed', () => {
    syncProUI();
  });

  window.FreelaClara = {
    openCheckout,
    openRestore,
    isPro,
    toast: showToast,
    refreshPro: syncProUI,
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
