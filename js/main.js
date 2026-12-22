/* ==========================================================================
   MAIN.JS — Navegación, ?ref= Inteligente, Galería Modal, Animaciones 60fps y UX
   ========================================================================== */

'use strict';

(() => {
  /* ------------------------------------------------------------------------
     Utilidades Seguras y Detección de Preferencias
     ------------------------------------------------------------------------ */
  const escapeHTML = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Notificación Flotante (Toast)
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  const showToast = (message) => {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.add('is-visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  };

  /* ------------------------------------------------------------------------
     Placeholders Visuales SVG con Micro-animaciones
     ------------------------------------------------------------------------ */
  const getPlaceholderSVG = (type) => {
    const illustrations = {
      ats: `
        <svg class="project-placeholder__svg" viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="210" height="122" rx="8" fill="#0B1120" stroke="#1E293B" stroke-width="1.5"/>
          <rect x="28" y="28" width="76" height="8" rx="4" fill="#38BDF8" fill-opacity="0.8"/>
          <rect x="28" y="46" width="180" height="22" rx="5" fill="#111827" stroke="#1E293B"/>
          <circle class="svg-pulse" cx="40" cy="57" r="5" fill="#10B981"/>
          <rect x="52" y="54" width="84" height="6" rx="3" fill="#CBD5E1"/>
          <rect x="166" y="52" width="32" height="10" rx="4" fill="#38BDF8" fill-opacity="0.2"/>
          <rect x="28" y="74" width="180" height="22" rx="5" fill="#111827" stroke="#1E293B"/>
          <circle class="svg-pulse--delay" cx="40" cy="85" r="5" fill="#38BDF8"/>
          <rect x="52" y="82" width="96" height="6" rx="3" fill="#94A3B8"/>
          <rect x="166" y="80" width="32" height="10" rx="4" fill="#10B981" fill-opacity="0.2"/>
          <rect x="28" y="102" width="180" height="22" rx="5" fill="#111827" stroke="#1E293B"/>
          <circle cx="40" cy="113" r="5" fill="#F59E0B"/>
          <rect x="52" y="110" width="70" height="6" rx="3" fill="#94A3B8"/>
          <rect x="238" y="22" width="108" height="108" rx="8" fill="#111827" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.5"/>
          <rect x="254" y="38" width="42" height="14" rx="3" fill="#38BDF8" fill-opacity="0.18"/>
          <text x="261" y="48" fill="#38BDF8" font-family="monospace" font-size="9" font-weight="700">PDF</text>
          <rect x="254" y="62" width="76" height="5" rx="2.5" fill="#CBD5E1"/>
          <rect x="254" y="73" width="64" height="5" rx="2.5" fill="#64748B"/>
          <rect x="254" y="84" width="70" height="5" rx="2.5" fill="#64748B"/>
          <path class="svg-signature" d="M256 108 C268 100, 276 114, 290 104 C298 98, 306 110, 322 103" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
        </svg>`,
      dental: `
        <svg class="project-placeholder__svg" viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="332" height="122" rx="8" fill="#0B1120" stroke="#1E293B" stroke-width="1.5"/>
          <rect x="28" y="28" width="105" height="94" rx="6" fill="#111827" stroke="#1E293B"/>
          <rect x="38" y="40" width="58" height="7" rx="3.5" fill="#38BDF8"/>
          <rect x="38" y="56" width="84" height="14" rx="4" fill="#172033"/>
          <rect x="38" y="76" width="84" height="14" rx="4" fill="#172033"/>
          <rect class="svg-pulse" x="38" y="96" width="62" height="14" rx="4" fill="#10B981" fill-opacity="0.26"/>
          <rect x="146" y="28" width="186" height="94" rx="6" fill="#111827" stroke="#38BDF8" stroke-opacity="0.35"/>
          <text x="158" y="45" fill="#94A3B8" font-family="monospace" font-size="8">ODONTOGRAMA DIGITAL · RLS</text>
          <g stroke="#38BDF8" stroke-width="1.4" fill="#0B1120">
            <rect x="160" y="58" width="18" height="22" rx="5"/>
            <rect class="svg-pulse" x="184" y="58" width="18" height="22" rx="5" fill="#38BDF8" fill-opacity="0.32"/>
            <rect x="208" y="58" width="18" height="22" rx="5"/>
            <rect x="232" y="58" width="18" height="22" rx="5"/>
            <rect class="svg-pulse--delay" x="256" y="58" width="18" height="22" rx="5" stroke="#10B981" fill="#10B981" fill-opacity="0.28"/>
            <rect x="280" y="58" width="18" height="22" rx="5"/>
            <rect x="304" y="58" width="14" height="22" rx="5"/>
          </g>
          <g stroke="#64748B" stroke-width="1.2" fill="#0B1120">
            <rect x="160" y="88" width="18" height="20" rx="5"/>
            <rect x="184" y="88" width="18" height="20" rx="5"/>
            <rect class="svg-pulse--delay" x="208" y="88" width="18" height="20" rx="5" stroke="#38BDF8" fill="#38BDF8" fill-opacity="0.24"/>
            <rect x="232" y="88" width="18" height="20" rx="5"/>
            <rect x="256" y="88" width="18" height="20" rx="5"/>
            <rect x="280" y="88" width="18" height="20" rx="5"/>
            <rect x="304" y="88" width="14" height="20" rx="5"/>
          </g>
        </svg>`,
      pos: `
        <svg class="project-placeholder__svg" viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="14" y="14" width="204" height="122" rx="8" fill="#0B1120" stroke="#1E293B" stroke-width="1.5"/>
          <rect x="28" y="28" width="88" height="8" rx="4" fill="#38BDF8"/>
          <rect x="28" y="46" width="54" height="34" rx="5" fill="#111827" stroke="#1E293B"/>
          <rect class="svg-pulse--delay" x="90" y="46" width="54" height="34" rx="5" fill="#111827" stroke="#38BDF8" stroke-opacity="0.6"/>
          <rect x="152" y="46" width="52" height="34" rx="5" fill="#111827" stroke="#1E293B"/>
          <rect x="28" y="92" width="176" height="30" rx="6" fill="#172033"/>
          <rect x="38" y="103" width="68" height="8" rx="4" fill="#CBD5E1"/>
          <rect class="svg-pulse" x="148" y="100" width="46" height="14" rx="4" fill="#10B981" fill-opacity="0.88"/>
          <rect x="232" y="18" width="114" height="114" rx="8" fill="#111827" stroke="#10B981" stroke-opacity="0.45" stroke-width="1.5"/>
          <rect class="svg-pulse" x="246" y="32" width="86" height="16" rx="4" fill="#10B981" fill-opacity="0.2"/>
          <text x="255" y="43" fill="#34D399" font-family="monospace" font-size="8.5" font-weight="700">CPE SUNAT OK</text>
          <rect x="246" y="58" width="86" height="5" rx="2.5" fill="#CBD5E1"/>
          <rect x="246" y="70" width="60" height="5" rx="2.5" fill="#64748B"/>
          <rect x="246" y="82" width="74" height="5" rx="2.5" fill="#64748B"/>
          <line x1="246" y1="98" x2="332" y2="98" stroke="#1E293B" stroke-dasharray="3 3"/>
          <rect x="246" y="108" width="42" height="8" rx="3" fill="#38BDF8"/>
          <rect x="302" y="108" width="30" height="8" rx="3" fill="#F8FAFC"/>
        </svg>`
    };

    return illustrations[type] || illustrations.ats;
  };

  const getProjectCaptures = (project) => {
    const list = [];
    if (project.image && project.image.trim() !== '') {
      list.push(project.image.trim());
    }
    if (Array.isArray(project.gallery)) {
      project.gallery.forEach((src) => {
        if (src && src.trim() !== '' && !list.includes(src.trim())) {
          list.push(src.trim());
        }
      });
    }
    return list;
  };

  const renderProjectMedia = (project, activeSrc = '') => {
    const captures = getProjectCaptures(project);
    const chosenSrc = activeSrc || captures[0] || '';

    if (chosenSrc !== '') {
      return `
        <img
          src="${escapeHTML(chosenSrc)}"
          alt="${escapeHTML(project.imageAlt || project.title)}"
          class="project-card__img"
          id="modal-active-image"
          loading="lazy"
          decoding="async"
        />
      `;
    }

    return `
      <div class="project-placeholder">
        <div class="project-placeholder__top">
          <div class="window-dots" aria-hidden="true">
            <span class="window-dot window-dot--red"></span>
            <span class="window-dot window-dot--amber"></span>
            <span class="window-dot window-dot--green"></span>
          </div>
          <span class="project-placeholder__badge">${escapeHTML(project.placeholderBadge)}</span>
        </div>
        ${getPlaceholderSVG(project.placeholderType)}
      </div>
    `;
  };

  /* ------------------------------------------------------------------------
     1. NAVEGACIÓN FIJA, BARRA DE PROGRESO, WHATSAPP FLOTANTE Y SCROLL SPY
     ------------------------------------------------------------------------ */
  const initNavigation = () => {
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const whatsappFloat = document.getElementById('whatsapp-float');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.navbar__link');
    const sections = document.querySelectorAll('main section[id]');

    const closeMobileMenu = () => {
      if (!navToggle || !navMenu) return;
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      navMenu.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    };

    const toggleMobileMenu = () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileMenu();
      } else {
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.setAttribute('aria-label', 'Cerrar menú de navegación');
        navMenu.classList.add('is-open');
        document.body.classList.add('nav-open');
      }
    };

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', toggleMobileMenu);

      navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
          closeMobileMenu();
          navToggle.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('is-open')) {
          closeMobileMenu();
        }
      });
    }

    let scrollTicking = false;
    const updateOnScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;

      if (navbar) {
        navbar.classList.toggle('navbar--scrolled', scrollTop > 24);
      }

      if (whatsappFloat) {
        whatsappFloat.classList.toggle('is-visible', scrollTop > 320);
      }

      if (scrollProgress) {
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
        scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      scrollTicking = false;
    };

    const handleScroll = () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateOnScroll);
        scrollTicking = true;
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Scroll Spy con IntersectionObserver
    if ('IntersectionObserver' in window && sections.length > 0) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                const isMatch = link.getAttribute('href') === `#${activeId}`;
                link.classList.toggle('is-active', isMatch);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      sections.forEach((section) => spyObserver.observe(section));
    }
  };

  /* ------------------------------------------------------------------------
     2. ANIMACIONES EN CASCADA AL HACER SCROLL (STAGGER + REVEAL)
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  const assignStaggerDelays = (root = document) => {
    const groups = root.querySelectorAll('[data-stagger-group]');
    groups.forEach((group) => {
      const items = group.querySelectorAll('.reveal');
      items.forEach((item, index) => {
        item.style.setProperty('--stagger-delay', `${index * 95}ms`);
      });
    });
  };

  const observeRevealElements = (root = document) => {
    assignStaggerDelays(root);
    const elements = root.querySelectorAll('.reveal:not(.is-visible)');

    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
    }

    elements.forEach((el) => revealObserver.observe(el));
  };

  /* ------------------------------------------------------------------------
     3. EFECTO TYPEWRITER EN HERO + SPOTLIGHT Y PANEL 3D INTERACTIVO
     ------------------------------------------------------------------------ */
  const initHeroTypewriter = () => {
    const target = document.getElementById('hero-typewriter');
    if (!target || prefersReducedMotion()) return;

    const phrases = [
      'Desarrollador Full-Stack & Ciberseguridad',
      'Sistemas de Gestión, POS & Facturación SUNAT',
      'Plugins Empresariales PHP 8.x & Bases de Datos',
      'Arquitecturas Web Seguras & Servidores Linux'
    ];

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = false;

    const tick = () => {
      const currentPhrase = phrases[phraseIndex];

      if (!isDeleting) {
        charIndex++;
        target.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex === currentPhrase.length) {
          isDeleting = true;
          setTimeout(tick, 2700);
          return;
        }
        setTimeout(tick, 46);
      } else {
        charIndex--;
        target.textContent = currentPhrase.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, 260);
          return;
        }
        setTimeout(tick, 24);
      }
    };

    setTimeout(() => {
      isDeleting = true;
      tick();
    }, 3200);
  };

  const initSpotlightAndTilt = () => {
    if (prefersReducedMotion()) return;
    const hasFinePointer =
      window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) return;

    let pointerFrame = null;
    document.addEventListener(
      'pointermove',
      (event) => {
        const card = event.target.closest('.spotlight-card');
        if (!card) return;

        if (pointerFrame) cancelAnimationFrame(pointerFrame);
        pointerFrame = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);
        });
      },
      { passive: true }
    );

    const heroPanel = document.getElementById('hero-tilt-panel');
    if (heroPanel) {
      heroPanel.addEventListener(
        'pointermove',
        (event) => {
          const rect = heroPanel.getBoundingClientRect();
          const normX = (event.clientX - rect.left) / rect.width - 0.5;
          const normY = (event.clientY - rect.top) / rect.height - 0.5;
          const rotateY = (normX * 7).toFixed(2);
          const rotateX = (-normY * 7).toFixed(2);

          heroPanel.style.setProperty('--tilt-x', `${rotateX}deg`);
          heroPanel.style.setProperty('--tilt-y', `${rotateY}deg`);
        },
        { passive: true }
      );

      heroPanel.addEventListener('pointerleave', () => {
        heroPanel.style.setProperty('--tilt-x', '0deg');
        heroPanel.style.setProperty('--tilt-y', '0deg');
      });
    }
  };

  /* ------------------------------------------------------------------------
     4. PROYECTOS DINÁMICOS, GALERÍA MODAL Y DETECCIÓN INTELIGENTE ?REF=
     ------------------------------------------------------------------------ */
  const initProjectsAndModal = () => {
    const filtersContainer = document.getElementById('project-filters');
    const projectsGrid = document.getElementById('projects-grid');
    const modalBackdrop = document.getElementById('case-modal-backdrop');
    const modalContent = document.getElementById('case-modal-content');
    const refBanner = document.getElementById('ref-banner');

    if (!projectsGrid || typeof PORTFOLIO_PROJECTS === 'undefined') return;

    let activeCategory = 'all';
    let lastFocusedTrigger = null;

    const prefillQuoteMessage = (projectTitle) => {
      const messageField = document.getElementById('message');
      if (messageField && !messageField.value.trim()) {
        messageField.value = `Hola César, vi el sistema "${projectTitle}" y me gustaría conversar sobre una solución similar para nuestra operación.`;
      }
    };

    const renderFilters = () => {
      if (!filtersContainer || typeof PORTFOLIO_CATEGORIES === 'undefined') return;

      filtersContainer.innerHTML = PORTFOLIO_CATEGORIES.map(
        (cat) => `
          <button
            type="button"
            class="filter-btn ${cat.id === activeCategory ? 'is-active' : ''}"
            data-filter="${escapeHTML(cat.id)}"
            aria-pressed="${cat.id === activeCategory ? 'true' : 'false'}"
          >
            ${escapeHTML(cat.label)}
          </button>
        `
      ).join('');
    };

    const renderProjects = (isFilterAction = false) => {
      const filtered =
        activeCategory === 'all'
          ? PORTFOLIO_PROJECTS
          : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

      projectsGrid.innerHTML = filtered
        .map((project, index) => {
          const animClass = isFilterAction ? 'is-filtering-in' : 'reveal';
          const delayVar = isFilterAction
            ? `--card-delay: ${index * 85}ms;`
            : `--stagger-delay: ${index * 110}ms;`;

          return `
            <article class="project-card spotlight-card ${animClass}" style="${delayVar}">
              <div class="project-card__media">
                ${renderProjectMedia(project)}
              </div>
              <div class="project-card__body">
                <div class="project-card__meta">
                  <span class="project-card__category">${escapeHTML(project.categoryLabel)}</span>
                  <span class="project-card__year">${escapeHTML(project.status)}</span>
                </div>
                <h3 class="project-card__title">${escapeHTML(project.title)}</h3>
                <p class="project-card__summary">${escapeHTML(project.summary)}</p>
                <ul class="project-card__tags" aria-label="Tecnologías empleadas en ${escapeHTML(project.title)}">
                  ${project.tags
                    .map((tag) => `<li><span class="tech-tag">${escapeHTML(tag)}</span></li>`)
                    .join('')}
                </ul>
                <div class="project-card__footer">
                  <button
                    type="button"
                    class="btn btn--ghost btn--sm btn--full js-open-case"
                    data-project-id="${escapeHTML(project.id)}"
                    aria-haspopup="dialog"
                  >
                    <span>Ver caso de estudio</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      if (!isFilterAction) {
        observeRevealElements(projectsGrid);
      }
    };

    // Abrir Modal con Métricas Cuantificables y Galería Multi-Captura
    const openModal = (projectId, triggerElement) => {
      if (!modalBackdrop || !modalContent) return;
      const project = PORTFOLIO_PROJECTS.find((item) => item.id === projectId);
      if (!project) return;

      lastFocusedTrigger = triggerElement || document.activeElement;
      const captures = getProjectCaptures(project);

      const galleryThumbsHTML =
        captures.length > 1
          ? `
            <div class="modal__gallery-thumbs" role="tablist" aria-label="Capturas del proyecto">
              ${captures
                .map(
                  (src, idx) => `
                    <button
                      type="button"
                      class="modal__thumb ${idx === 0 ? 'is-active' : ''} js-modal-thumb"
                      data-src="${escapeHTML(src)}"
                      aria-label="Ver captura ${idx + 1}"
                    >
                      <img src="${escapeHTML(src)}" alt="" loading="lazy" />
                    </button>
                  `
                )
                .join('')}
            </div>
          `
          : '';

      const kpisHTML =
        Array.isArray(project.metrics) && project.metrics.length > 0
          ? `
            <div class="modal__kpis">
              ${project.metrics
                .map(
                  (kpi) => `
                    <div class="modal__kpi">
                      <span class="modal__kpi-value">${escapeHTML(kpi.value)}</span>
                      <span class="modal__kpi-label">${escapeHTML(kpi.label)}</span>
                    </div>
                  `
                )
                .join('')}
            </div>
          `
          : '';

      const liveLinkButton =
        project.liveUrl && project.liveUrl.trim() !== ''
          ? `
            <a
              href="${escapeHTML(project.liveUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--secondary btn--sm"
            >
              <span>Visitar proyecto</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 3h7v7m0-7L10 14M5 5H3v16h16v-2" />
              </svg>
            </a>
          `
          : '';

      modalContent.innerHTML = `
        <div class="modal__header">
          <div>
            <p class="modal__eyebrow">${escapeHTML(project.categoryLabel)}</p>
            <h3 id="modal-project-title" class="modal__title">${escapeHTML(project.title)}</h3>
          </div>
          <button
            type="button"
            class="modal__close js-close-modal"
            aria-label="Cerrar caso de estudio"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="modal__body">
          <div class="modal__media" id="modal-media-stage">
            ${renderProjectMedia(project)}
          </div>
          ${galleryThumbsHTML}
          ${kpisHTML}

          <div class="modal__meta-bar">
            <div>
              <span class="modal__meta-label">Rol Técnico</span>
              <span class="modal__meta-value">${escapeHTML(project.role)}</span>
            </div>
            <div>
              <span class="modal__meta-label">Sector</span>
              <span class="modal__meta-value">${escapeHTML(project.sector)}</span>
            </div>
            <div>
              <span class="modal__meta-label">Estado</span>
              <span class="modal__meta-value">${escapeHTML(project.status)}</span>
            </div>
          </div>

          <div class="case-grid">
            <div class="case-block">
              <h4 class="case-block__title">01 · El Reto</h4>
              <p class="case-block__text">${escapeHTML(project.caseStudy.challenge)}</p>
            </div>

            <div class="case-block">
              <h4 class="case-block__title">02 · La Solución</h4>
              <p class="case-block__text">${escapeHTML(project.caseStudy.solution)}</p>
            </div>

            <div class="case-block case-block--full">
              <h4 class="case-block__title">03 · Stack e Infraestructura</h4>
              <div class="modal__tags">
                ${project.tags
                  .map((tag) => `<span class="tech-tag tech-tag--accent">${escapeHTML(tag)}</span>`)
                  .join('')}
              </div>
            </div>

            <div class="case-block case-block--full">
              <h4 class="case-block__title">04 · Resultados e Impacto</h4>
              <ul class="case-results">
                ${project.caseStudy.results
                  .map(
                    (result) => `
                      <li class="case-results__item">
                        <svg class="case-results__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>${escapeHTML(result)}</span>
                      </li>
                    `
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </div>

        <div class="modal__footer">
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            ${liveLinkButton}
            <button type="button" class="btn btn--secondary btn--sm js-close-modal">
              Cerrar
            </button>
          </div>
          <a
            href="#contacto"
            class="btn btn--primary btn--sm js-quote-similar"
            data-project-title="${escapeHTML(project.title)}"
          >
            <span>Cotizar solución similar</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      `;

      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');

      const closeBtn = modalContent.querySelector('.modal__close');
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      if (!modalBackdrop || !modalBackdrop.classList.contains('is-open')) return;
      modalBackdrop.classList.remove('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');

      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    };

    // Detección Inteligente de Referencia desde Footer de Sistemas (?ref=yucedent | sidecom | enroll)
    const initReferralDetection = () => {
      if (!refBanner) return;
      const params = new URLSearchParams(window.location.search);
      const rawRef = (
        params.get('ref') ||
        params.get('from') ||
        params.get('utm_source') ||
        ''
      )
        .trim()
        .toLowerCase();

      if (!rawRef) return;

      const matchedProject = PORTFOLIO_PROJECTS.find(
        (proj) =>
          proj.id.toLowerCase() === rawRef ||
          (Array.isArray(proj.refAliases) &&
            proj.refAliases.some((alias) => alias.toLowerCase() === rawRef))
      );

      if (!matchedProject) return;

      const displayName = matchedProject.clientName || matchedProject.title;
      refBanner.innerHTML = `
        <div class="ref-banner__content">
          <span class="ref-banner__badge">SISTEMA EN PRODUCCIÓN</span>
          <span>
            ¿Llegas desde <strong>${escapeHTML(displayName)}</strong>? Conoce cómo diseñé su arquitectura o solicita una solución similar.
          </span>
        </div>
        <div class="ref-banner__actions">
          <button
            type="button"
            class="btn btn--ghost btn--sm js-ref-open-case"
            data-project-id="${escapeHTML(matchedProject.id)}"
          >
            Ver arquitectura
          </button>
          <a
            href="#contacto"
            class="btn btn--primary btn--sm js-ref-quote"
            data-project-title="${escapeHTML(matchedProject.title)}"
          >
            Cotizar similar
          </a>
          <button
            type="button"
            class="ref-banner__close js-ref-close"
            aria-label="Ocultar aviso de bienvenida"
          >
            ✕
          </button>
        </div>
      `;

      refBanner.classList.add('is-visible');

      refBanner.addEventListener('click', (event) => {
        const openBtn = event.target.closest('.js-ref-open-case');
        if (openBtn) {
          openModal(openBtn.dataset.projectId, openBtn);
          return;
        }

        const quoteBtn = event.target.closest('.js-ref-quote');
        if (quoteBtn) {
          prefillQuoteMessage(quoteBtn.dataset.projectTitle || displayName);
          return;
        }

        if (event.target.closest('.js-ref-close')) {
          refBanner.classList.remove('is-visible');
        }
      });
    };

    if (filtersContainer) {
      filtersContainer.addEventListener('click', (event) => {
        const btn = event.target.closest('.filter-btn');
        if (!btn) return;
        const selectedFilter = btn.dataset.filter;
        if (!selectedFilter || selectedFilter === activeCategory) return;

        activeCategory = selectedFilter;
        renderFilters();
        renderProjects(true);
      });
    }

    projectsGrid.addEventListener('click', (event) => {
      const trigger = event.target.closest('.js-open-case');
      if (!trigger) return;
      openModal(trigger.dataset.projectId, trigger);
    });

    if (modalBackdrop && modalContent) {
      modalBackdrop.addEventListener('click', (event) => {
        if (event.target === modalBackdrop || event.target.closest('.js-close-modal')) {
          closeModal();
          return;
        }

        const thumbBtn = event.target.closest('.js-modal-thumb');
        if (thumbBtn) {
          const newSrc = thumbBtn.dataset.src;
          const activeImg = document.getElementById('modal-active-image');
          if (activeImg && newSrc) {
            activeImg.src = newSrc;
            modalContent
              .querySelectorAll('.js-modal-thumb')
              .forEach((btn) => btn.classList.toggle('is-active', btn === thumbBtn));
          }
          return;
        }

        const quoteBtn = event.target.closest('.js-quote-similar');
        if (quoteBtn) {
          const projectTitle = quoteBtn.dataset.projectTitle || '';
          closeModal();
          prefillQuoteMessage(projectTitle);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (!modalBackdrop.classList.contains('is-open')) return;

        if (event.key === 'Escape') {
          event.preventDefault();
          closeModal();
          return;
        }

        if (event.key === 'Tab') {
          const focusable = modalContent.querySelectorAll(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) return;

          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });
    }

    renderFilters();
    renderProjects(false);
    initReferralDetection();
  };

  /* ------------------------------------------------------------------------
     5. COPIAR CORREO EN 1 CLIC + FORMULARIO DE CONTACTO
     ------------------------------------------------------------------------ */
  const initCopyEmail = () => {
    const copyBtn = document.getElementById('copy-email-btn');
    if (!copyBtn) return;

    const copyTextToClipboard = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }

      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.setAttribute('readonly', '');
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    };

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copy || 'chaucacesar1@gmail.com';
      const labelSpan = copyBtn.querySelector('span');

      try {
        await copyTextToClipboard(email);
        copyBtn.classList.add('is-copied');
        if (labelSpan) labelSpan.textContent = 'Copiado';
        showToast(`Correo copiado: ${email}`);

        setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (labelSpan) labelSpan.textContent = 'Copiar';
        }, 2500);
      } catch {
        showToast(`Correo: ${email}`);
      }
    });
  };

  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!form || !statusBox || !submitBtn) return;

    const showStatus = (type, message) => {
      statusBox.className = `form-status is-visible form-status--${type}`;
      statusBox.textContent = message;
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const actionUrl = form.getAttribute('action') || '';
      const accessKeyInput = form.querySelector('input[name="access_key"]');
      const hasPlaceholderKey =
        (accessKeyInput && accessKeyInput.value.includes('TU_ACCESS_KEY')) ||
        actionUrl.includes('TU_FORM_ID');

      if (hasPlaceholderKey) {
        showStatus(
          'error',
          'Formulario listo para producción: configura tu clave de Web3Forms o URL de Formspree en index.html, o escríbeme directamente por WhatsApp (+51 923 616 591) / Correo.'
        );
        return;
      }

      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Enviando mensaje...</span>';
      statusBox.className = 'form-status';

      try {
        const formData = new FormData(form);
        const response = await fetch(actionUrl, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          form.reset();
          showStatus(
            'success',
            '¡Mensaje enviado con éxito! Te responderé a la brevedad posible.'
          );
          showToast('¡Solicitud enviada con éxito!');
        } else {
          showStatus(
            'error',
            'No se pudo enviar el mensaje en este momento. Por favor, contáctame directamente por WhatsApp o correo.'
          );
        }
      } catch {
        showStatus(
          'error',
          'Error de conexión al enviar el formulario. Intenta nuevamente o contáctame por WhatsApp.'
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    });
  };

  /* ------------------------------------------------------------------------
     5.B VISOR MODAL INTERACTIVO DE CERTIFICADOS Y CARTAS DE MÉRITO (PDF)
     ------------------------------------------------------------------------ */
  const initPdfCertificateViewer = () => {
    const pdfBackdrop = document.getElementById('pdf-modal-backdrop');
    const pdfModal = document.getElementById('pdf-modal-content');
    if (!pdfBackdrop || !pdfModal) return;

    let lastPdfTrigger = null;

    const closePdfModal = () => {
      if (!pdfBackdrop.classList.contains('is-open')) return;
      pdfBackdrop.classList.remove('is-open');
      pdfBackdrop.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      // Liberar el iframe de memoria tras la transición
      setTimeout(() => {
        if (!pdfBackdrop.classList.contains('is-open')) {
          pdfModal.innerHTML = '';
        }
      }, 260);

      if (lastPdfTrigger && typeof lastPdfTrigger.focus === 'function') {
        lastPdfTrigger.focus();
      }
    };

    const openPdfModal = (trigger) => {
      const pdfUrl = trigger.getAttribute('href');
      if (!pdfUrl) return;

      const title = trigger.dataset.pdfTitle || 'Documento Oficial Verificado';
      const issuer = trigger.dataset.pdfIssuer || 'Certificación Oficial';
      const verifyUrl = trigger.dataset.verifyUrl || '';
      const verifyLabel = trigger.dataset.verifyLabel || 'Verificar en portal oficial';

      lastPdfTrigger = trigger;

      const verifyBtnHTML = verifyUrl
        ? `
          <a
            href="${escapeHTML(verifyUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--ghost btn--sm"
          >
            <span>${escapeHTML(verifyLabel)}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14 3h7v7m0-7L10 14M5 5H3v16h16v-2" />
            </svg>
          </a>
        `
        : '';

      pdfModal.innerHTML = `
        <div class="modal__header">
          <div>
            <p class="modal__eyebrow">${escapeHTML(issuer)}</p>
            <h3 id="modal-pdf-title" class="modal__title" style="font-size: 1.15rem;">${escapeHTML(title)}</h3>
          </div>
          <button
            type="button"
            class="modal__close js-close-pdf-modal"
            aria-label="Cerrar visor de certificado"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="modal__pdf-body">
          <iframe
            src="${escapeHTML(pdfUrl)}#view=FitH"
            class="pdf-viewer-frame"
            title="${escapeHTML(title)}"
          ></iframe>
        </div>

        <div class="modal__footer">
          <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
            <button type="button" class="btn btn--secondary btn--sm js-close-pdf-modal">
              Cerrar
            </button>
            ${verifyBtnHTML}
          </div>
          <a
            href="${escapeHTML(pdfUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--primary btn--sm"
          >
            <span>Abrir / Descargar PDF</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14 3h7v7m0-7L10 14M5 5H3v16h16v-2" />
            </svg>
          </a>
        </div>
      `;

      pdfBackdrop.classList.add('is-open');
      pdfBackdrop.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');

      const closeBtn = pdfModal.querySelector('.modal__close');
      if (closeBtn) closeBtn.focus();
    };

    document.addEventListener('click', (event) => {
      const pdfTrigger = event.target.closest('.js-view-pdf');
      if (pdfTrigger) {
        // Permitir apertura nativa en móvil o con teclas modificadoras (Ctrl/Cmd/Shift)
        if (
          window.innerWidth <= 768 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.button !== 0
        ) {
          return;
        }
        event.preventDefault();
        openPdfModal(pdfTrigger);
      }
    });

    pdfBackdrop.addEventListener('click', (event) => {
      if (event.target === pdfBackdrop || event.target.closest('.js-close-pdf-modal')) {
        closePdfModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!pdfBackdrop.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closePdfModal();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = pdfModal.querySelectorAll(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  };

  /* ------------------------------------------------------------------------
     6. INICIALIZACIÓN GENERAL
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    initNavigation();
    initHeroTypewriter();
    initSpotlightAndTilt();
    initProjectsAndModal();
    initPdfCertificateViewer();
    observeRevealElements();
    initCopyEmail();
    initContactForm();
  });
})();
