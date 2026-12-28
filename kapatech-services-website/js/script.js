(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      });
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const serviceGroups = [...document.querySelectorAll('.service-group')];
  serviceGroups.forEach(group => {
    const trigger = group.querySelector('.service-trigger');
    const panel = group.querySelector('.service-panel');
    const toggle = group.querySelector('.service-toggle');

    trigger.addEventListener('click', () => {
      const shouldOpen = trigger.getAttribute('aria-expanded') !== 'true';

      serviceGroups.forEach(item => {
        const itemTrigger = item.querySelector('.service-trigger');
        const itemPanel = item.querySelector('.service-panel');
        const itemToggle = item.querySelector('.service-toggle');
        item.classList.remove('is-open');
        itemTrigger.setAttribute('aria-expanded', 'false');
        itemPanel.hidden = true;
        itemToggle.textContent = '+';
      });

      if (shouldOpen) {
        group.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        toggle.textContent = '−';
      }
    });
  });

  const categorySelect = document.querySelector('#service-category');
  document.querySelectorAll('.service-enquiry').forEach(link => {
    link.addEventListener('click', () => {
      if (categorySelect) categorySelect.value = link.dataset.service || '';
    });
  });

  const form = document.querySelector('#enquiry-form');
  const status = document.querySelector('#form-status');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const email = String(data.get('email') || '').trim();
      const category = String(data.get('category') || '').trim();
      const message = String(data.get('message') || '').trim();

      const lines = [
        'Good day Kapatech Services, I would like to make an enquiry.',
        '',
        `Name: ${name}`,
        `Contact number: ${phone}`,
        email ? `Email: ${email}` : null,
        `Service category: ${category}`,
        '',
        `Enquiry: ${message}`
      ].filter(Boolean);

      const url = `https://wa.me/27739516254?text=${encodeURIComponent(lines.join('\n'))}`;
      if (status) status.textContent = 'Your WhatsApp enquiry is ready. Complete the send step in WhatsApp.';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Small reveal treatment: content remains visible if motion is reduced or JS is unavailable.
  const revealTargets = document.querySelectorAll('.about-copy, .about-photo, .services-heading, .service-group, .statement-content, .step, .contact-intro, .contact-details, .enquiry-form');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(target => {
      target.classList.add('reveal-ready');
      observer.observe(target);
    });
  }
})();
