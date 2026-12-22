const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const navLinks = Array.from(nav.querySelectorAll('a'));
const sections = navLinks.map((link) => document.querySelector(link.hash));
const contact = document.querySelector('#contact');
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

// The writing samples belong to Work in the main navigation.
let scrollFrame;
let activeSection;
function markSection() {
  scrollFrame = null;
  const remaining = document.documentElement.scrollHeight - innerHeight;
  const progress = Math.max(0, Math.min(1, scrollY / Math.max(1, remaining)));
  const marker = header.offsetHeight + innerHeight * 0.22;
  const active =
    contact.getBoundingClientRect().top <= marker
      ? -1
      : sections.findLastIndex((section) => section.getBoundingClientRect().top <= marker);
  if (activeSection !== active) {
    navLinks[activeSection]?.removeAttribute('aria-current');
    navLinks[active]?.setAttribute('aria-current', 'location');
    activeSection = active;
  }
  header.classList.toggle('scrolled', scrollY > 8);
  header.style.setProperty('--progress', progress);
}
function scheduleScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(markSection);
}
window.addEventListener('scroll', scheduleScroll, { passive: true });
window.addEventListener('resize', scheduleScroll);
window.addEventListener('load', scheduleScroll);
markSection();

// Only animate once an element enters. The page stays readable without JS.
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const services = Array.from(document.querySelectorAll('.skill-list > div'));
  const reveal = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting);
    visible.forEach(({ target }, index) => {
      const service = services.indexOf(target);
      const delay = service < 0 ? Math.min(index, 3) * 65 : service * 170;
      target.style.setProperty('--delay', delay + 'ms');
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

// Give each quote a full five seconds after any manual change.
const quotes = document.querySelector('.quotes');
const slides = Array.from(quotes.querySelectorAll('figure'));
const dots = document.querySelectorAll('.steps button');
const rotation = document.querySelector('.rotation');
let current = 0;
let inView = false;
let paused = reduceMotion.matches;
let timer;
let start;

function scheduleQuote() {
  clearTimeout(timer);
  const playing = inView && !paused && !document.hidden && !start && !quotes.matches(':focus-within');
  quotes.setAttribute('aria-live', playing ? 'off' : 'polite');
  if (playing) timer = setTimeout(() => showQuote(current + 1), 5000);
}

function setPaused(value) {
  paused = value;
  rotation.classList.toggle('paused', paused);
  rotation.setAttribute('aria-label', paused ? 'Play testimonials' : 'Pause testimonials');
  scheduleQuote();
}

rotation.addEventListener('click', () => setPaused(!paused));
reduceMotion.addEventListener('change', () => setPaused(reduceMotion.matches));
document.addEventListener('visibilitychange', scheduleQuote);
quotes.addEventListener('focusin', scheduleQuote);
quotes.addEventListener('focusout', () => requestAnimationFrame(scheduleQuote));
if ('IntersectionObserver' in window) {
  new IntersectionObserver(
    ([entry]) => {
      inView = entry.intersectionRatio >= 0.35;
      scheduleQuote();
    },
    { threshold: 0.35 }
  ).observe(quotes);
} else {
  inView = true;
}

function showQuote(index) {
  quotes.classList.toggle('backward', index < current);
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.toggle('current', i === current);
    slide.inert = i !== current;
    dots[i].setAttribute('aria-pressed', String(i === current));
  });
  scheduleQuote();
}
quotes.classList.add('ready');
setPaused(paused);
showQuote(0);
dots.forEach((dot, i) => dot.addEventListener('click', () => showQuote(i)));
document.querySelector('.prev').addEventListener('click', () => showQuote(current - 1));
document.querySelector('.next').addEventListener('click', () => showQuote(current + 1));
quotes.addEventListener(
  'touchstart',
  (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
    scheduleQuote();
  },
  { passive: true }
);
quotes.addEventListener('touchend', (event) => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > 1.5 * Math.abs(dy)) showQuote(current - Math.sign(dx));
  else scheduleQuote();
});
quotes.addEventListener('touchcancel', () => {
  start = null;
  scheduleQuote();
});
