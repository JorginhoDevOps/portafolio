/* Portafolio — Jorge Armando Moreno Vargas
   Comportamiento modular: tema, menú móvil, escala de mockups y carrusel. */

/* ==========================================================================
   1. AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
   ========================================================================== */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ==========================================================================
   2. TEMA OSCURO / CLARO CON PERSISTENCIA EN localStorage
   Por defecto el sitio inicia en modo oscuro (clase "dark" en <html>).
   ========================================================================== */
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

try {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    root.classList.remove("dark");
  } else if (savedTheme === "dark") {
    root.classList.add("dark");
  }
} catch (e) {
  // Si el navegador restringe localStorage, el botón sigue funcionando igual
}

function updateThemeLabel() {
  if (!themeBtn) return;
  const isDark = root.classList.contains("dark");
  themeBtn.textContent = isDark ? "Claro" : "Oscuro";
  themeBtn.setAttribute("aria-pressed", String(isDark));
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch (e) {}
    updateThemeLabel();
  });
  updateThemeLabel();
}

/* ==========================================================================
   3. MENÚ MÓVIL RESPONSIVE Y ACCESIBLE
   ========================================================================== */
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");

if (navToggle && mobileNav) {
  function setMobileMenu(open) {
    mobileNav.classList.toggle("hidden", !open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    navToggle.textContent = open ? "✕" : "☰";
  }

  navToggle.addEventListener("click", () => {
    const isOpen = !mobileNav.classList.contains("hidden");
    setMobileMenu(!isOpen);
  });

  // Cierra el menú al hacer clic en un enlace o al presionar Escape
  mobileNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMobileMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMobileMenu(false);
  });
}

/* ==========================================================================
   4. ESCALADO AUTOMÁTICO DE MOCKUPS (ESCRITORIO 1280px Y MÓVIL 390px)
   Calcula cuánto reducir cada <iframe> según el ancho real del contenedor,
   para que la página real se vea completa sin barras de desplazamiento.
   ========================================================================== */
const desktopVp = document.getElementById("desktopViewport");
const mobileVp = document.getElementById("mobileViewport");

function scaleMockups() {
  if (desktopVp && desktopVp.clientWidth > 0) {
    const scaleDesktop = desktopVp.clientWidth / 1280;
    document.querySelectorAll(".mockup-desktop-iframe").forEach((frame) => {
      frame.style.transform = `scale(${scaleDesktop})`;
    });
  }

  if (mobileVp && mobileVp.clientWidth > 0) {
    const scaleMobile = mobileVp.clientWidth / 390;
    document.querySelectorAll(".mockup-mobile-iframe").forEach((frame) => {
      frame.style.transform = `scale(${scaleMobile})`;
    });
  }
}

if (typeof ResizeObserver !== "undefined") {
  const ro = new ResizeObserver(scaleMockups);
  if (desktopVp) ro.observe(desktopVp);
  if (mobileVp) ro.observe(mobileVp);
}
window.addEventListener("resize", scaleMockups);
scaleMockups();

/* ==========================================================================
   5. CARRUSEL AUTOMOVIBLE DE PROYECTOS (AUTO-PLAY, PAUSA Y SWIPE TÁCTIL)
   ========================================================================== */
const SLIDES = [
  {
    tag: "01 / Proyecto Socioformativo · SIS-0140",
    title: "Portal para Centros de Apoyo Escolar",
    desc: "Trabajo grupal de Diseño Web I orientado a reducir la brecha digital de centros de apoyo escolar en barrios de Santa Cruz de la Sierra. Difunde propuesta educativa, niveles, servicios y contacto bajo estándares W3C (ODS 4 y 8).",
    tech: ["HTML5 semántico", "Tailwind CSS v4", "Responsive", "Estándares W3C", "ODS 4 y 8"],
    urlDisplay: "centro-de-apoyo.vercel.app",
    live: "https://centro-de-apoyo.vercel.app/",
    repo: "https://github.com/JorginhoDevOps"
  },
  {
    tag: "02 / Trabajo en equipo · 5 páginas",
    title: "SRM DEVs",
    desc: "Sitio corporativo del equipo de desarrollo web Serrano, Ruiz y Moreno en Santa Cruz de la Sierra. Incluye presentación del equipo, detalle de servicios, flujo de trabajo Kanban y formulario con validación accesible.",
    tech: ["HTML5", "Tailwind CSS", "JavaScript", "Accesibilidad", "5 páginas"],
    urlDisplay: "srm-devs.vercel.app",
    live: "https://srm-devs.vercel.app/",
    repo: "https://github.com/JorginhoDevOps"
  },
  {
    tag: "03 / Proyecto individual",
    title: "Hoja de vida web",
    desc: "Currículum profesional interactivo con trayectoria laboral, formación académica en la UPDS, habilidades técnicas y blandas, utilidades en JavaScript y soporte de tema claro y oscuro.",
    tech: ["HTML5", "Tailwind CSS", "JavaScript", "Modo oscuro", "Responsive"],
    urlDisplay: "hoja-de-vida-jorge-moreno.vercel.app",
    live: "https://hoja-de-vida-jorge-moreno.vercel.app/",
    repo: "https://github.com/JorginhoDevOps/Hoja-de-vida"
  },
  {
    tag: "04 / Tienda digital · Bootstrap 5",
    title: "GameStore",
    desc: "Tienda digital de videojuegos responsive con estética oscura glassmorphism. Incluye barra de navegación con menús desplegables, carrusel automático de 5 lanzamientos destacados, catálogo interactivo y carrito de compras en JavaScript.",
    tech: ["HTML5", "Bootstrap 5", "CSS3", "JavaScript", "Responsive"],
    urlDisplay: "gamestore-flax.vercel.app",
    live: "https://gamestore-flax.vercel.app/",
    repo: "https://github.com/JorginhoDevOps/gamestore"
  }
];

