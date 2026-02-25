document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR scroll & active ---- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    // scrolled class
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    // back-to-top
    document.getElementById('back-top').classList.toggle('show', window.scrollY > 400);

    // active nav link
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
    });
  });

  // hamburger
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  /* ---- BACK TO TOP ---- */
  document.getElementById('back-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- REVEAL on scroll ---- */
  const revealEls = document.querySelectorAll('.reveal, .tl-item');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---- SKILL BARS animate ---- */
  const skillBars = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.pct + '%';
        skillObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ---- COUNTER animation ---- */
  function animateCount(el, target, duration = 1800) {
    let start = 0;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll('.stat-num[data-target]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target, parseInt(e.target.dataset.target));
        countObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(c => countObserver.observe(c));

  /* ---- TYPED text animation hero ---- */
  const typedEl = document.getElementById('typed-text');
  if (typedEl) {
    const phrases = [
      'Automatización Industrial',
      'Mantenimiento Preventivo',
      'Calibración de Equipos',
      'Gestión de Planta',
    ];
    let pi = 0, ci = 0, deleting = false;

    function typeLoop() {
      const phrase = phrases[pi];
      if (!deleting) {
        typedEl.textContent = phrase.slice(0, ci + 1);
        ci++;
        if (ci === phrase.length) {
          deleting = true;
          setTimeout(typeLoop, 1800);
          return;
        }
      } else {
        typedEl.textContent = phrase.slice(0, ci - 1);
        ci--;
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      setTimeout(typeLoop, deleting ? 55 : 90);
    }
    setTimeout(typeLoop, 1200);
  }

  /* ---- MODAL portafolio ---- */
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  document.querySelectorAll('.port-card[data-modal]').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.modal;
      const data = MODAL_DATA[key];
      if (!data) return;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.body;
      modal.classList.add('open');
    });
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  function closeModal() { modal.classList.remove('open'); }

  /* ---- FORM validation & submit ---- */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('form-msg');

      // Basic validation
      const name = form.querySelector('[name="nombre"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const message = form.querySelector('[name="mensaje"]').value.trim();
      const emailRgx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        msg.className = 'error';
        msg.textContent = '⚠ Por favor complete todos los campos requeridos.';
        return;
      }

      if (!emailRgx.test(email)) {
        msg.className = 'error';
        msg.textContent = '⚠ Por favor ingrese un correo electrónico válido.';
        return;
      }

      // Simulate send
      const btn = form.querySelector('.btn-primary');
      btn.textContent = 'Enviando...';
      btn.disabled = true;

      setTimeout(() => {
        msg.className = 'success';
        msg.textContent = '✓ Mensaje enviado correctamente. El Ing. Edwin se pondrá en contacto pronto.';
        form.reset();
        btn.textContent = 'Enviar Mensaje';
        btn.disabled = false;

        setTimeout(() => {
          msg.className = '';
          msg.style.display = 'none';
        }, 5000);
      }, 1200);
    });
  }

  /* ---- Servicio card toggle detail ---- */
  document.querySelectorAll('.servicio-card').forEach(card => {
    card.addEventListener('click', () => {
      const benefits = card.querySelector('.srv-benefits');
      if (!benefits) return;
      const isOpen = benefits.style.maxHeight && benefits.style.maxHeight !== '0px';
      // close all
      document.querySelectorAll('.srv-benefits').forEach(b => { b.style.maxHeight = '0px'; b.style.overflow = 'hidden'; });
      if (!isOpen) {
        benefits.style.maxHeight = benefits.scrollHeight + 'px';
        benefits.style.overflow = 'visible';
      }
    });
  });

});

