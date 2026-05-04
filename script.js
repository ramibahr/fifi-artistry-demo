/* ═══════════════════════════════════════════════════════════
   FIFI ARTISTRY — MAIN SCRIPT
═══════════════════════════════════════════════════════════ */

/* ── Dynamic copyright year ── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ── Navbar: frosted glass on scroll ── */
const navbar = document.getElementById('navbar');

function handleNavScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll(); // run once on load in case page is already scrolled


/* ── Hamburger / mobile menu ── */
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('nav-links');

function closeMenu() {
  hamburger.classList.remove('active');
  navLinks.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close menu when any nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) closeMenu();
});


/* ── Scroll reveal with stagger support ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
  // Apply per-element transition delay from data-delay attribute (ms)
  const delay = parseInt(el.dataset.delay, 10) || 0;
  if (delay > 0) el.style.transitionDelay = `${delay}ms`;
  revealObserver.observe(el);
});


/* ── Active nav link highlight on scroll ── */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => sectionObserver.observe(s));


/* ── Behold Instagram feed: hide placeholder grid when feed renders ── */
const beholdContainer    = document.getElementById('behold-instagram');
const portfolioPlaceholder = document.getElementById('portfolio-placeholder');

if (beholdContainer && portfolioPlaceholder) {
  const beholdObserver = new MutationObserver(() => {
    if (beholdContainer.children.length > 0) {
      portfolioPlaceholder.style.display = 'none';
      beholdObserver.disconnect();
    }
  });
  beholdObserver.observe(beholdContainer, { childList: true, subtree: true });
}


/* ── Hero slideshow: cross-fade every 3 seconds ── */
const heroSlides = document.querySelectorAll('.hero-slide');
if (heroSlides.length > 1) {
  let currentSlide = 0;
  setInterval(() => {
    heroSlides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % heroSlides.length;
    heroSlides[currentSlide].classList.add('active');
  }, 3000);
}


/* ── Contact form: lightweight UX feedback ── */
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    const submitBtn = contactForm.querySelector('[type="submit"]');
    if (!submitBtn) return;
    // Netlify handles the actual POST — this just gives visual feedback
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;
  });
}


/* ── Smooth anchor scroll with navbar offset ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
});
