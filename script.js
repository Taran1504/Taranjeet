/* Simple typing effect for the role */
const words = ["Software Developer", "Machine Learning Enthusiast"];
let i = 0, j = 0, current = '', isDeleting = false;
const typedEl = document.getElementById('typed');
const cursorEl = document.querySelector('.cursor');

function typeLoop() {
  const full = words[i];
  if (!isDeleting) {
    current = full.slice(0, ++j);
    typedEl.textContent = current;
    if (current === full) {
      isDeleting = true;
      setTimeout(typeLoop, 900);
      return;
    }
  } else {
    current = full.slice(0, --j);
    typedEl.textContent = current;
    if (current.length === 0) {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
  }
  setTimeout(typeLoop, isDeleting ? 60 : 120);
}
typeLoop();

/* Reveal on scroll (simple) */
const revealElements = document.querySelectorAll('.card, .project, .section .container > *:not(.section-title), .about-left, .about-right');
function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) el.classList.add('revealed','reveal');
    else el.classList.remove('revealed');
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
  // add 'reveal' class to all revealable so CSS picks them up and we only toggle 'revealed'
  revealElements.forEach(e => e.classList.add('reveal'));
  revealOnScroll();
});

/* Smooth active nav highlighting */
const navLinks = document.querySelectorAll('.nav-links a[data-link]');
const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href')));
function onScrollActive() {
  const offset = window.scrollY + window.innerHeight * 0.35;
  sections.forEach((sec, idx) => {
    if (!sec) return;
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    if (offset >= top && offset < bottom) {
      navLinks.forEach(n => n.classList.remove('active'));
      navLinks[idx].classList.add('active');
    }
  });
}
window.addEventListener('scroll', onScrollActive);

/* Theme toggle (keeps simple dark look but toggles small color change) */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('light-mode');
  const icon = themeToggle.querySelector('i');
  if (document.documentElement.classList.contains('light-mode')) {
    icon.className = 'fa-regular fa-moon';
  } else {
    icon.className = 'fa-regular fa-sun';
  }
});

/* Simple mobile menu toggle */
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
  menuBtn.classList.toggle('open');
});

/* Close mobile menu on link click */
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('.nav-links').classList.remove('open');
  menuBtn.classList.remove('open');
}));

/* Optional: small parallax for hero background */
window.addEventListener('mousemove', e => {
  const hero = document.querySelector('.hero');
  const x = (e.clientX / window.innerWidth - 0.5) * 8;
  const y = (e.clientY / window.innerHeight - 0.5) * 8;
  if (hero) hero.style.transform = `translate3d(${x}px, ${y}px, 0)`;
});
