/* ============================================================
   landing.js — interacciones de la landing CLARA
   Depende de: lucide, AOS, Typed.js, tsParticles, Chart.js, GSAP + ScrollTrigger
   (todos cargados via CDN antes de este script)
   ============================================================ */

// ───────────── Lucide icons ─────────────
if (window.lucide) lucide.createIcons();

// ───────────── Nav scroll + mobile toggle ─────────────
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const onScroll = () => {
  if (window.scrollY > 24) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ───────────── AOS ─────────────
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
  disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
});

// ───────────── Typed.js hero ─────────────
new Typed('#typed', {
  strings: [
    '¿En qué se gasta tu plata?',
    '¿Quién contrata en tu municipio?',
    '¿Por qué tu calle sigue sin pavimentar?',
    '¿En qué se gasta tu plata?',
  ],
  typeSpeed: 55,
  backSpeed: 25,
  backDelay: 2400,
  startDelay: 500,
  loop: true,
  smartBackspace: true,
  cursorChar: '',
  onBegin: () => { document.getElementById('cursor').style.display = 'inline-block'; },
});

// ───────────── tsParticles (sutil) ─────────────
if (window.tsParticles) {
  tsParticles.load('tsparticles', {
    fpsLimit: 60,
    background: { color: 'transparent' },
    particles: {
      number: { value: 38, density: { enable: true, area: 900 } },
      color: { value: ['#473982', '#9e91d6', '#6f63b7'] },
      opacity: { value: { min: 0.08, max: 0.28 } },
      size: { value: { min: 1, max: 2.5 } },
      move: { enable: true, speed: 0.35, direction: 'none', random: true, outModes: { default: 'out' } },
      links: {
        enable: true,
        distance: 140,
        color: '#9e91d6',
        opacity: 0.10,
        width: 1,
      },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        resize: true,
      },
      modes: { grab: { distance: 160, links: { opacity: 0.25 } } },
    },
    detectRetina: true,
  });
}

// ───────────── Counters (GSAP ScrollTrigger) ─────────────
gsap.registerPlugin(ScrollTrigger);

const formatNumber = (val, decimals, format) => {
  if (format === 'thousands') {
    return Math.round(val).toLocaleString('es-CO');
  }
  return val.toFixed(decimals);
};

document.querySelectorAll('.counter').forEach(el => {
  const target = parseFloat(el.dataset.target);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const format = el.dataset.format || '';
  const obj = { val: 0 };

  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = formatNumber(obj.val, decimals, format); },
        onComplete: () => { el.textContent = formatNumber(target, decimals, format); },
      });
    },
  });
});

// ───────────── Charts ─────────────
const violet = '#473982';
const violetLight = '#9e91d6';
const violetWash = 'rgba(71, 57, 130, 0.08)';
const ink = '#01011b';
const muted = '#717a94';
const slate = '#dbd7da';

Chart.defaults.font.family = "'Inter', system-ui, -apple-system, sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = muted;

// Tipos de contrato (donut)
const ctxTipos = document.getElementById('chartTipos');
if (ctxTipos) {
  new Chart(ctxTipos, {
    type: 'doughnut',
    data: {
      labels: ['Prestación de servicios', 'Otros tipos'],
      datasets: [{
        data: [87.01, 12.99],
        backgroundColor: [violet, '#ecedf2'],
        borderColor: '#fffcfc',
        borderWidth: 4,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      animation: { animateRotate: true, duration: 1400, easing: 'easeOutQuart' },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 10, boxHeight: 10, padding: 16, color: ink, font: { size: 12, weight: '500' } },
        },
        tooltip: {
          backgroundColor: ink,
          titleColor: '#fffcfc',
          bodyColor: '#fffcfc',
          padding: 12,
          borderColor: violet,
          borderWidth: 1,
          displayColors: false,
          callbacks: { label: (c) => ` ${c.label}: ${c.parsed}%` },
        },
      },
    },
  });
}

// Modalidad (horizontal bar)
const ctxMod = document.getElementById('chartModalidad');
if (ctxMod) {
  new Chart(ctxMod, {
    type: 'bar',
    data: {
      labels: ['Contratación Directa', 'Otras modalidades'],
      datasets: [{
        data: [79.08, 20.92],
        backgroundColor: [violet, violetLight],
        borderRadius: 4,
        borderSkipped: false,
        barThickness: 36,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 1400, easing: 'easeOutQuart' },
      scales: {
        x: {
          beginAtZero: true,
          max: 100,
          grid: { color: slate, drawBorder: false },
          ticks: { callback: (v) => v + '%', color: muted, font: { size: 11 } },
        },
        y: {
          grid: { display: false, drawBorder: false },
          ticks: { color: ink, font: { size: 13, weight: '500' } },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: ink,
          titleColor: '#fffcfc',
          bodyColor: '#fffcfc',
          padding: 12,
          borderColor: violet,
          borderWidth: 1,
          displayColors: false,
          callbacks: { label: (c) => ` ${c.parsed.x}% de los contratos` },
        },
      },
    },
  });
}

// ───────────── Signal cards toggle ─────────────
document.querySelectorAll('.signal-card').forEach(card => {
  const toggle = card.querySelector('.signal-toggle');
  card.addEventListener('click', () => {
    const opened = card.classList.toggle('open');
    toggle.childNodes[0].nodeValue = opened ? 'Ocultar detalle ' : 'Ver cómo se detecta ';
  });
});

// ───────────── Hero glow parallax (subtle) ─────────────
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.to('.hero-glow', {
    yPercent: 20,
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
  });
  gsap.to('.hero-glow.alt', { yPercent: -15, scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.8 } });
}
