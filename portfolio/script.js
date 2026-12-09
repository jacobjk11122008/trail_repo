/* ==========================================================================
   DARK BLOOD PORTFOLIO — INTERACTIVITY & ANIMATIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initParticleCanvas();
  initNavigation();
  initScrollRevealAndSkills();
  initProjectFilters();
  initTimelineFilters();
  initProjectModal();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Cinematic Preloader
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  document.body.classList.add('loading');

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.remove('loading');
    }, 950);
  });

  // Fallback in case load event already fired
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 1800);
}

/* --------------------------------------------------------------------------
   2. Animated Dark-Crimson Particle Canvas
   -------------------------------------------------------------------------- */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: width * 0.5, y: height * 0.5, active: false };
  const particleCount = Math.min(72, Math.floor((width * height) / 22000));
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35 - 0.12,
      radius: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.55 + 0.2,
    });
  }

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Draw ember node
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(225, 22, 52, ${p.alpha})`;
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 125) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(180, 0, 28, ${(1 - dist / 125) * 0.16})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Subtle mouse attraction glow
      if (mouse.active) {
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(255, 30, 60, ${(1 - mdist / 150) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

/* --------------------------------------------------------------------------
   3. Sticky Navigation, Active Link Highlight & Mobile Menu
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight active section
    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}

/* --------------------------------------------------------------------------
   4. Scroll Reveal & Animated Skill Progress Bars
   -------------------------------------------------------------------------- */
function initScrollRevealAndSkills() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-fade');
  const skillItems = document.querySelectorAll('.skill-item');

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  const skillObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const item = entry.target;
          const pct = item.getAttribute('data-progress');
          const fill = item.querySelector('.progress-fill');
          if (fill && pct) {
            fill.style.width = `${pct}%`;
          }
          obs.unobserve(item);
        }
      });
    },
    { threshold: 0.25 }
  );

  skillItems.forEach((item) => skillObserver.observe(item));
}

/* --------------------------------------------------------------------------
   5. Project & Timeline Filtering
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden-item');
        } else {
          card.classList.add('hidden-item');
        }
      });
    });
  });
}

function initTimelineFilters() {
  const timelineBtns = document.querySelectorAll('.timeline-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');

  timelineBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      timelineBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-tfilter');
      timelineItems.forEach((item) => {
        const type = item.getAttribute('data-type');
        if (filter === 'all' || type === filter) {
          item.classList.remove('hidden-item');
        } else {
          item.classList.add('hidden-item');
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Project Architecture Inspection Modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  const inspectBtns = document.querySelectorAll('.project-inspect');

  const projectSpecs = {
    'obsidian-mesh': {
      tag: 'SYSTEMS // 2026',
      title: 'Obsidian Mesh',
      desc: 'A zero-trust service mesh utilizing kernel-level eBPF socket redirection and mutual TLS 1.3 attestation. Built to eliminate sidecar proxy bottlenecks in high-throughput financial clusters.',
      metrics: [
        { val: '1.4M/s', label: 'THROUGHPUT' },
        { val: '175μs', label: 'P99 OVERHEAD' },
        { val: '0-Trust', label: 'SPIFFE/MTLS' },
      ],
      tags: ['Rust', 'eBPF', 'Envoy', 'gRPC', 'Linux Kernel'],
    },
    'crimson-engine': {
      tag: 'WEBGPU // 2025',
      title: 'Crimson Engine',
      desc: 'A browser-native GPU compute & telemetry engine rendering over two million live network packet trajectories at 120Hz using instanced compute shaders and custom signed-distance-field typography.',
      metrics: [
        { val: '2.1M', label: 'VECTORS/FRAME' },
        { val: '120Hz', label: 'TARGET FPS' },
        { val: '8.2ms', label: 'FRAME BUDGET' },
      ],
      tags: ['WebGPU', 'GLSL', 'WGSL', 'TypeScript', 'WASM'],
    },
    'nocturne-vault': {
      tag: 'CRYPTO // 2025',
      title: 'Nocturne Vault',
      desc: 'Post-quantum threshold key management platform orchestrating ML-KEM and Ed25519 signing ceremonies across geographically distributed hardware security modules.',
      metrics: [
        { val: 'ML-KEM', label: 'POST-QUANTUM' },
        { val: '3-of-5', label: 'QUORUM MPC' },
        { val: 'FIPS-3', label: 'HSM BACKED' },
      ],
      tags: ['Go', 'Rust', 'HSM', 'Zero-Knowledge', 'gRPC'],
    },
    'vortex-stream': {
      tag: 'LEDGER // 2024',
      title: 'Vortex Stream',
      desc: 'Deterministic C++20 event-sourcing ledger engineered for institutional order routing, featuring wait-free SPSC ring buffers and real-time ClickHouse analytical mirrors.',
      metrics: [
        { val: '420ns', label: 'CORE MATCH' },
        { val: '99.999%', label: 'AVAILABILITY' },
        { val: '18TB', label: 'DAILY VOLUME' },
      ],
      tags: ['C++20', 'Kafka', 'ClickHouse', 'Kubernetes'],
    },
    'bloodline-studio': {
      tag: 'AUDIO-VISUAL // 2024',
      title: 'Bloodline Studio',
      desc: 'Generative modular audio synthesizer and reactive raymarched shader studio running entirely in-browser via WebAssembly DSP modules and WebAudio AudioWorklets.',
      metrics: [
        { val: '<3ms', label: 'AUDIO LATENCY' },
        { val: '64-bit', label: 'DSP PRECISION' },
        { val: '4K', label: 'SHADER OUTPUT' },
      ],
      tags: ['Three.js', 'WebAudio', 'WebAssembly', 'GLSL'],
    },
    'aether-guard': {
      tag: 'SEC-AI // 2024',
      title: 'Aether Guard',
      desc: 'Autonomous runtime threat-hunting daemon ingesting eBPF syscall streams into a quantized PyTorch transformer to isolate anomalous container behavior in milliseconds.',
      metrics: [
        { val: '14ms', label: 'DETECTION TIME' },
        { val: '0.02%', label: 'FALSE POSITIVES' },
        { val: 'INT8', label: 'QUANTIZED AI' },
      ],
      tags: ['Python', 'PyTorch', 'eBPF', 'Kubernetes'],
    },
  };

  function openModal(key) {
    const spec = projectSpecs[key];
    if (!spec) return;

    document.getElementById('modal-tag').textContent = spec.tag;
    document.getElementById('modal-title').textContent = spec.title;
    document.getElementById('modal-desc').textContent = spec.desc;

    const metricsEl = document.getElementById('modal-metrics');
    metricsEl.innerHTML = spec.metrics
      .map(
        (m) =>
          `<div class="modal-metric-box"><strong>${m.val}</strong><span>${m.label}</span></div>`
      )
      .join('');

    const tagsEl = document.getElementById('modal-tags');
    tagsEl.innerHTML = spec.tags.map((t) => `<span>${t}</span>`).join('');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  inspectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-project'));
    });
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   7. Interactive Contact Form
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      feedback.classList.add('error');
      feedback.textContent = 'ERR // Please complete all required fields before transmitting.';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.classList.add('error');
      feedback.textContent = 'ERR // Invalid email format detected.';
      return;
    }

    submitBtn.disabled = true;
    const btnSpan = submitBtn.querySelector('span');
    const originalText = btnSpan.textContent;
    btnSpan.textContent = 'Encrypting & Transmitting...';

    setTimeout(() => {
      submitBtn.disabled = false;
      btnSpan.textContent = originalText;
      feedback.classList.add('success');
      feedback.textContent = `ACK // Transmission received from ${name}. (Demo mode — no external request sent.)`;
      form.reset();
    }, 800);
  });
}
