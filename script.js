/* ═══════════════════════════════════════════════════
   RELAX SPA & WELLNESS — JavaScript
   Interactions, Animations, Pricing Toggle
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Navigation scroll effect ───
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  // ─── Mobile hamburger menu ───
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    });
  });

  // ─── Pricing Toggle ───
  const pricingToggle = document.getElementById('pricingToggle');
  const expressPanel  = document.getElementById('expressPanel');
  const fullPanel     = document.getElementById('fullPanel');
  const activeBadge   = document.getElementById('activeTierBadge');
  const labelExpress  = document.getElementById('labelExpress');
  const labelFull     = document.getElementById('labelFull');
  let isFull = false;

  const updatePricing = () => {
    if (isFull) {
      pricingToggle.classList.add('active');
      pricingToggle.setAttribute('aria-checked', 'true');
      expressPanel.classList.add('hidden');
      fullPanel.classList.remove('hidden');
      activeBadge.textContent = '✨ Full Treatment — 120 hingga 180 Menit';
      labelExpress.classList.remove('active');
      labelFull.classList.add('active');
    } else {
      pricingToggle.classList.remove('active');
      pricingToggle.setAttribute('aria-checked', 'false');
      expressPanel.classList.remove('hidden');
      fullPanel.classList.add('hidden');
      activeBadge.textContent = '⚡ Express — 45 hingga 90 Menit';
      labelExpress.classList.add('active');
      labelFull.classList.remove('active');
    }
  };

  pricingToggle.addEventListener('click', () => {
    isFull = !isFull;
    updatePricing();
  });
  pricingToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      isFull = !isFull;
      updatePricing();
    }
  });

  // Set initial state
  labelExpress.classList.add('active');
  updatePricing(); // no-op but ensures state

  // ─── Scroll Reveal Animation ───
  const revealElements = document.querySelectorAll(
    '.treatment-card, .addon-card, .testimonial-card, .flow-step, .addon-section, .section-header'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger delays for grid items
    const delay = (i % 3) * 0.1;
    el.style.transitionDelay = delay + 's';
    observer.observe(el);
  });

  // ─── Smooth scroll for CTA ───
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── Back to Top Button ───
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── Hero image error fallback ───
  const heroImg = document.getElementById('heroImg');
  if (heroImg) {
    heroImg.addEventListener('error', () => {
      heroImg.style.display = 'none';
      heroImg.parentElement.style.background =
        'linear-gradient(135deg, #2A1F17 0%, #4E3728 40%, #7B6048 70%, #A8927A 100%)';
    });
  }

  // ─── Navbar active link highlight on scroll ───
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('nav-active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('nav-active');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => sectionObserver.observe(section));

  // Add nav-active style
  const navActiveStyle = document.createElement('style');
  navActiveStyle.textContent = `
    .nav-link.nav-active { color: var(--gold) !important; }
    .navbar.scrolled .nav-link.nav-active { color: var(--gold) !important; }
    .nav-link.nav-active::after { width: 100% !important; }
  `;
  document.head.appendChild(navActiveStyle);

  // ─── Number count-up animation for hero stats ───
  const stats = document.querySelectorAll('.stat-num');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = el.textContent;
        const isPercent = target.includes('%');
        const isPlus = target.includes('+');
        const num = parseInt(target.replace(/[^0-9]/g, ''));
        let current = 0;
        const duration = 1200;
        const step = duration / 60;
        const increment = num / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= num) {
            current = num;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current) + (isPercent ? '%' : '') + (isPlus ? '+' : '');
        }, step);
        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => countObserver.observe(stat));

});
