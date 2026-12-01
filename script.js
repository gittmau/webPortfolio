const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menu) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });
}
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

const dropdown = document.querySelector('.nav-dropdown');
const dropdownButton = dropdown?.querySelector('button');
if (dropdown && dropdownButton) {
  dropdownButton.addEventListener('click', () => {
    const open = dropdown.classList.toggle('open');
    dropdownButton.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', event => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove('open');
      dropdownButton.setAttribute('aria-expanded', 'false');
    }
  });
  dropdownButton.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      dropdown.classList.remove('open');
      dropdownButton.setAttribute('aria-expanded', 'false');
      dropdownButton.focus();
    }
  });
}
const prefersReducedMotion = window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealTargets = new Map();
  const revealSelectors = [
    ['.hero-copy', 'left'],
    ['.hero-visual', 'right'],
    ['.trust-strip', 'up'],
    ['.projects .section-heading', 'up'],
    ['.about-copy', 'left'],
    ['.about-panel', 'right'],
    ['.services .section-heading', 'up'],
    ['.cta-inner', 'up'],
    ['.service-page .service-content > .section-heading', 'up'],
    ['.service-page .service-content > h2', 'up'],
    ['.service-page .service-content > p', 'up'],
    ['.service-page .service-process > h2', 'up']
  ];

  revealSelectors.forEach(([selector, direction]) => {
    document.querySelectorAll(selector).forEach(target => {
      revealTargets.set(target, direction);
    });
  });

  const staggerSelectors = [
    '.project-grid > .project-card',
    '.service-list > article',
    '.service-content-grid > .service-card',
    '.process-list > div',
    '.faq-list details'
  ];
  staggerSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((target, index) => {
      target.style.setProperty('--reveal-delay', `${Math.min(index * 80, 320)}ms`);
      revealTargets.set(target, 'up');
    });
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold:0.12, rootMargin:'0px 0px -32px 0px'});

  revealTargets.forEach((direction, target) => revealObserver.observe(target));
  revealTargets.forEach((direction, target) => {
    target.classList.add('reveal-pending', `reveal-${direction}`);
  });
}

const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, {rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section => observer.observe(section));
