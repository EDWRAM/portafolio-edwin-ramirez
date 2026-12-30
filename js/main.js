/* ==========================================================================
   PORTAFOLIO EDWIN RAMÍREZ YARASCA — INTERACTIVIDAD PRINCIPAL
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar iconos Lucide si el CDN cargó correctamente
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  initThemeToggle();
  initNavigationAndScroll();
  initSkillTabs();
  initProjectFilters();
  initExperienceFilters();
  initLightbox();
  initContactActions();
  initScrollReveal();
});

/* --------------------------------------------------------------------------
   1. Cambio de Tema (Oscuro / Claro) con persistencia en localStorage
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem('ery-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }
  updateThemeIcon();

  toggleBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ery-portfolio-theme', next);
    updateThemeIcon();
  });

  function updateThemeIcon() {
    const current = html.getAttribute('data-theme') || 'dark';
    toggleBtn.innerHTML = current === 'dark'
      ? '<i data-lucide="sun" width="18" height="18"></i>'
      : '<i data-lucide="moon" width="18" height="18"></i>';
    if (window.lucide) window.lucide.createIcons();
  }
}

/* --------------------------------------------------------------------------
   2. Navbar, Progreso de Scroll, Enlace Activo y Menú Móvil
   -------------------------------------------------------------------------- */
function initNavigationAndScroll() {
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgress');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
      mobileBtn.innerHTML = isOpen
        ? '<i data-lucide="x" width="20" height="20"></i>'
        : '<i data-lucide="menu" width="20" height="20"></i>';
      if (window.lucide) window.lucide.createIcons();
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileBtn.innerHTML = '<i data-lucide="menu" width="20" height="20"></i>';
        if (window.lucide) window.lucide.createIcons();
      });
    });
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) progressBar.style.width = `${progress}%`;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 20);

    // Resaltar sección activa
    let currentId = 'inicio';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    links.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Pestañas Interactivas de Habilidades
   -------------------------------------------------------------------------- */
function initSkillTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.skills-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      panels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(`panel-${target}`);
      if (panel) panel.classList.add('active');
    });
  });
}

/* --------------------------------------------------------------------------
   4. Filtros de Galería de Proyectos
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn:not(.exp-filter)');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Filtros de Trayectoria Profesional
   -------------------------------------------------------------------------- */
function initExperienceFilters() {
  const expBtns = document.querySelectorAll('.exp-filter');
  const items = document.querySelectorAll('.timeline-item');

  expBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.exp;
      expBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach((item) => {
        const match = cat === 'all' || item.dataset.expCat === cat;
        item.classList.toggle('hidden', !match);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Lightbox Modal para Proyectos e Imágenes
   -------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById('lightboxModal');
  const closeBtn = document.getElementById('lightboxClose');
  const modalImg = document.getElementById('lightboxImg');
  const modalTitle = document.getElementById('lightboxTitle');
  const modalDesc = document.getElementById('lightboxDesc');
  const triggers = document.querySelectorAll('[data-lightbox-img]');

  if (!modal) return;

  triggers.forEach((el) => {
    el.addEventListener('click', () => {
      modalImg.src = el.dataset.lightboxImg || '';
      modalTitle.textContent = el.dataset.lightboxTitle || '';
      modalDesc.textContent = el.dataset.lightboxDesc || '';
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* --------------------------------------------------------------------------
   7. Acciones de Contacto (Copiar correo, Mailto, WhatsApp)
   -------------------------------------------------------------------------- */
function initContactActions() {
  // Copiar texto al portapapeles
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copiado al portapapeles: ${value}`);
      } catch {
        showToast(`Contacto: ${value}`);
      }
    });
  });

  const form = document.getElementById('contactForm');
  const whatsappBtn = document.getElementById('sendWhatsappBtn');

  const getFormValues = () => ({
    name: document.getElementById('senderName')?.value.trim() || '',
    email: document.getElementById('senderEmail')?.value.trim() || '',
    subject: document.getElementById('senderSubject')?.value || 'Consulta desde Portafolio',
    message: document.getElementById('senderMessage')?.value.trim() || ''
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const { name, email, subject, message } = getFormValues();
      const body = `Hola Edwin,\n\nSoy ${name} (${email}).\nÁrea de interés: ${subject}\n\n${message}\n\nEnviado desde tu Portafolio Profesional.`;
      const mailto = `mailto:edwramirezy@gmail.com?subject=${encodeURIComponent(`[Portafolio] ${subject} — ${name}`)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast('Abriendo tu cliente de correo con el mensaje listo...');
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const { name, subject, message } = getFormValues();
      const text = name || message
        ? `Hola Edwin, soy ${name || 'un reclutador/cliente'}. Te escribo desde tu portafolio por: ${subject}. ${message}`
        : 'Hola Edwin, vi tu portafolio profesional y me gustaría conversar sobre una oportunidad.';
      window.open(`https://wa.me/51967013078?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      showToast('Abriendo conversación directa en WhatsApp...');
    });
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* --------------------------------------------------------------------------
   8. Animaciones de Aparición Suave (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach((el) => observer.observe(el));
}
