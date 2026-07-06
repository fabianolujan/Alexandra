document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const toTop = document.getElementById('to-top');

  // Header shadow + back-to-top visibility on scroll
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 12;
    header.classList.toggle('scrolled', scrolled);
    toTop.classList.toggle('visible', window.scrollY > 500);
  });

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Back to top
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Active nav link highlight via scroll position
  const sections = [...navLinks]
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const sectionIntersecting = new Map();
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => sectionIntersecting.set(entry.target.id, entry.isIntersecting));
    const active = sections.find(s => sectionIntersecting.get(s.id));
    navLinks.forEach(link => {
      link.classList.toggle('active', !!active && link.getAttribute('href') === `#${active.id}`);
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach(section => navObserver.observe(section));

  // Reveal-on-scroll animation (progressive enhancement: elements are
  // only hidden once JS confirms it can reveal them again)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('pre-reveal');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => {
      el.classList.add('pre-reveal');
      revealObserver.observe(el);
    });
  }

  // Newsletter form demo (no backend wired yet)
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = newsletterForm.querySelector('.form-note');
      const wantsVoluntariado = newsletterForm.querySelector('[name="voluntariado"]').checked;
      note.textContent = wantsVoluntariado
        ? '¡Gracias por suscribirte! Te escribiremos con novedades y también con información para ser voluntario.'
        : '¡Gracias por suscribirte! Pronto tendrás noticias nuestras.';
      newsletterForm.querySelector('input[type="email"]').value = '';
      newsletterForm.querySelector('[name="voluntariado"]').checked = false;
    });
  }

  // Custom donation amount demo (no payment gateway wired yet)
  const donateCustomForm = document.querySelector('.donate-custom-form');
  if (donateCustomForm) {
    donateCustomForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = donateCustomForm.querySelector('.form-note');
      const amountInput = donateCustomForm.querySelector('input[type="number"]');
      const amount = amountInput.value;
      note.textContent = `¡Gracias por tu aporte de S/ ${amount}! Pronto habilitaremos el pago en línea para completarlo.`;
      amountInput.value = '';
    });
  }
});
