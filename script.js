// Menú móvil
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Visor de capturas (Lightbox)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightboxCaption.textContent = caption || alt || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
  if (!projectModal || !projectModal.classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

document.querySelectorAll('.zoomable').forEach((img) => {
  img.addEventListener('click', () => {
    openLightbox(img.src, img.alt, img.dataset.caption);
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

// Datos de detalle para el modal "Ver más"
const PROJECT_DETAILS = {
  brazo: {
    badge: 'Feria de Ciencias · Robótica + IA',
    badgeClass: 'accent-cyan',
    title: 'Blitzo Serial: Brazo Robótico con Visión Espacial',
    paragraphs: [
      '<strong>Cómo nació:</strong> Para la feria de ciencias quería ir más allá de armar un kit o copiar un diseño de YouTube. Diseñé la garra desde cero y construí la estructura completa junto con su software de control.',
      '<strong>Cómo funciona por dentro:</strong> Un sistema de doble cámara (cenital CAM 0 para coordenadas X/Y y lateral CAM 1 para altura Z) proyecta una cuadrícula cartesiana calibrada sobre el área de trabajo. El programa en Python envía comandos por puerto serial al Arduino para mover los servomotores con precisión.',
      '<strong>Integración con IA y Voz:</strong> Conecté el sistema a Gemini Vision y entrada por micrófono para que el brazo entienda órdenes en lenguaje natural (ej. mover un objeto hacia donde apunta mi dedo) y ejecute rutinas automáticas de Pick & Place.'
    ],
    gallery: [
      {
        src: 'assets/images/brazo-cam0-hd.jpg',
        caption: 'CAM 0 en alta resolución con cuadrícula cartesiana (X, Y) y base calibrada.'
      },
      {
        src: 'assets/images/brazo-cam1-hd.jpg',
        caption: 'CAM 1 lateral mostrando la garra de diseño propio y la estructura física.'
      },
      {
        src: 'assets/images/blitzo-serial-ia.png',
        caption: 'Interfaz Blitzo Serial — Pestaña de Visión, Pensamiento CoT de Gemini y Control por Voz.'
      },
      {
        src: 'assets/images/blitzo-serial-manual.png',
        caption: 'Interfaz Blitzo Serial — Control manual de motores, calibración cinemática y monitor Arduino.'
      }
    ]
  },
  remote: {
    badge: 'Empresa Familiar · En Desarrollo',
    badgeClass: 'accent-green',
    title: 'Blitzo Remote: Sistema de Escritorio Remoto',
    paragraphs: [
      '<strong>Por qué lo hice:</strong> En la empresa de mis padres necesitaban conectarse de forma práctica entre computadores para trabajar y resolver cosas a distancia sin depender siempre de herramientas externas limitadas.',
      '<strong>Cómo está construido:</strong> Diseñé un módulo Cliente y un módulo Servidor que transmiten pantalla, eventos de control y archivos en red. Aunque ya funciona y se usa en el día a día, sigo mejorándolo constantemente con nuevas funciones y optimizaciones.',
      '<strong>Nota:</strong> Próximamente agregaré aquí las capturas en alta calidad de la interfaz Cliente/Servidor funcionando.'
    ],
    gallery: []
  },
  ecosistema: {
    badge: 'Agente IA · Launcher + Hardware + Móvil',
    badgeClass: 'accent-purple',
    title: 'Ecosistema Blitzo (Tools, Obsidian, Móvil y Hardware)',
    paragraphs: [
      '<strong>El núcleo del ecosistema:</strong> Con tantos programas sueltos necesitaba un punto central. Así nació <strong>Blitzo Tools</strong>, un menú residente en la bandeja del sistema que inicia aplicaciones, abre el puente web y conecta dispositivos móviles mediante código QR.',
      '<strong>Agente IA y Hardware:</strong> <strong>Blitzo Obsidian</strong> evolucionó como un asistente enfocado totalmente en IA (con Canvas, terminal y acciones clave), conectado además con módulos físicos de Arduino, pantallas, botones y joysticks para controlar funciones desde hardware real.',
      '<strong>Apps móviles:</strong> Desarrollé dos aplicaciones complementarias para celular: una conectada al primer hub multifunción y otra enfocada en el agente de IA y herramientas del compositor.'
    ],
    gallery: [
      {
        src: 'assets/images/blitzo-tools.png',
        caption: 'Blitzo Tools — Menú central en la bandeja del sistema para lanzar todo el ecosistema.'
      },
      {
        src: 'assets/images/blitzo-obsidian.png',
        caption: 'Blitzo Obsidian — Interfaz del agente de IA con Canvas, terminal y acciones clave.'
      }
    ]
  },
  compositor: {
    badge: 'Software Creativo · Música + IA',
    badgeClass: 'accent-amber',
    title: 'Blitzo Compositor: Estudio Musical',
    paragraphs: [
      '<strong>Cómo nació:</strong> Quería una herramienta hecha a mi medida para componer canciones sin tener que usar mil pestañas distintas para acordes, escalas y letra.',
      '<strong>Qué incluye:</strong> Biblioteca de canciones organizada por tono y estado, editor de secciones (Intro, Verso, Coro, Puente), regla automática de grados musicales, inspector visual de acordes en guitarra, conteo de sílabas por línea, modo ensayo y conexión con Gemini IA y app móvil por QR.'
    ],
    gallery: [
      {
        src: 'assets/images/blitzo-compositor.png',
        caption: 'Blitzo Compositor — Vista principal de composición, grados musicales e inspector de acordes.'
      }
    ]
  }
};

const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalGallery = document.getElementById('modalGallery');

function openProjectModal(key) {
  const data = PROJECT_DETAILS[key];
  if (!data || !projectModal) return;

  modalBadge.textContent = data.badge;
  modalBadge.className = `project-badge ${data.badgeClass}`;
  modalTitle.textContent = data.title;
  modalBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join('');

  if (data.gallery.length > 0) {
    modalGallery.innerHTML = data.gallery
      .map(
        (item) => `
        <figure>
          <img src="${item.src}" alt="${item.caption}" class="modal-zoomable" data-caption="${item.caption}" />
          <figcaption>${item.caption}</figcaption>
        </figure>`
      )
      .join('');

    modalGallery.querySelectorAll('.modal-zoomable').forEach((img) => {
      img.addEventListener('click', () => {
        openLightbox(img.src, img.alt, img.dataset.caption);
      });
    });
  } else {
    modalGallery.innerHTML = '';
  }

  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.btn-more').forEach((btn) => {
  btn.addEventListener('click', () => {
    openProjectModal(btn.dataset.project);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeProjectModal);
}

if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    } else if (projectModal && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  }
});

// Botón para copiar correo
const copyBtn = document.getElementById('copyEmailBtn');
const copyFeedback = document.getElementById('copyFeedback');

if (copyBtn && copyFeedback) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = `Correo copiado al portapapeles: ${email}`;
    } catch {
      copyFeedback.textContent = `Puedes escribirme a: ${email}`;
    }
    setTimeout(() => {
      copyFeedback.textContent = '';
    }, 3500);
  });
}
