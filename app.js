const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const navLinks = Array.from(nav.querySelectorAll('a'));
const sections = navLinks.map(link => document.querySelector(link.hash));

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menu.addEventListener('click', event => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open && event.detail === 0) navLinks[0].focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:720px)').addEventListener('change', () => setMenu(false));

function markSection() {
  header.classList.toggle('scrolled', window.scrollY > 8);
  const marker = header.offsetHeight + window.innerHeight * .22;
  sections.forEach((section, index) => {
    const { top, bottom } = section.getBoundingClientRect();
    const link = navLinks[index];
    if (top <= marker && bottom > marker) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
markSection();

document.querySelectorAll('[data-dialog]').forEach(button => {
  const panel = document.getElementById(button.dataset.dialog);
  button.addEventListener('click', () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
  panel.addEventListener('click', event => {
    if (event.target === panel || event.target.closest('a[href^="#"]')) panel.close();
  });
});

// No autoplay. Keep the tallest quote in the layout to avoid moving the controls.
const quotes = document.querySelector('.quotes');
const slides = Array.from(quotes.querySelectorAll('figure'));
const dots = document.querySelectorAll('.steps i');
let current = 0;
function showQuote(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle('current', i === current);
    slide.inert = i !== current;
    dots[i].classList.toggle('current', i === current);
  });
}
quotes.classList.add('ready');
showQuote(0);
document.querySelector('.prev').addEventListener('click', () => showQuote(current - 1));
document.querySelector('.next').addEventListener('click', () => showQuote(current + 1));
let start;
quotes.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
quotes.addEventListener('touchend', event => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) showQuote(current - Math.sign(dx));
  start = null;
});
