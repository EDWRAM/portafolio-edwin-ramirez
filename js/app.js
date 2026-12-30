/* ==========================================================================
   PORTAFOLIO EDWIN RAMÍREZ YARASCA — INTERACTIVIDAD
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  document.body.classList.add('js-ready');

  /* 1. Theme Toggle (Dark / Light) */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('ery_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('ery_theme', next);
    });
  }

  /* 2. Mobile Navigation */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. Scroll Progress & Active Nav Highlight */
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentId = sec.getAttribute('id');
      }
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  /* 4. Reveal on Scroll */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* 5. Generic Filter Helper */
  const bindFilter = (btnSelector, itemSelector, btnAttr, itemAttr) => {
    const buttons = document.querySelectorAll(btnSelector);
    const items = document.querySelectorAll(itemSelector);
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute(btnAttr);
        buttons.forEach((b) => {
          b.classList.toggle('active', b === btn);
          if (b.hasAttribute('aria-selected')) {
            b.setAttribute('aria-selected', String(b === btn));
          }
        });
        items.forEach((item) => {
          const cat = item.getAttribute(itemAttr);
          const match = filter === 'all' || cat === filter;
          item.classList.toggle('hidden', !match);
        });
      });
    });
  };

  bindFilter('[data-skill-filter]', '#skillsGrid .skill-card', 'data-skill-filter', 'data-category');
  bindFilter('[data-project-filter]', '#projectsGrid .project-card', 'data-project-filter', 'data-project-cat');
  bindFilter('[data-exp-filter]', '.timeline .exp-card', 'data-exp-filter', 'data-exp-cat');

  /* 6. Project Details Modal */
  const projectData = {
    lms: {
      cat: 'SISTEMAS WEB · FULL-STACK & CLOUD',
      title: 'ERY_CURSOS — Plataforma LMS de Arquitectura de Software',
      desc: 'Aplicación educativa completa diseñada y desarrollada para gestionar cursos universitarios de Arquitectura de Software con 4 unidades, 16 semanas de contenido y control multi-rol.',
      bullets: [
        'Autenticación segura con Supabase Auth y protección de base de datos PostgreSQL mediante Row Level Security (RLS).',
        'Cuatro paneles diferenciados: Administrador, Evaluador, Asistente y Estudiante, con seguimiento exacto de progreso.',
        'Carga de archivos drag & drop hacia Supabase Storage, calificación (0–20) con exportación a CSV y asistente virtual EDW Bot.'
      ],
      tools: ['HTML5', 'CSS3', 'JavaScript Vanilla', 'Supabase', 'PostgreSQL RLS', 'UX/UI Responsive']
    },
    photoshop: {
      cat: 'DISEÑO GRÁFICO · COMPOSICIÓN DIGITAL',
      title: 'Retoque Avanzado, Dispersión Digital & Arte Visual',
      desc: 'Composición creativa en Adobe Photoshop combinando máscaras de capa, pinceles personalizados de dispersión geométrica, corrección de color e integración tipográfica.',
      bullets: [
        'Dominio de retoque fotográfico, recorte de precisión, montaje publicitario y composición visual de alto impacto.',
        'Preparación de artes adaptados para web, redes sociales (Instagram, Facebook, LinkedIn) y campañas digitales.',
        'Flujo de trabajo combinado con Illustrator y CorelDRAW para mantener coherencia visual de marca.'
      ],
      tools: ['Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW', 'Retoque Digital', 'Social Media']
    },
    branding: {
      cat: 'IDENTIDAD VISUAL · DISEÑO EDITORIAL',
      title: 'Identidad Visual "Doble E" & Maquetación Editorial',
      desc: 'Desarrollo de identidad gráfica minimalista (logotipo geométrico modular "Doble E"), papelería, piezas promocionales y maquetación de documentos corporativos.',
      bullets: [
        'Trazado vectorial limpio y escalable en CorelDRAW e Illustrator para uso digital e impreso.',
        'Maquetación de catálogos, brochures, informes técnicos y manuales en Adobe InDesign.',
        'Presentación de prototipos visuales y mockups móviles para clientes y proyectos propios.'
      ],
      tools: ['CorelDRAW', 'Adobe Illustrator', 'Adobe InDesign', 'Branding', 'Preprensa CMYK']
    },
    autocad: {
      cat: 'INGENIERÍA & DIBUJO TÉCNICO · CAD',
      title: 'Planos Técnicos & Expedientes de Ingeniería (AutoCAD 2D/3D)',
      desc: 'Respaldado por Diploma Profesional de 210 horas en AutoCAD 2D y 3D, experiencia como Proyectista en electrificación rural y trayectoria docente formando nuevos técnicos.',
      bullets: [
        'Elaboración y modificación de planos 2D normalizados, distribución de capas, acotado y presentaciones listas para ploteo.',
        'Experiencia práctica en expedientes técnicos de obras de electrificación rural (COMALSEN S.R.L. – Consorcio Pacífico).',
        'Docencia especializada de AutoCAD 2D y 3D en el Centro de Capacitación SIDEEX PERÚ.'
      ],
      tools: ['AutoCAD 2D', 'AutoCAD 3D', 'Planimetría', 'Expedientes Técnicos', 'Capacitación CAD']
    },
    video: {
      cat: 'PRODUCCIÓN MULTIMEDIA · POSTPRODUCCIÓN',
      title: 'Edición de Video Corporativo, Educativo & Redes Sociales',
      desc: 'Creación y edición de piezas audiovisuales claras, modernas y atractivas orientadas a empresas, marcas personales, cursos virtuales y campañas digitales.',
      bullets: [
        'Montaje narrativo, cortes dinámicos, transiciones limpias, sincronización musical y limpieza de audio.',
        'Incorporación de subtítulos legibles, lower-thirds, títulos gráficos y portadas diseñadas en Photoshop/Illustrator.',
        'Entrega optimizada en formato horizontal 16:9 (YouTube/cursos) y vertical 9:16 (Reels, Shorts, TikTok).'
      ],
      tools: ['Edición de Video', 'Subtitulado', 'Audio & Color', 'YouTube / Reels', 'Video Educativo']
    },
    sql: {
      cat: 'BASES DE DATOS & SEGURIDAD INFORMÁTICA',
      title: 'Seguridad de Base de Datos SQL Server & Sistema Web PHP',
      desc: 'Implementación de estrategias de respaldo/recuperación en SQL Server para gestión farmacéutica y aplicación web PHP con registro seguro y cifrado de datos.',
      bullets: [
        'Automatización con PowerShell y sqlcmd para dispositivos de backup completo y registro de transacciones (.bak / .trn).',
        'Documentación de manual paso a paso de recuperación ante desastres y validación de integridad de datos.',
        'Desarrollo en PHP + SQL de módulos de login, panel de gestión y cifrado/descifrado de información sensible.'
      ],
      tools: ['SQL Server', 'PowerShell', 'sqlcmd', 'PHP', 'Seguridad de BD', 'HTML/CSS']
    },
    onpe: {
      cat: 'OPERACIONES CRÍTICAS & SOPORTE TI NACIONAL',
      title: 'Coordinación de Centros de Soporte TI & Operaciones (ONPE)',
      desc: 'Más de 15 procesos electorales liderando mesas de ayuda técnica (GOECOR), monitoreo nacional, logística y coordinación distrital en Lima y múltiples regiones del Perú (2002–2026).',
      bullets: [
        'Dirección del Centro de Soporte TI (2018–2022) resolviendo incidencias de alta prioridad en tiempo real.',
        'Coordinación Distrital reciente en ODPE Tarma para las Elecciones Generales 2026.',
        'Liderazgo de equipos multidisciplinarios, control de indicadores y comunicación ejecutiva bajo alta presión.'
      ],
      tools: ['Mesa de Ayuda TI', 'Coordinación Operativa', 'Monitoreo y Control', 'Liderazgo', 'Logística']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalCat = document.getElementById('modalCat');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalList = document.getElementById('modalList');
  const modalTools = document.getElementById('modalTools');
  const modalClose = document.getElementById('modalClose');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalContactBtn = document.getElementById('modalContactBtn');

  const closeModal = () => {
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-open-project');
      const data = projectData[key];
      if (!data || !modal) return;
      modalCat.textContent = data.cat;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalList.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
      modalTools.innerHTML = data.tools.map((t) => `<span class="tool-chip">${t}</span>`).join('');
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  [modalClose, modalCloseBtn, modalContactBtn].forEach((el) => {
    if (el) el.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* 7. Copy to Clipboard + Toast */
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  };

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copiado: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  /* 8. Smart Contact Form (Email & WhatsApp) */
  const contactForm = document.getElementById('contactForm');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');

  const getFormPayload = () => {
    const name = document.getElementById('cName')?.value.trim() || '';
    const email = document.getElementById('cEmail')?.value.trim() || '';
    const area = document.getElementById('cArea')?.value || '';
    const message = document.getElementById('cMessage')?.value.trim() || '';
    return { name, email, area, message };
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { name, email, area, message } = getFormPayload();
      const subject = encodeURIComponent(`[Portafolio ERY] Oportunidad: ${area} — ${name}`);
      const body = encodeURIComponent(
        `Hola Edwin,\n\nSoy ${name} (${email}).\nÁrea de interés: ${area}\n\nMensaje:\n${message}\n\nEnviado desde tu portafolio profesional.`
      );
      window.location.href = `mailto:edwramirezy@gmail.com?subject=${subject}&body=${body}`;
      showToast('Abriendo tu cliente de correo con el mensaje listo...');
    });
  }

  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      const { name, email, area, message } = getFormPayload();
      const text = encodeURIComponent(
        `Hola Edwin, soy ${name || 'un reclutador/cliente'}${email ? ` (${email})` : ''}. Te contacto desde tu portafolio por: ${area}.${message ? `\n\n${message}` : ''}`
      );
      window.open(`https://wa.me/51967013078?text=${text}`, '_blank', 'noopener');
    });
  }
});