/* ---- MODAL DATA ---- */
const MODAL_DATA = {
  tetra: {
    title: 'Tecnología Tetra Pak — Envasado Aséptico',
    body: `
      <p>Especialización en el sistema de envasado aséptico Tetra Pak, una de las tecnologías más avanzadas en la industria de bebidas y alimentos.</p>
      <ul>
        <li>✔ Capacitación técnica certificada con Tetra Pak Andina</li>
        <li>✔ Mantenimiento y calibración de equipos de llenado</li>
        <li>✔ Control de esterilización y condiciones asépticas</li>
        <li>✔ Gestión de sensores de presión, temperatura y caudal</li>
      </ul>
      <p style="margin-top:1rem; color: rgba(255,255,255,0.5); font-size:0.85rem;">Empresa: EMBOL S.A. — Santa Cruz, Bolivia</p>
    `
  },
  krones: {
    title: 'Llenadoras & Robots Industriales Krones',
    body: `
      <p>Operación, mantenimiento y calibración de las líneas de producción con equipos de alta tecnología de la marca alemana Krones.</p>
      <ul>
        <li>✔ Llenadoras de 90 y 108 válvulas</li>
        <li>✔ Robots encajonadores automáticos</li>
        <li>✔ Lavadoras de botellas industriales</li>
        <li>✔ Inspectores electrónicos de envases</li>
      </ul>
      <p style="margin-top:1rem; color: rgba(255,255,255,0.5); font-size:0.85rem;">Empresa: EMBOL S.A. — 10 años de experiencia continua</p>
    `
  },
  automatizacion: {
    title: 'Automatización con PLCs y HMI',
    body: `
      <p>Programación y puesta en marcha de sistemas de control automático para procesos industriales.</p>
      <ul>
        <li>✔ Programación de PLCs Micrologix y similares</li>
        <li>✔ Diseño de interfaces HMI con WinCC</li>
        <li>✔ Automatismos neumáticos y electroneumáticos</li>
        <li>✔ Control eléctrico industrial bajo lógica cableada</li>
      </ul>
      <p style="margin-top:1rem; color: rgba(255,255,255,0.5); font-size:0.85rem;">Certificado: Colegio de Ingenieros en Electrónica (CIE)</p>
    `
  },
  textil: {
    title: 'Gestión de Producción — Sector Textil',
    body: `
      <p>Experiencia en la programación y producción industrial textil con maquinaria de precisión europea y japonesa.</p>
      <ul>
        <li>✔ Máquinas de tejido Shima (Japón) y Stoll (Alemania)</li>
        <li>✔ Programación de prototipos y gestión de producción</li>
        <li>✔ Coordinación de equipos y cumplimiento de despacho</li>
        <li>✔ Exportación con estándares internacionales</li>
      </ul>
      <p style="margin-top:1rem; color: rgba(255,255,255,0.5); font-size:0.85rem;">Empresa: ALTIKNITS CONFECCIONES — La Paz, Bolivia (2014–2016)</p>
    `
  },
  sap: {
    title: 'Gestión de Mantenimiento con SAP PM',
    body: `
      <p>Planificación, programación y ejecución de mantenimiento industrial bajo el sistema SAP Plant Maintenance.</p>
      <ul>
        <li>✔ Creación y gestión de órdenes de mantenimiento</li>
        <li>✔ Control de repuestos e inventario técnico</li>
        <li>✔ Indicadores KPIs de mantenimiento y calidad</li>
        <li>✔ Normas SGM NB 12017:2013 (IBNORCA) — Niveles Básico e Intermedio</li>
      </ul>
      <p style="margin-top:1rem; color: rgba(255,255,255,0.5); font-size:0.85rem;">Diplomado: Mantenimiento Industrial — Univalle Santa Cruz (2024)</p>
    `
  },
  seguridad: {
    title: 'Seguridad Industrial — 7 Años Sin Accidentes',
    body: `
      <p>Reconocimiento otorgado por EMBOL S.A. por el cumplimiento riguroso de las normas y reglas de seguridad industrial durante 7 años consecutivos sin accidentes.</p>
      <ul>
        <li>✔ Aplicación de normas ISO 9000, 14000 y 22000</li>
        <li>✔ Buenas prácticas de manufactura (BPM)</li>
        <li>✔ Seguridad en zonas de alto riesgo electromecánico</li>
        <li>✔ Certificado oficial de reconocimiento EMBOL S.A.</li>
      </ul>
      <p style="margin-top:1rem; color: rgba(255,255,255,0.5); font-size:0.85rem;">Reconocimiento: Certificado EMBOL S.A. — Santa Cruz, Bolivia</p>
    `
  }
};
