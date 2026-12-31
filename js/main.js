const projects = [
  {
    id: "portafolio-pro",
    category: "web",
    badge: "Publicado",
    title: "Portafolio web PRO",
    description:
      "Sitio personal de alto rendimiento, responsive y accesible. Hecho sin frameworks para demostrar dominio técnico avanzado de HTML, CSS y JavaScript moderno.",
    stack: ["HTML5", "CSS3 Moderno", "JavaScript", "Formspree"],
    demoUrl: "https://juancastro-ruiz.vercel.app/",
    repoUrl: "",
    privateCode: false,
    gallery: [
      { src: "assets/projects/portafolio-pro/1.png", caption: "Portada principal del portafolio" },
      { src: "assets/projects/portafolio-pro/2.png", caption: "Sección de proyectos y enfoque" },
      { src: "assets/projects/portafolio-pro/3.png", caption: "Detalle técnico y experiencia" },
      { src: "assets/projects/portafolio-pro/4.png", caption: "Contacto y vista responsive" },
    ],
  },
  {
    id: "gestion-inmobiliaria",
    category: "saas",
    badge: "Publicado",
    title: "Gestión Inmobiliaria & Hotelera — Acceso por edificio",
    description:
      "Aplicación web empresarial para gestión de propiedad horizontal y hotelera: autenticación por roles (Admin, Recepcionista, Propietario), módulo completo de usuarios con gestión de credenciales y base de datos relacional en la nube.",
    stack: ["Node.js", "Express", "PostgreSQL (Neon)", "JWT", "Vercel & Render"],
    demoUrl: "https://control-hotel.vercel.app/",
    repoUrl: "",
    privateCode: true,
    gallery: [
      { src: "assets/projects/gestion-inmobiliaria/1.png", caption: "Vista general del sistema" },
      { src: "assets/projects/gestion-inmobiliaria/2.png", caption: "Selección y acceso por edificio" },
      { src: "assets/projects/gestion-inmobiliaria/3.png", caption: "Autenticación y control por roles" },
      { src: "assets/projects/gestion-inmobiliaria/4.png", caption: "Gestión de usuarios y credenciales" },
      { src: "assets/projects/gestion-inmobiliaria/5.png", caption: "Operación y trazabilidad" },
      { src: "assets/projects/gestion-inmobiliaria/6.png", caption: "Panel administrativo y registros" },
      { src: "assets/projects/gestion-inmobiliaria/7.png", caption: "Configuración y estado" },
    ],
  },
  {
    id: "jehova-es-gloria",
    category: "saas",
    badge: "Publicado",
    title: "Portal Web - Iglesia Jehová es Gloria",
    description:
      "Plataforma web integral para congregación con panel administrativo privado protegido con JWT y roles de usuario. Incluye gestión en tiempo real de prédicas, eventos, solicitudes ministeriales y módulo contable con reportes exportables.",
    stack: ["Node.js", "Express", "PostgreSQL (Neon)", "Tailwind CSS", "JWT Security"],
    demoUrl: "https://jehovaesgloria.vercel.app/",
    repoUrl: "",
    privateCode: true,
    gallery: [
      { src: "assets/projects/jehova-es-gloria/1.png", caption: "Inicio del portal congregacional" },
      { src: "assets/projects/jehova-es-gloria/2.png", caption: "Prédicas y contenido en tiempo real" },
      { src: "assets/projects/jehova-es-gloria/3.png", caption: "Eventos y solicitudes ministeriales" },
      { src: "assets/projects/jehova-es-gloria/4.png", caption: "Panel privado con JWT y roles" },
      { src: "assets/projects/jehova-es-gloria/5.png", caption: "Módulo contable y reportes" },
      { src: "assets/projects/jehova-es-gloria/6.png", caption: "Exportación y administración" },
    ],
  },
  {
    id: "cuestage",
    category: "music",
    badge: "Publicado",
    title: "CueStage",
    description:
      "Plataforma web para equipos y bandas: gestión de grupos, roles y permisos, calendarios con bloqueos de disponibilidad, armado de setlists, transposición en vivo (Stage Mode), afinador y exportación a PDF.",
    stack: ["Next.js", "React", "TypeScript", "ChordPro", "PostgreSQL"],
    demoUrl: "https://cuestage-two.vercel.app/",
    repoUrl: "",
    privateCode: false,
    gallery: [
      { src: "assets/projects/cuestage/1.png", caption: "Panel de grupos y setlists" },
      { src: "assets/projects/cuestage/2.png", caption: "Stage Mode con transposición en vivo" },
      { src: "assets/projects/cuestage/3.png", caption: "Calendario y bloqueos de disponibilidad" },
      { src: "assets/projects/cuestage/4.png", caption: "Roles, permisos y equipo" },
      { src: "assets/projects/cuestage/5.png", caption: "Afinador y exportación a PDF" },
    ],
  },
];

