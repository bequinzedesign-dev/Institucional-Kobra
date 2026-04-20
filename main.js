/* ============================================================
   KOBRA – Landing Page JS | v1.0
   ============================================================ */

(function () {
  'use strict';

  /* ── NAVBAR SCROLL ─────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ── HAMBURGER MENU ─────────────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger?.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
  mobileMenu?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    })
  );

  /* ── SCROLL REVEAL ──────────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  /* ── COUNTER ANIMATION ──────────────────────────────────── */
  function animateCount(el) {
    const raw    = el.dataset.target;
    const isPlus = raw.includes('+');
    const target = parseInt(raw.replace(/[^0-9]/g, ''), 10);
    const dur    = 1600;
    const start  = performance.now();
    function step(now) {
      const t   = Math.min((now - start) / dur, 1);
      const val = Math.round(easeOutExpo(t) * target);
      el.textContent = isPlus ? '+' + val : val;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

  /* ── FEIRAS TABS ────────────────────────────────────────── */
  const tabs  = document.querySelectorAll('.feira-tab');
  const cards = document.querySelectorAll('.feira-card');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      cards.forEach(c => {
        if (filter === 'all' || c.dataset.type === filter) {
          c.classList.add('visible');
        } else {
          c.classList.remove('visible');
        }
      });
    });
  });

  /* ── SMOOTH SCROLL FOR ANCHORS ──────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72;
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── ACTIVE NAV LINK ────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.remove('active-link');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active-link');
    });
  }, { passive: true });

  /* ── PARTICLES HERO ─────────────────────────────────────── */
  function initParticles() {
    const container = document.querySelector('.hero-particles');
    if (!container) return;
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.style.cssText = `
        position:absolute;
        width:${2+Math.random()*3}px;
        height:${2+Math.random()*3}px;
        border-radius:50%;
        background:rgba(175,196,70,${0.2+Math.random()*.4});
        left:${Math.random()*100}%;
        top:${Math.random()*100}%;
        animation: float ${3+Math.random()*4}s ease-in-out ${Math.random()*3}s infinite;
      `;
      container.appendChild(p);
    }
  }
  initParticles();

  /* ── WORLD MAP DOTS ─────────────────────────────────────── */
  const countries = [
    { name: 'Alemanha',          x: 51.7, y: 28 },
    { name: 'Arábia Saudita',    x: 62,   y: 43 },
    { name: 'África do Sul',     x: 56,   y: 72 },
    { name: 'Argentina',         x: 32,   y: 77 },
    { name: 'Bangladesh',        x: 76,   y: 43 },
    { name: 'Bolívia',           x: 31,   y: 68 },
    { name: 'Brasil',            x: 34,   y: 68 },
    { name: 'Canadá',            x: 19,   y: 24 },
    { name: 'Chile',             x: 28,   y: 76 },
    { name: 'Colômbia',          x: 27,   y: 57 },
    { name: 'Egito',             x: 55,   y: 38 },
    { name: 'Espanha',           x: 47,   y: 33 },
    { name: 'EUA',               x: 20,   y: 32 },
    { name: 'França',            x: 49,   y: 30 },
    { name: 'Índia',             x: 71,   y: 42 },
    { name: 'Itália',            x: 52,   y: 32 },
    { name: 'México',            x: 19,   y: 40 },
    { name: 'Paraguai',          x: 32,   y: 71 },
    { name: 'Peru',              x: 27,   y: 64 },
    { name: 'Polônia',           x: 53,   y: 27 },
    { name: 'Rússia',            x: 65,   y: 22 },
    { name: 'Turquia',           x: 57,   y: 33 },
    { name: 'Uruguai',           x: 33,   y: 76 },
    { name: 'Holanda',           x: 50,   y: 28 },
    { name: 'Hungria',           x: 53,   y: 29 },
    { name: 'Costa Rica',        x: 22,   y: 50 },
    { name: 'Guatemala',         x: 20,   y: 46 },
    { name: 'Honduras',          x: 21,   y: 47 },
    { name: 'Tanzânia',          x: 58,   y: 60 },
    { name: 'Equador',           x: 25,   y: 60 },
  ];

  const svg = document.getElementById('worldMapSvg');
  if (svg) {
    countries.forEach(c => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      const cx = (c.x / 100) * 1200;
      const cy = (c.y / 100) * 560;
      // pulse ring
      const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ring.setAttribute('cx', cx);
      ring.setAttribute('cy', cy);
      ring.setAttribute('r', '10');
      ring.setAttribute('fill', 'none');
      ring.setAttribute('stroke', '#AFC446');
      ring.setAttribute('stroke-width', '1.5');
      ring.setAttribute('opacity', '0.4');
      ring.style.animation = `svgPulse ${2+Math.random()}s ease-in-out infinite`;
      // dot
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
      dot.setAttribute('r', c.name === 'Brasil' ? '6' : '4');
      dot.setAttribute('fill', c.name === 'Brasil' ? '#AFC446' : '#1F497A');
      dot.setAttribute('stroke', c.name === 'Brasil' ? '#AFC446' : '#AFC446');
      dot.setAttribute('stroke-width', '1.5');
      // tooltip
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      title.textContent = c.name;
      g.appendChild(ring);
      g.appendChild(dot);
      g.appendChild(title);
      g.style.cursor = 'pointer';
      svg.appendChild(g);
    });
  }

})();
