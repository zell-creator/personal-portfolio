(() => {
  const dialog = document.querySelector('#contact-dialog');
  const email = document.querySelector('#contact-email');
  const status = dialog.querySelector('.contact-status');
  document.querySelectorAll('[data-contact-open]').forEach(link => {
    link.addEventListener('click', event => {
      if (typeof dialog.showModal !== 'function') return;
      event.preventDefault();
      status.textContent = '';
      dialog.showModal();
    });
  });
  dialog.querySelector('.contact-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.contact-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.value);
      status.textContent = 'Email address copied.';
    } catch {
      email.select();
      status.textContent = 'Email selected. Copy it using your device’s copy command.';
    }
  });
})();