const grid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("project-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalBadge = document.getElementById("modal-badge");
const modalGallery = document.getElementById("modal-gallery");
const modalImage = document.getElementById("modal-image");
const modalCaption = document.getElementById("modal-caption");
const modalThumbs = document.getElementById("modal-thumbs");
const galleryPrevBtn = document.getElementById("gallery-prev");
const galleryNextBtn = document.getElementById("gallery-next");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalStack = document.getElementById("modal-stack");
const modalActions = document.getElementById("modal-actions");
const yearEl = document.getElementById("year");
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
const progressBar = document.getElementById("scroll-progress-bar");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let activeGallery = [];
let activeSlide = 0;

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function setNavState(isOpen) {
  if (!mainNav || !navToggle) return;
  mainNav.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
}

navToggle?.addEventListener("click", () => {
  const isOpen = !mainNav?.classList.contains("is-open");
  setNavState(isOpen);
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavState(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setNavState(false);
    return;
  }

  if (!modal?.open || activeGallery.length <= 1) return;
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    renderGallerySlide(activeSlide - 1);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    renderGallerySlide(activeSlide + 1);
  }
});

function updateScrollProgress() {
  if (!progressBar) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
  progressBar.style.transform = `scaleX(${progress})`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

const revealObserver = prefersReducedMotion
  ? null
  : new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

function observeReveals() {
  const targets = document.querySelectorAll(
    ".hero-copy, .hero-card, .section-head, .card, .contact-box"
  );

  targets.forEach((el, index) => {
    if (prefersReducedMotion) {
      el.classList.add("is-visible");
      return;
    }
    if (!el.classList.contains("reveal")) {
      el.style.setProperty("--reveal-delay", `${Math.min((index % 3) * 70, 210)}ms`);
      el.classList.add("reveal");
      revealObserver?.observe(el);
    }
  });
}

function getCoverImage(p) {
  return p.cover || p.image || p.gallery?.[0]?.src || "";
}

function renderProjects(filter = "all") {
  if (!grid) return;

  const list =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  grid.innerHTML = list
    .map((p) => {
      const cover = getCoverImage(p);
      return `
      <article class="card project-card">
        ${cover ? `<img src="${cover}" alt="Captura de ${p.title}" class="project-thumb" loading="lazy" />` : ""}
        <div class="project-top">
          <span class="badge">${p.badge}</span>
          ${p.privateCode ? `<span class="badge badge-muted">Código Privado</span>` : ""}
        </div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <ul class="stack-list">
          ${p.stack.map((tech) => `<li>${tech}</li>`).join("")}
        </ul>
        <button type="button" class="btn btn-ghost btn-sm" data-open="${p.id}">
          Ver ficha técnica
        </button>
      </article>
    `;
    })
    .join("");

  observeReveals();
}

function renderGallerySlide(index) {
  if (!activeGallery.length || !modalImage) return;

  activeSlide = (index + activeGallery.length) % activeGallery.length;
  const item = activeGallery[activeSlide];

  modalImage.src = item.src;
  modalImage.alt = item.caption || `Captura ${activeSlide + 1}`;

  if (modalCaption) {
    const label = item.caption ? `${item.caption} ` : "";
    modalCaption.textContent = `${label}(${activeSlide + 1} / ${activeGallery.length})`;
  }

  const showNav = activeGallery.length > 1;
  if (galleryPrevBtn) galleryPrevBtn.hidden = !showNav;
  if (galleryNextBtn) galleryNextBtn.hidden = !showNav;

  modalThumbs?.querySelectorAll(".gallery-thumb-btn").forEach((btn, i) => {
    const isActive = i === activeSlide;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

function openModal(projectId) {
  const p = projects.find((item) => item.id === projectId);
  if (!p || !modal) return;

  modalBadge.textContent = p.badge;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.description;
  modalStack.innerHTML = p.stack.map((tech) => `<li>${tech}</li>`).join("");

  activeGallery = p.gallery?.length
    ? p.gallery
    : getCoverImage(p)
      ? [{ src: getCoverImage(p), caption: p.title }]
      : [];

  if (modalGallery) {
    if (activeGallery.length) {
      modalGallery.hidden = false;
      if (modalThumbs) {
        modalThumbs.innerHTML = activeGallery
          .map(
            (g, i) => `
            <button
              type="button"
              class="gallery-thumb-btn"
              role="tab"
              aria-selected="false"
              data-slide="${i}"
              aria-label="Ver captura ${i + 1}"
            >
              <img src="${g.src}" alt="" loading="lazy" />
            </button>`
          )
          .join("");
      }
      renderGallerySlide(0);
    } else {
      modalGallery.hidden = true;
      modalImage?.removeAttribute("src");
    }
  }

  const buttons = [];
  if (p.demoUrl) {
    buttons.push(
      `<a href="${p.demoUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Ver Demo en vivo</a>`
    );
  }
  if (p.repoUrl) {
    buttons.push(
      `<a href="${p.repoUrl}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">Ver Código</a>`
    );
  } else if (p.privateCode) {
    buttons.push(`<span class="badge badge-muted">Código Privado</span>`);
  }

  modalActions.innerHTML = buttons.join("");
  modal.showModal();
}

galleryPrevBtn?.addEventListener("click", () => renderGallerySlide(activeSlide - 1));
galleryNextBtn?.addEventListener("click", () => renderGallerySlide(activeSlide + 1));

modalThumbs?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-slide]");
  if (btn) {
    renderGallerySlide(Number(btn.dataset.slide));
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderProjects(btn.dataset.filter);
  });
});

grid?.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open]");
  if (trigger) {
    openModal(trigger.dataset.open);
  }
});

closeModalBtn?.addEventListener("click", () => modal?.close());

modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

renderProjects();