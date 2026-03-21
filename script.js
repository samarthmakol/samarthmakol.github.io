/* ============================================================
   SAMARTH MAKOL — WEBSITE JAVASCRIPT
   - Smooth scroll via href="#section" (CSS handles it)
   - Active nav highlight on scroll
   - Mobile hamburger toggle
   - Scroll-triggered fade-in animations
   ============================================================ */

// ---- MOBILE MENU TOGGLE ----
const burger    = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!burger.contains(e.target) && !mobileMenu.contains(e.target)) {
    closeMobile();
  }
});


// ---- ACTIVE NAV LINK ON SCROLL ----
const sections   = document.querySelectorAll('section[id], header[id]');
const navLinks   = document.querySelectorAll('.nav__links a, .mobile-menu a');

function setActiveLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active-link');
    }
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });


// ---- NAVBAR SHADOW ON SCROLL ----
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.35)';
  } else {
    navbar.style.boxShadow = 'none';
  }
}, { passive: true });


// ---- FADE-IN ON SCROLL ----
// Add .fade-in class to elements we want to animate
const fadeTargets = [
  '.about__bio p',
  '.info-card',
  '.interest-chip',
  '.timeline__item',
  '.skill-group',
  '.venture-card',
  '.contact-card',
];

fadeTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('fade-in');
  });
});

// IntersectionObserver to trigger animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger children slightly
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
