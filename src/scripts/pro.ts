function initProPage(): void {
  const buyButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-open-checkout]'));
  const restoreButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-restore-access]'));

  buyButtons.forEach((button) => {
    button.addEventListener('click', () => {
      window.FreelaClara?.openCheckout({
        reason: 'Desbloqueie o contrato completo, os PDFs sem marca e o relatório de precificação.',
        onPaid: () => {
          window.location.href = '/contrato';
        },
      });
    });
  });

  restoreButtons.forEach((button) => {
    button.addEventListener('click', () => {
      window.FreelaClara?.openRestore();
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProPage);
} else {
  initProPage();
}
