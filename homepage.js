/* ===========================================
   TripWise — script.js
   Homepage interactions
   =========================================== */

'use strict';

// ── Navbar scroll shadow ──────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });


// ── Hamburger / Mobile nav ────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close mobile nav on link click
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Close mobile nav on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && !mobileNav.contains(e.target)) {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});


// ── Scroll-reveal (IntersectionObserver) ─────
const revealEls = document.querySelectorAll(
  '.step-card, .dest-card, .why-card, .testimonial-card, .about-section, .section-title'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const siblings = [...entry.target.parentElement.children];
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 80}ms`;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));


// ── Active nav link highlighting ─────────────
const navLinks = document.querySelectorAll('.nav-link');

function setActiveLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    link.classList.toggle('active', href === path);
  });
}
setActiveLink();


// ── Destination card — ripple on click ───────
document.querySelectorAll('.dest-card').forEach(card => {
  card.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    Object.assign(ripple.style, {
      position:     'absolute',
      width:        size + 'px',
      height:       size + 'px',
      borderRadius: '50%',
      background:   'rgba(255,255,255,0.35)',
      top:          (e.clientY - rect.top  - size / 2) + 'px',
      left:         (e.clientX - rect.left - size / 2) + 'px',
      transform:    'scale(0)',
      animation:    'rippleAnim 0.55s ease-out forwards',
      pointerEvents:'none',
    });

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Inject ripple keyframes dynamically (no extra CSS file needed)
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(styleSheet);


// ── Avatar tooltip (social proof) ────────────
const avatarNames = {
  'av-m':  'Meghna',
  'av-h':  'Halil',
  'av-m2': 'Manasvi',
  'av-r':  'Rishabh',
  'av-a':  'Atish',
};

document.querySelectorAll('.avatar-group .avatar').forEach(av => {
  const cls = [...av.classList].find(c => avatarNames[c]);
  if (cls) av.setAttribute('title', avatarNames[cls]);
});


// ── Smooth scroll for anchor hrefs ───────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
