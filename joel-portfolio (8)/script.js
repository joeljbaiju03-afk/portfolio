const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function initMenu() {
  const button = $('.toggle'), nav = $('#nav');
  const set = (open) => {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
  };
  button.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => e.target.closest('a') && set(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); button.focus(); }
  });
}

function initCurrentSection() {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      $$('#nav a').forEach((a) => a.hash === '#' + target.id
        ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('main section').forEach((s) => observer.observe(s));
}

// Keeps the hero clean if the portrait file is missing.
function initPortrait() {
  const img = $('.portrait img');
  const hide = () => $('.hero').classList.add('no-portrait');
  img.addEventListener('error', hide);
  if (img.complete && !img.naturalWidth) hide();
}

// Engraved guilloche pattern, after the linework on metal cards.
function drawRosette() {
  const svg = $('.rosette');
  for (let ring = 0; ring < 9; ring++) {
    let d = '';
    for (let i = 0; i <= 720; i++) {
      const t = (i / 720) * Math.PI * 2;
      const r = 80 + ring * 13 + 12 * Math.sin(18 * t + ring * 0.7);
      d += `${i ? 'L' : 'M'}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    }
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    svg.append(path);
  }
}

document.documentElement.classList.add('js');
initMenu();
initCurrentSection();
initPortrait();
drawRosette();
$('#year').textContent = new Date().getFullYear();
