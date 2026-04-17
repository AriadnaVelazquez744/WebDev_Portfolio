/* ===== Translations ===== */
const translations = {
  en: {
    "meta.title": "Ariadna — Websites for Local Businesses",
    "meta.desc": "Software engineer building fast, modern, conversion-focused websites for local businesses.",
    "nav.home": "Home", "nav.projects": "Projects", "nav.process": "Process",
    "nav.about": "About", "nav.contact": "Contact",
    "hero.badge": "Available for new projects",
    "hero.title": "I build modern websites that help local businesses get more clients.",
    "hero.subtitle": "Fast, clean, and ready-to-use websites designed for real results.",
    "hero.cta.primary": "View Projects", "hero.cta.secondary": "Contact",
    "projects.title": "Selected Projects",
    "projects.subtitle": "Conversion-focused websites built for local businesses.",
    "projects.viewDemo": "View Demo",
    "p1.title": "Bloom Coffee Shop",
    "p1.desc": "A welcoming landing page that drives in-store visits and online orders.",
    "p2.title": "Northside Dental Clinic",
    "p2.desc": "Trust-building website with online booking and clear service information.",
    "p3.title": "Vega Auto Repair",
    "p3.desc": "Conversion-optimized site that turns local searches into phone calls.",
    "process.title": "How I Work",
    "process.subtitle": "A focused process designed to deliver results quickly.",
    "step1.title": "Research", "step1.desc": "Understand your business, customers, and competitors.",
    "step2.title": "Design", "step2.desc": "Craft clean layouts focused on clarity and conversion.",
    "step3.title": "Build", "step3.desc": "Develop a fast, responsive, SEO-friendly website.",
    "step4.title": "Delivery", "step4.desc": "Launch, train, and optimize for measurable results.",
    "about.title": "About Me",
    "about.body": "Software engineer with a strong foundation in problem-solving and system design, focused on building practical and effective web solutions.",
    "contact.title": "Let's work together",
    "contact.subtitle": "Tell me about your business and I'll reply within 24 hours.",
    "contact.name": "Your name", "contact.email": "Your email", "contact.message": "How can I help?",
    "contact.send": "Send message", "contact.or": "Or email me directly at",
    "footer.rights": "All rights reserved.",
  },
  es: {
    "meta.title": "Ariadna — Sitios Web para Negocios Locales",
    "meta.desc": "Ingeniera de software creando sitios rápidos, modernos y orientados a conversión para negocios locales.",
    "nav.home": "Inicio", "nav.projects": "Proyectos", "nav.process": "Proceso",
    "nav.about": "Sobre mí", "nav.contact": "Contacto",
    "hero.badge": "Disponible para nuevos proyectos",
    "hero.title": "Creo sitios web modernos que ayudan a negocios locales a conseguir más clientes.",
    "hero.subtitle": "Sitios web rápidos, claros y listos para generar resultados reales.",
    "hero.cta.primary": "Ver Proyectos", "hero.cta.secondary": "Contacto",
    "projects.title": "Proyectos Destacados",
    "projects.subtitle": "Sitios web orientados a conversión para negocios locales.",
    "projects.viewDemo": "Ver Demo",
    "p1.title": "Cafetería Bloom",
    "p1.desc": "Una landing acogedora que impulsa visitas y pedidos en línea.",
    "p2.title": "Clínica Dental Northside",
    "p2.desc": "Sitio que genera confianza, con reservas en línea e información clara.",
    "p3.title": "Taller Mecánico Vega",
    "p3.desc": "Sitio optimizado que convierte búsquedas locales en llamadas.",
    "process.title": "Cómo Trabajo",
    "process.subtitle": "Un proceso enfocado para entregar resultados rápidamente.",
    "step1.title": "Investigación", "step1.desc": "Entender tu negocio, clientes y competencia.",
    "step2.title": "Diseño", "step2.desc": "Diseños limpios enfocados en claridad y conversión.",
    "step3.title": "Desarrollo", "step3.desc": "Sitio rápido, responsive y optimizado para SEO.",
    "step4.title": "Entrega", "step4.desc": "Lanzamiento, capacitación y optimización medible.",
    "about.title": "Sobre mí",
    "about.body": "Ingeniera de software con sólida formación en resolución de problemas y diseño de sistemas, enfocada en crear soluciones web prácticas y efectivas.",
    "contact.title": "Trabajemos juntos",
    "contact.subtitle": "Cuéntame sobre tu negocio y te responderé en 24 horas.",
    "contact.name": "Tu nombre", "contact.email": "Tu email", "contact.message": "¿Cómo puedo ayudar?",
    "contact.send": "Enviar mensaje", "contact.or": "O escríbeme directamente a",
    "footer.rights": "Todos los derechos reservados.",
  }
};

/* ===== Data ===== */
const projects = [
  { key: "p1", tags: ["Landing Page", "Local Business", "SEO"] },
  { key: "p2", tags: ["Booking", "Healthcare", "Conversion"] },
  { key: "p3", tags: ["Local SEO", "Lead Gen", "Mobile-first"] },
];
const steps = [
  { key: "step1", icon: "🔍" },
  { key: "step2", icon: "✏️" },
  { key: "step3", icon: "💻" },
  { key: "step4", icon: "🚀" },
];

/* ===== State ===== */
let currentLang = localStorage.getItem("lang") || "en";

/* ===== Render dynamic sections ===== */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = projects.map((p, i) => `
    <article class="card project-card reveal" style="transition-delay:${i * 60}ms">
      <div class="project-thumb"></div>
      <h3 data-key="${p.key}.title"></h3>
      <p data-key="${p.key}.desc"></p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <a href="#" class="project-link"><span data-key="projects.viewDemo"></span> →</a>
    </article>
  `).join("");
}
function renderSteps() {
  const grid = document.getElementById("process-grid");
  grid.innerHTML = steps.map((s, i) => `
    <li class="reveal" style="transition-delay:${i * 80}ms">
      <div class="card step-card">
        <div class="step-icon">${s.icon}</div>
        <div class="step-num">0${i + 1}</div>
        <h3 data-key="${s.key}.title"></h3>
        <p data-key="${s.key}.desc"></p>
      </div>
    </li>
  `).join("");
}

/* ===== i18n ===== */
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  const dict = translations[lang];

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    const attr = el.getAttribute("data-key-attr");
    if (!dict[key]) return;
    if (attr) el.setAttribute(attr, dict[key]);
    else el.textContent = dict[key];
  });

  document.getElementById("lang-label").textContent = lang === "en" ? "EN" : "ES";
}

/* ===== Theme ===== */
function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
  document.getElementById("theme-icon").textContent = theme === "dark" ? "☀️" : "🌙";
}
function initTheme() {
  const saved = localStorage.getItem("theme");
  const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(saved || (sysDark ? "dark" : "light"));
}

/* ===== Reveal on scroll ===== */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ===== Init ===== */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  renderProjects();
  renderSteps();
  setLanguage(currentLang);
  initTheme();
  initReveal();

  document.getElementById("lang-toggle").addEventListener("click", () => {
    setLanguage(currentLang === "en" ? "es" : "en");
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    setTheme(document.body.classList.contains("dark") ? "light" : "dark");
  });
  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert(currentLang === "en" ? "Thanks! I'll be in touch soon." : "¡Gracias! Te contactaré pronto.");
    e.target.reset();
  });
});
