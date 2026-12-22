const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const navLinks = Array.from(nav.querySelectorAll('a'));
const sections = navLinks.map((link) => document.querySelector(link.hash));
const intro = document.querySelector('.intro');
const portrait = document.querySelector('.portrait');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menu.addEventListener('click', (event) => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open && event.detail === 0) navLinks[0].focus();
});
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', (event) => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:720px)').addEventListener('change', () => setMenu(false));

// Read layout once per frame before updating the navigation and cover artwork.
let scrollFrame;
let activeSection;
function markSection() {
  scrollFrame = null;
  const remaining = document.documentElement.scrollHeight - innerHeight;
  const progress = Math.max(0, Math.min(1, scrollY / Math.max(1, remaining)));
  const marker = header.offsetHeight + innerHeight * 0.22;
  const active = sections.findIndex((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    return top <= marker && bottom > marker;
  });
  if (activeSection !== active) {
    navLinks[activeSection]?.removeAttribute('aria-current');
    navLinks[active]?.setAttribute('aria-current', 'location');
    activeSection = active;
  }
  header.classList.toggle('scrolled', scrollY > 8);
  header.style.setProperty('--progress', progress);
  if (!reduceMotion.matches && active === 0) {
    intro.style.setProperty('--turn', Math.max(0, scrollY / innerHeight) * 100 + 'deg');
  }
}
function scheduleScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(markSection);
}
window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
window.addEventListener('load', scheduleScroll);
reduceMotion.addEventListener('change', scheduleScroll);
markSection();

intro.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || reduceMotion.matches) return;
  const tilt = (event.clientX / innerWidth - 0.5) * 10;
  portrait.style.setProperty('--tilt', tilt + 'deg');
});
intro.addEventListener('pointerleave', () => portrait.style.removeProperty('--tilt'));

// Only animate once an element enters. The page stays readable without JS.
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const reveal = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting);
    visible.forEach(({ target }, index) => {
      target.style.setProperty('--delay', Math.min(index, 3) * 65 + 'ms');
      target.classList.add('entered');
      reveal.unobserve(target);
    });
  });
  document
    .querySelectorAll(
      [
        '.clients ul',
        '.headline',
        '.project',
        '.writing h2',
        '.samples li',
        '.skills h2',
        '.venn',
        '.skill-list > div',
        '.testimonials .row',
        '.quotes',
        '.contact .wrap > div'
      ].join(',')
    )
    .forEach((element) => reveal.observe(element));
}

document.querySelectorAll('[data-dialog]').forEach((button) => {
  const panel = document.getElementById(button.dataset.dialog);
  button.addEventListener('click', () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
  panel.addEventListener('click', (event) => {
    if (event.target === panel || event.target.closest('a[href^="#"]')) panel.close();
  });
});

// No autoplay. Keep the tallest quote in the layout to avoid moving the controls.
const quotes = document.querySelector('.quotes');
const slides = Array.from(quotes.querySelectorAll('figure'));
const dots = document.querySelectorAll('.steps button');
let current = 0;
function showQuote(index) {
  quotes.classList.toggle('backward', index < current);
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle('current', i === current);
    slide.inert = i !== current;
    dots[i].setAttribute('aria-pressed', String(i === current));
  });
}
quotes.classList.add('ready');
showQuote(0);
dots.forEach((dot, i) => dot.addEventListener('click', () => showQuote(i)));
document.querySelector('.prev').addEventListener('click', () => showQuote(current - 1));
document.querySelector('.next').addEventListener('click', () => showQuote(current + 1));
let start;
quotes.addEventListener(
  'touchstart',
  (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  },
  { passive: true }
);
quotes.addEventListener('touchend', (event) => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) showQuote(current - Math.sign(dx));
  start = null;
});