const carousel = document.getElementById("projectCarousel");
const tabs = document.querySelectorAll(".slide-tab");
const desktopFrames = document.querySelectorAll(".mockup-desktop-iframe");
const mobileFrames = document.querySelectorAll(".mockup-mobile-iframe");
const pauseBtn = document.getElementById("pauseBtn");

const SLIDE_DURATION = 5500; // 5.5 segundos por proyecto
let currentIndex = 0;
let isPaused = false;
let autoTimer = null;

function renderSlide(index) {
  currentIndex = (index + SLIDES.length) % SLIDES.length;
  const item = SLIDES[currentIndex];

  // Actualiza los textos y enlaces de la ficha
  document.getElementById("slideTag").textContent = item.tag;
  document.getElementById("slideCounter").textContent = `${currentIndex + 1} / ${SLIDES.length}`;
  document.getElementById("slideTitle").textContent = item.title;
  document.getElementById("slideDesc").textContent = item.desc;
  document.getElementById("mockupUrlBar").textContent = item.urlDisplay;
  document.getElementById("slideLiveLink").href = item.live;
  document.getElementById("slideRepoLink").href = item.repo;

  // Genera las etiquetas de tecnología sin innerHTML innecesario
  const techContainer = document.getElementById("slideTech");
  techContainer.replaceChildren();
  item.tech.forEach((label) => {
    const span = document.createElement("span");
    span.className = "px-2.5 py-1 rounded border border-steel/25 dark:border-platinum/15 bg-[#F7F8F6] dark:bg-navy";
    span.textContent = label;
    techContainer.appendChild(span);
  });

  // Alterna la visibilidad de los mockups (escritorio y móvil)
  desktopFrames.forEach((frame, i) => {
    frame.classList.toggle("opacity-100", i === currentIndex);
    frame.classList.toggle("opacity-0", i !== currentIndex);
  });
  mobileFrames.forEach((frame, i) => {
    frame.classList.toggle("opacity-100", i === currentIndex);
    frame.classList.toggle("opacity-0", i !== currentIndex);
  });

  // Reinicia la barra de progreso de la pestaña activa
  tabs.forEach((tab, i) => {
    const bar = tab.querySelector(".tab-bar");
    bar.classList.remove("progress-fill");
    bar.style.transform = i === currentIndex ? "" : "scaleX(0)";
    tab.classList.toggle("bg-platinum/55", i === currentIndex);
    tab.classList.toggle("dark:bg-navy-card", i === currentIndex);

    if (i === currentIndex) {
      void bar.offsetWidth; // Fuerza reflujo para reiniciar la animación CSS
      bar.classList.add("progress-fill");
    }
  });

  restartAutoPlay();
}

function restartAutoPlay() {
  clearInterval(autoTimer);
  if (!isPaused) {
    autoTimer = setInterval(() => renderSlide(currentIndex + 1), SLIDE_DURATION);
  }
}

if (carousel) {
  document.getElementById("prevSlide").addEventListener("click", () => renderSlide(currentIndex - 1));
  document.getElementById("nextSlide").addEventListener("click", () => renderSlide(currentIndex + 1));

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => renderSlide(Number(tab.dataset.slide)));
  });

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      carousel.classList.toggle("carousel-paused", isPaused);
      pauseBtn.textContent = isPaused ? "Reanudar" : "Pausar";
      restartAutoPlay();
    });
  }

  // Pausa automática mientras el usuario pasa el cursor sobre el carrusel
  carousel.addEventListener("mouseenter", () => {
    if (!isPaused) {
      carousel.classList.add("carousel-paused");
      clearInterval(autoTimer);
    }
  });

  carousel.addEventListener("mouseleave", () => {
    if (!isPaused) {
      carousel.classList.remove("carousel-paused");
      restartAutoPlay();
    }
  });

  // Soporte táctil (deslizar izquierda/derecha en celular)
  let touchStartX = 0;
  carousel.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  carousel.addEventListener("touchend", (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(deltaX) > 45) {
      renderSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
    }
  }, { passive: true });

  renderSlide(0);
}
