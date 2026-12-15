const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
if (toggle && nav) toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('site-nav--open');
  toggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
document.querySelectorAll('[data-demo-form]').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  const msg = form.querySelector('.form-message');
  if (msg) msg.textContent = '¡Gracias! Esta es una demostración; el formulario no envía datos reales.';
  form.reset();
}));