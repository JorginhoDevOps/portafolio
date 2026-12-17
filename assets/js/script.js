/* Portafolio — Jorge Armando Moreno Vargas */

/* ---------- Año del pie de página ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Resaltar en el menú la sección que se está viendo ---------- */
const enlacesInternos = document.querySelectorAll(".nav__link[data-sec]");

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      enlacesInternos.forEach((enlace) => {
        enlace.classList.toggle("is-active", enlace.dataset.sec === entrada.target.id);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });

["inicio", "proyectos", "contacto"].forEach((id) => {
  observador.observe(document.getElementById(id));
});

/* ---------- Menú móvil ---------- */
const nav = document.getElementById("nav");
const botonMenu = document.getElementById("navToggle");

function cambiarMenu(abierto) {
  nav.classList.toggle("is-open", abierto);
  botonMenu.setAttribute("aria-expanded", String(abierto));
  botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  botonMenu.textContent = abierto ? "✕" : "☰";
}

botonMenu.addEventListener("click", () => {
  cambiarMenu(!nav.classList.contains("is-open"));
});

nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) cambiarMenu(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cambiarMenu(false);
});

/* ---------- Tema claro / oscuro ---------- */
const raiz = document.documentElement;
const botonTema = document.getElementById("themeBtn");

function esOscuro() {
  return raiz.dataset.theme === "dark" ||
    (!raiz.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
}

function pintarBotonTema() {
  botonTema.textContent = esOscuro() ? "☀️" : "🌙";
}

// Si el navegador bloquea el almacenamiento, el botón funciona igual
try {
  const guardado = localStorage.getItem("theme");
  if (guardado) raiz.dataset.theme = guardado;
} catch (e) {}

botonTema.addEventListener("click", () => {
  raiz.dataset.theme = esOscuro() ? "light" : "dark";
  try { localStorage.setItem("theme", raiz.dataset.theme); } catch (e) {}
  pintarBotonTema();
});

pintarBotonTema();
