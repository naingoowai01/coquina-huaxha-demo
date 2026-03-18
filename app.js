/* ==========================================================
   Coquina Hua Xha — App JS
   Bilingual toggle, dark mode, scroll reveal, header behavior
   ========================================================== */

(function () {
  'use strict';

  // ── i18n Translations ──
  const translations = {
    es: {
      'nav.about': 'Nosotros',
      'nav.menu': 'Menú',
      'nav.location': 'Ubicación',
      'nav.reserve': 'Reservar',
      'hero.reviews': 'reseñas',
      'hero.subtitle': 'Cocina Oaxaqueña Contemporánea',
      'hero.cta': 'Reservar Mesa',
      'hero.cta2': 'Ver Menú',
      'about.label': 'Nuestra Esencia',
      'about.title': 'Donde lo colonial abraza lo contemporáneo',
      'about.lead': 'Cocina de autor oaxaqueña en el corazón del Andador Macedonio Alcalá.',
      'about.body': 'Coquina Hua Xha nace de la fusión entre la herencia culinaria oaxaqueña y una visión contemporánea. En el marco de un edificio colonial sobre la emblemática calle de Alcalá, nuestros platillos reinterpretan los sabores ancestrales con técnicas modernas. Cada ingrediente proviene de productores locales: el pulpo del Pacífico oaxaqueño, los chiles de la Sierra Sur y los mezcales de los pueblos magueyeros. Aquí, la tradición no se preserva — se transforma.',
      'menu.label': 'Nuestra Carta',
      'menu.title': 'Platillos Destacados',
      'menu.ceviche.name': 'Ceviche Oaxaqueño',
      'menu.ceviche.desc': 'Pescado del día curado en cítricos con chile pasilla oaxaqueño, mango, aguacate y tostada de maíz criollo.',
      'menu.ceviche.tag': '🌊 Del Pacífico Oaxaqueño',
      'menu.pulpo.name': 'Pulpo al Carbón',
      'menu.pulpo.desc': 'Pulpo a las brasas con puré de frijol negro, chimichurri de hierba santa, chiles toreados y reducción de mezcal.',
      'menu.pulpo.tag': '★ Especialidad de la Casa',
      'menu.enfrijoladas.name': 'Enfrijoladas Contemporáneas',
      'menu.enfrijoladas.desc': 'Tortillas de maíz bañadas en crema de frijol negro, rellenas de requesón de rancho, chapulines crujientes y salsa macha.',
      'menu.costilla.name': 'Costilla en Mole Coloradito',
      'menu.costilla.desc': 'Costilla de cerdo confitada 8 horas, bañada en nuestro mole coloradito artesanal, con arroz negro y plátano macho.',
      'menu.mezcal.name': 'Mezcal Craft Cocktails',
      'menu.mezcal.desc': 'Cócteles de autor elaborados con mezcales artesanales de la región: Oaxaca Sunset, Hierba Santa Sour y Madrecuixe Negroni.',
      'menu.mezcal.tag': '🌵 Mezcales de Autor',
      'location.label': 'Encuéntranos',
      'location.title': 'Visítanos',
      'location.address.label': 'Dirección',
      'location.hours.label': 'Horario',
      'location.hours.text': 'Todos los días · Hasta las 11:00 PM',
      'location.facebook.label': 'Facebook',
      'location.rating.label': 'Calificación',
      'location.rating.reviews': 'reseñas',
    },
    en: {
      'nav.about': 'About',
      'nav.menu': 'Menu',
      'nav.location': 'Location',
      'nav.reserve': 'Reserve',
      'hero.reviews': 'reviews',
      'hero.subtitle': 'Contemporary Oaxacan Cuisine',
      'hero.cta': 'Reserve a Table',
      'hero.cta2': 'View Menu',
      'about.label': 'Our Essence',
      'about.title': 'Where colonial meets contemporary',
      'about.lead': 'Signature Oaxacan cuisine in the heart of Andador Macedonio Alcalá.',
      'about.body': 'Coquina Hua Xha is born from the fusion of Oaxacan culinary heritage and a contemporary vision. Set within a colonial building on the iconic Alcalá pedestrian street, our dishes reinterpret ancestral flavors with modern techniques. Every ingredient comes from local producers: octopus from the Oaxacan Pacific, chiles from the Sierra Sur, and mezcals from the agave villages. Here, tradition isn\'t preserved — it\'s transformed.',
      'menu.label': 'Our Menu',
      'menu.title': 'Featured Dishes',
      'menu.ceviche.name': 'Oaxacan Ceviche',
      'menu.ceviche.desc': 'Catch of the day cured in citrus with Oaxacan pasilla chile, mango, avocado, and heirloom corn tostada.',
      'menu.ceviche.tag': '🌊 From the Oaxacan Pacific',
      'menu.pulpo.name': 'Charcoal-Grilled Octopus',
      'menu.pulpo.desc': 'Fire-grilled octopus with black bean purée, hierba santa chimichurri, blistered chiles, and mezcal reduction.',
      'menu.pulpo.tag': '★ House Specialty',
      'menu.enfrijoladas.name': 'Contemporary Enfrijoladas',
      'menu.enfrijoladas.desc': 'Corn tortillas bathed in black bean cream, filled with ranch ricotta, crispy chapulines, and salsa macha.',
      'menu.costilla.name': 'Pork Ribs in Mole Coloradito',
      'menu.costilla.desc': 'Pork ribs slow-cooked for 8 hours, bathed in our artisanal mole coloradito, with black rice and fried plantain.',
      'menu.mezcal.name': 'Mezcal Craft Cocktails',
      'menu.mezcal.desc': 'Signature cocktails crafted with artisanal regional mezcals: Oaxaca Sunset, Hierba Santa Sour, and Madrecuixe Negroni.',
      'menu.mezcal.tag': '🌵 Signature Mezcal Cocktails',
      'location.label': 'Find Us',
      'location.title': 'Visit Us',
      'location.address.label': 'Address',
      'location.hours.label': 'Hours',
      'location.hours.text': 'Every day · Until 11:00 PM',
      'location.facebook.label': 'Facebook',
      'location.rating.label': 'Rating',
      'location.rating.reviews': 'reviews',
    }
  };

  let currentLang = 'es';

  function setLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    // Update toggle buttons
    var esBtn = document.getElementById('lang-es');
    var enBtn = document.getElementById('lang-en');
    if (esBtn && enBtn) {
      esBtn.classList.toggle('lang-toggle__btn--active', lang === 'es');
      enBtn.classList.toggle('lang-toggle__btn--active', lang === 'en');
      esBtn.setAttribute('aria-checked', lang === 'es' ? 'true' : 'false');
      enBtn.setAttribute('aria-checked', lang === 'en' ? 'true' : 'false');
    }
  }

  // ── Language Toggle ──
  var esBtn = document.getElementById('lang-es');
  var enBtn = document.getElementById('lang-en');
  if (esBtn) esBtn.addEventListener('click', function () { setLanguage('es'); });
  if (enBtn) enBtn.addEventListener('click', function () { setLanguage('en'); });

  // ── Dark Mode Toggle ──
  (function () {
    var toggle = document.querySelector('[data-theme-toggle]');
    var root = document.documentElement;
    var theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    root.setAttribute('data-theme', theme);

    function updateIcon() {
      if (!toggle) return;
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      toggle.innerHTML = theme === 'dark'
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }

    updateIcon();

    if (toggle) {
      toggle.addEventListener('click', function () {
        theme = theme === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', theme);
        updateIcon();
      });
    }
  })();

  // ── Header Scroll Behavior ──
  (function () {
    var header = document.getElementById('header');
    var lastScroll = 0;
    if (!header) return;

    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y > 60) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
      lastScroll = y;
    }, { passive: true });
  })();

  // ── Mobile Nav ──
  (function () {
    var btn = document.getElementById('menu-btn');
    var nav = document.getElementById('mobile-nav');
    if (!btn || !nav) return;

    var isOpen = false;

    function toggleNav() {
      isOpen = !isOpen;
      nav.classList.toggle('mobile-nav--open', isOpen);
      nav.setAttribute('aria-hidden', !isOpen);
      btn.setAttribute('aria-expanded', isOpen);
      btn.innerHTML = isOpen
        ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
        : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
    }

    btn.addEventListener('click', toggleNav);

    // Close mobile nav when a link is clicked
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (isOpen) toggleNav();
      });
    });
  })();

  // ── Scroll Reveal (IntersectionObserver) ──
  (function () {
    var reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    // Check for prefers-reduced-motion
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveals.forEach(function (el) { el.classList.add('reveal--visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(function (el) { observer.observe(el); });
  })();

})();
