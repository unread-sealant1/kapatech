/* ==========================================================================
   Kapatech Services (Pty) Ltd — Main Script
   Vanilla JavaScript. No dependencies.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Configuration & Service Data ---------- */
  var WHATSAPP_NUMBER = '27739516254';
  var WHATSAPP_BASE = 'https://wa.me/' + WHATSAPP_NUMBER;
  var GENERAL_ENQUIRY = 'General enquiry (not sure yet)';
  var MOBILE_BREAKPOINT = 1024;

  var SERVICE_CATALOG = {
    company: {
      label: 'Company & CIPC Administration',
      services: [
        'Company Registration (Pty) Ltd',
        'Business Name Reservation',
        'MOI Documents',
        'Share Certificates',
        'Company and Director Amendments',
        'CIPC Annual Returns',
        'Company Re-instatement',
        'Beneficial Ownership Registration'
      ]
    },
    compliance: {
      label: 'Tax, Compliance & Tender Readiness',
      services: [
        'B-BBEE Certificates and Affidavits',
        'SARS Tax Clearance Certificate / PIN',
        'Central Supplier Database (CSD) Registration and Reports',
        'CIDB Registration',
        'Business Plans',
        'Professional Company Profiles'
      ]
    },
    individual: {
      label: 'Individual, Labour & Licensing Services',
      services: [
        'PSIRA Applications and Renewals',
        'Home Affairs Online Bookings',
        'UIF Registrations',
        'Individual Tax Registration',
        'SARS eFiling Profile Assistance'
      ]
    },
    trade: {
      label: 'Trade, Equipment & Logistics',
      services: [
        'Building Renovations',
        'Electrical Installations and Maintenance',
        'Electrical Fault Finding',
        'Generator Hiring',
        'Local Delivery Services',
        'Goods and Document Transportation'
      ]
    }
  };

  /* ---------- Helpers ---------- */
  function $(selector, context) { return (context || document).querySelector(selector); }
  function $$(selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); }
  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function prefersReducedMotion() { return reduceMotionQuery.matches; }
  function waLink(message) { return WHATSAPP_BASE + '?text=' + encodeURIComponent(message); }
  function announce(message) {
    var region = $('#sr-announcer');
    if (!region) return;
    region.textContent = '';
    window.setTimeout(function () { region.textContent = message; }, 40);
  }

  /* ======================================================================
     1. Sticky Header, Active Navigation & Back-to-Top
     ====================================================================== */
  var header = $('#site-header');
  var navLinks = $$('.nav-link');
  var navSections = navLinks.map(function (link) {
    var id = link.getAttribute('href').slice(1);
    return { link: link, section: document.getElementById(id) };
  }).filter(function (item) { return item.section; });
  var backToTop = $('#back-to-top');
  var scrollTicking = false;

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateOnScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    header.classList.toggle('is-scrolled', y > 18);

    if (backToTop) {
      var showTop = y > 560;
      backToTop.classList.toggle('is-visible', showTop);
      backToTop.setAttribute('aria-hidden', String(!showTop));
      backToTop.tabIndex = showTop ? 0 : -1;
    }

    var offset = y + (window.innerWidth >= MOBILE_BREAKPOINT ? 150 : 118);
    var currentId = navSections.length ? navSections[0].section.id : 'home';
    navSections.forEach(function (item) {
      if (item.section.offsetTop <= offset) currentId = item.section.id;
    });
    setActiveNav(currentId);
    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      var brand = $('.site-header .brand');
      if (brand) window.setTimeout(function () { brand.focus({ preventScroll: true }); }, prefersReducedMotion() ? 0 : 500);
    });
  }

  /* ======================================================================
     2. Mobile Navigation
     ====================================================================== */
  var body = document.body;
  var primaryNav = $('#primary-nav');
  var navToggle = $('.nav-toggle');
  var navClose = $('.nav-close');
  var navOverlay = $('[data-nav-overlay]');
  var mainEl = $('#main');
  var footerEl = $('.site-footer');
  var floatingEls = $$('.whatsapp-float, #back-to-top');
  var lastFocused = null;

  function isMenuOpen() { return body.classList.contains('nav-open'); }

  function setBackgroundInert(state) {
    if (mainEl) mainEl.inert = state;
    if (footerEl) footerEl.inert = state;
    floatingEls.forEach(function (el) { el.inert = state; });
  }

  function openMenu() {
    if (isMenuOpen()) return;
    lastFocused = document.activeElement;
    body.classList.add('nav-open');
    primaryNav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation menu');
    setBackgroundInert(true);
    window.setTimeout(function () {
      if (navClose) navClose.focus();
    }, 80);
  }

  function closeMenu(returnFocus) {
    if (!isMenuOpen()) return;
    body.classList.remove('nav-open');
    primaryNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    setBackgroundInert(false);
    if (returnFocus !== false && lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      if (isMenuOpen()) closeMenu(); else openMenu();
    });
    if (navClose) navClose.addEventListener('click', function () { closeMenu(); });
    if (navOverlay) navOverlay.addEventListener('click', function () { closeMenu(); });
    $$('a', primaryNav).forEach(function (link) {
      link.addEventListener('click', function () { closeMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (!isMenuOpen()) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key === 'Tab') {
        var focusables = $$('a[href], button:not([disabled])', primaryNav).filter(function (el) {
          return el.offsetParent !== null;
        });
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= MOBILE_BREAKPOINT && isMenuOpen()) closeMenu(false);
    });
  }

  /* ======================================================================
     3. Scroll Reveal Animations
     ====================================================================== */
  var revealEls = $$('.reveal');
  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  if (typeof reduceMotionQuery.addEventListener === 'function') {
    reduceMotionQuery.addEventListener('change', function (event) {
      if (event.matches) revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    });
  }

  /* ======================================================================
     4. Service Category Filtering
     ====================================================================== */
  var filterTabs = $$('.filter-tab');
  var serviceCategories = $$('.service-category');
  var servicesGrid = $('#services-grid');
  var filterStatus = $('#filter-status');

  function applyFilter(filter) {
    if (filter !== 'all' && !SERVICE_CATALOG[filter]) filter = 'all';
    filterTabs.forEach(function (tab) {
      var active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });

    servicesGrid.classList.toggle('is-filtered', filter !== 'all');
    var visibleCount = 0;

    serviceCategories.forEach(function (card) {
      var match = filter === 'all' || card.dataset.category === filter;
      card.hidden = !match;
      card.classList.remove('is-entering');
      if (match) {
        visibleCount += $$('.service-item', card).length;
        card.classList.add('is-visible');
        if (!prefersReducedMotion()) {
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
      }
    });

    if (filter === 'all') {
      filterStatus.textContent = 'Showing all ' + visibleCount + ' services';
    } else {
      filterStatus.textContent = 'Showing ' + visibleCount + ' services in ' + SERVICE_CATALOG[filter].label;
    }
  }

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () { applyFilter(tab.dataset.filter); });
  });

  $$('[data-filter-link]').forEach(function (link) {
    link.addEventListener('click', function () { applyFilter(link.dataset.filterLink); });
  });

  serviceCategories.forEach(function (card) {
    card.addEventListener('animationend', function (event) {
      if (event.animationName === 'cardIn') card.classList.remove('is-entering');
    });
  });

  /* ======================================================================
     5. FAQ Accordion
     ====================================================================== */
  var accordionItems = $$('.accordion-item');
  function setAccordionItem(item, open) {
    var trigger = $('.accordion-trigger', item);
    var panel = $('.accordion-panel', item);
    if (!trigger || !panel) return;
    item.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      panel.removeAttribute('inert');
      panel.inert = false;
    } else {
      panel.setAttribute('inert', '');
      panel.inert = true;
    }
  }
  accordionItems.forEach(function (item) {
    setAccordionItem(item, item.classList.contains('is-open'));
    var trigger = $('.accordion-trigger', item);
    if (!trigger) return;
    trigger.addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      accordionItems.forEach(function (other) {
        setAccordionItem(other, other === item ? willOpen : false);
      });
    });
  });

  /* ======================================================================
     6. Live Operating Hours Status (SAST)
     ====================================================================== */
  var HOURS = {
    0: { open: 420, close: 600 },   // Sunday 07:00–10:00
    1: { open: 420, close: 1110 },  // Monday 07:00–18:30
    2: { open: 420, close: 1110 },  // Tuesday
    3: { open: 420, close: 1110 },  // Wednesday
    4: { open: 420, close: 1110 },  // Thursday
    5: { open: 420, close: 1020 },  // Friday 07:00–17:00
    6: { open: 450, close: 900 }    // Saturday 07:30–15:00
  };
  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var openStatusEl = $('#open-status');
  var hoursRows = $$('.hours-row');

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function formatMinutes(total) { return pad2(Math.floor(total / 60)) + ':' + pad2(total % 60); }
  function getSastDate() {
    var now = new Date();
    return new Date(now.getTime() + (now.getTimezoneOffset() + 120) * 60000);
  }

  function updateOpenStatus() {
    if (!openStatusEl) return;
    var sast = getSastDate();
    var day = sast.getDay();
    var minutes = sast.getHours() * 60 + sast.getMinutes();

    hoursRows.forEach(function (row) {
      var isToday = Number(row.dataset.day) === day;
      row.classList.toggle('is-today', isToday);
      var dt = row.querySelector('dt');
      var tag = row.querySelector('.today-tag');
      if (isToday && !tag && dt) {
        tag = document.createElement('span');
        tag.className = 'today-tag';
        tag.textContent = 'Today';
        dt.appendChild(document.createTextNode(' '));
        dt.appendChild(tag);
      } else if (!isToday && tag) {
        tag.remove();
      }
    });

    var today = HOURS[day];
    var status = 'closed';
    var text = '';

    if (minutes >= today.open && minutes < today.close) {
      status = 'open';
      text = 'Open now · closes ' + formatMinutes(today.close);
    } else if (minutes < today.open) {
      text = 'Closed · opens today at ' + formatMinutes(today.open);
    } else {
      for (var step = 1; step <= 7; step++) {
        var nextDay = (day + step) % 7;
        if (HOURS[nextDay]) {
          text = 'Closed · opens ' + DAY_NAMES[nextDay] + ' at ' + formatMinutes(HOURS[nextDay].open);
          break;
        }
      }
    }

    openStatusEl.textContent = text;
    openStatusEl.classList.toggle('is-open', status === 'open');
    openStatusEl.classList.toggle('is-closed', status === 'closed');
  }
  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);

  /* ======================================================================
     7. Dynamic Enquiry Form + WhatsApp Submission
     ====================================================================== */
  var form = $('#enquiry-form');
  var enquiryCard = $('#enquiry');
  var formResult = $('#form-result');
  var categorySelect = $('#category');
  var serviceSelect = $('#service');
  var serviceHint = $('#service-hint');
  var messageInput = $('#message');
  var messageCount = $('#message-count');

  function populateServices(category, selectedService) {
    serviceSelect.innerHTML = '';
    var placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.disabled = true;
    placeholder.selected = true;

    if (!category || !SERVICE_CATALOG[category]) {
      placeholder.textContent = 'Select a category first';
      serviceSelect.appendChild(placeholder);
      serviceSelect.disabled = true;
      serviceHint.textContent = 'Choose a category above to see the available services.';
      return;
    }

    placeholder.textContent = 'Select a specific service';
    serviceSelect.appendChild(placeholder);

    var generalOption = document.createElement('option');
    generalOption.value = GENERAL_ENQUIRY;
    generalOption.textContent = GENERAL_ENQUIRY;
    serviceSelect.appendChild(generalOption);

    SERVICE_CATALOG[category].services.forEach(function (name) {
      var option = document.createElement('option');
      option.value = name;
      option.textContent = name;
      serviceSelect.appendChild(option);
    });

    serviceSelect.disabled = false;
    serviceHint.textContent = SERVICE_CATALOG[category].services.length + ' services available in this category. Choose the closest match.';
    if (selectedService) serviceSelect.value = selectedService;
  }

  var fieldConfig = {
    fullName: {
      input: $('#full-name'), error: $('#full-name-error'),
      validate: function (value) {
        var v = value.trim();
        if (!v) return 'Please enter your full name.';
        if (v.length < 2) return 'Please enter at least 2 characters for your name.';
        return '';
      }
    },
    phone: {
      input: $('#phone'), error: $('#phone-error'),
      validate: function (value) {
        var v = value.trim();
        if (!v) return 'Please enter your phone number.';
        var digits = v.replace(/\D/g, '');
        if (!/^\+?[0-9\s\-()]+$/.test(v) || digits.length < 9 || digits.length > 13) {
          return 'Enter a valid phone number, e.g. 073 951 6254.';
        }
        return '';
      }
    },
    email: {
      input: $('#email'), error: $('#email-error'),
      validate: function (value) {
        var v = value.trim();
        if (!v) return '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email address, e.g. name@example.com.';
        return '';
      }
    },
    category: {
      input: categorySelect, error: $('#category-error'),
      validate: function (value) {
        return SERVICE_CATALOG[value] ? '' : 'Please select a service category.';
      }
    },
    service: {
      input: serviceSelect, error: $('#service-error'),
      validate: function (value) {
        if (!categorySelect.value) return 'Please select a service category first.';
        return value ? '' : 'Please select a specific service, or choose “General enquiry”.';
      }
    },
    message: {
      input: messageInput, error: $('#message-error'),
      validate: function (value) {
        var v = value.trim();
        if (!v) return 'Please enter a short message about your request.';
        if (v.length < 10) return 'Please add a little more detail (at least 10 characters).';
        if (v.length > 600) return 'Please keep your message under 600 characters.';
        return '';
      }
    }
  };

  Object.keys(fieldConfig).forEach(function (key) {
    var cfg = fieldConfig[key];
    cfg.field = cfg.input ? cfg.input.closest('.form-field') : null;
  });

  function setFieldError(key, message) {
    var cfg = fieldConfig[key];
    if (!cfg || !cfg.field) return;
    var hasError = Boolean(message);
    cfg.field.classList.toggle('has-error', hasError);
    cfg.input.setAttribute('aria-invalid', String(hasError));
    cfg.error.textContent = message;
  }

  function validateField(key) {
    var cfg = fieldConfig[key];
    if (!cfg || !cfg.input) return true;
    var message = cfg.validate(cfg.input.value);
    setFieldError(key, message);
    return !message;
  }

  Object.keys(fieldConfig).forEach(function (key) {
    var cfg = fieldConfig[key];
    if (!cfg.input) return;
    var eventName = cfg.input.tagName === 'SELECT' ? 'change' : 'input';
    cfg.input.addEventListener(eventName, function () {
      if (cfg.field && cfg.field.classList.contains('has-error')) validateField(key);
    });
  });

  categorySelect.addEventListener('change', function () {
    populateServices(categorySelect.value);
    setFieldError('category', '');
    setFieldError('service', '');
  });

  function updateMessageCount() {
    var length = messageInput.value.length;
    messageCount.textContent = length + ' / 600';
    messageCount.classList.toggle('is-near', length >= 520 && length < 600);
    messageCount.classList.toggle('is-full', length >= 600);
  }
  messageInput.addEventListener('input', updateMessageCount);
  updateMessageCount();

  function prefillEnquiry(category, service) {
    if (!SERVICE_CATALOG[category]) return;
    categorySelect.value = category;
    populateServices(category, service || GENERAL_ENQUIRY);
    setFieldError('category', '');
    setFieldError('service', '');

    enquiryCard.classList.remove('is-highlighted');
    void enquiryCard.offsetWidth;
    enquiryCard.classList.add('is-highlighted');

    var chosenLabel = service && service !== GENERAL_ENQUIRY ? service : SERVICE_CATALOG[category].label;
    announce(chosenLabel + ' selected in the enquiry form. Complete your details to continue.');

    enquiryCard.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(function () {
      if (fieldConfig.fullName.input) fieldConfig.fullName.input.focus({ preventScroll: true });
    }, prefersReducedMotion() ? 0 : 650);
  }

  $$('.service-enquire').forEach(function (button) {
    button.addEventListener('click', function () {
      prefillEnquiry(button.dataset.category, button.dataset.service);
    });
  });
  $$('.cat-cta').forEach(function (button) {
    button.addEventListener('click', function () {
      prefillEnquiry(button.dataset.category, GENERAL_ENQUIRY);
    });
  });

  function showFormResult(waUrl, previewText, opened) {
    formResult.innerHTML =
      '<h4><svg class="icon" aria-hidden="true"><use href="#i-check-circle"></use></svg>Your WhatsApp enquiry is ready</h4>' +
      '<p class="result-lead"></p>' +
      '<a class="btn btn-whatsapp" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-whatsapp"></use></svg>Open WhatsApp again</a>' +
      '<details><summary>Preview your message</summary><pre></pre></details>' +
      '<p class="result-note">Submitting an enquiry does not automatically confirm an appointment. Press send in WhatsApp to deliver your message; our team will confirm the next steps with you.</p>';

    var lead = formResult.querySelector('.result-lead');
    lead.textContent = opened
      ? 'WhatsApp has opened in a new tab with your enquiry ready to send. If it did not open, use the button below.'
      : 'Your enquiry has been prepared. Tap the button below to open WhatsApp, review the message and press send.';

    formResult.querySelector('a.btn').href = waUrl;
    formResult.querySelector('pre').textContent = previewText;
    formResult.hidden = false;
    formResult.focus({ preventScroll: true });
    formResult.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    announce('Your WhatsApp enquiry is ready. Open WhatsApp and press send to deliver your message.');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var invalidKey = null;
    Object.keys(fieldConfig).forEach(function (key) {
      var valid = validateField(key);
      if (!valid && !invalidKey) invalidKey = key;
    });

    if (invalidKey) {
      var invalidInput = fieldConfig[invalidKey].input;
      if (invalidInput) invalidInput.focus();
      announce('Please check the highlighted fields in the enquiry form.');
      return;
    }

    var name = fieldConfig.fullName.input.value.trim();
    var phone = fieldConfig.phone.input.value.trim();
    var email = fieldConfig.email.input.value.trim();
    var categoryKey = categorySelect.value;
    var categoryLabel = SERVICE_CATALOG[categoryKey].label;
    var service = serviceSelect.value;
    var message = messageInput.value.trim();

    var lines = [
      'Hello Kapatech Services,',
      '',
      'I would like to make an enquiry.',
      '',
      '*Full Name:* ' + name,
      '*Phone Number:* ' + phone,
      '*Email Address:* ' + (email || 'Not provided'),
      '*Service Category:* ' + categoryLabel,
      '*Specific Service:* ' + service,
      '*Message:* ' + message,
      '',
      'Sent from the Kapatech Services website.'
    ];
    var previewText = lines.join('\n');
    var waUrl = waLink(previewText);

    var newWindow = null;
    try {
      newWindow = window.open(waUrl, '_blank');
      if (newWindow) newWindow.opener = null;
    } catch (error) {
      newWindow = null;
    }

    showFormResult(waUrl, previewText, Boolean(newWindow));
  });
})();
