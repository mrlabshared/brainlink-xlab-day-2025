const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  siteNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}
const backdrop = document.getElementById('modal-backdrop');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
document.querySelectorAll('[data-modal-target]').forEach(button => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.modalTarget);
    if (!target || !backdrop || !modalBody) return;
    modalBody.innerHTML = target.innerHTML;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});
function closeModal() { if (!backdrop) return; backdrop.hidden = true; document.body.style.overflow = ''; }
if (modalClose) modalClose.addEventListener('click', closeModal);
if (backdrop) backdrop.addEventListener('click', event => { if (event.target === backdrop) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && backdrop && !backdrop.hidden) closeModal(); });
