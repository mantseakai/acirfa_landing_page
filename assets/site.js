document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

const toTop = document.querySelector('[data-top]');
if (toTop) {
  const toggle = () => toTop.classList.toggle('is-visible', window.scrollY > 600);
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}
