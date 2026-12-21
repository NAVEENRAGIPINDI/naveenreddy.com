/* ============================================================
   NAVEEN RAGIPINDI — PORTFOLIO
   script.js  — Violet & Electric Blue Theme
   ============================================================ */

/* ── INJECT SCROLL PROGRESS BAR ── */
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress-bar';
document.body.prepend(progressBar);

/* ── NAV: scroll state + active link + hamburger ── */
(function () {
  const navbar     = document.getElementById('navbar');
  const backTop    = document.getElementById('backTop');
  const toggle     = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks   = document.querySelectorAll('.nav-links a');
  const sections   = document.querySelectorAll('section[id], div[id]');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;

    /* ── Scroll progress bar ── */
    const pct = docH > 0 ? (y / docH) * 100 : 0;
    progressBar.style.width = pct + '%';

    /* ── Back to top ── */
    backTop.classList.toggle('show', y > 400);

    /* ── Neon glass border on scroll ── */
    navbar.classList.toggle('nav-scrolled', y > 60);

    /* ── Active nav link (pill highlight) ── */
    let current = '';
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 110) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });

  }, { passive: true });

  /* ── Hamburger ── */
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
})();

/* ── REVEAL ON SCROLL ── */
(function () {
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const siblings = Array.from(e.target.parentElement.querySelectorAll('.reveal'));
        const idx = siblings.indexOf(e.target);
        e.target.style.transitionDelay = (idx * 80) + 'ms';
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => io.observe(el));
})();

/* ── COUNTER ANIMATION ── */
(function () {
  const nums  = document.querySelectorAll('.cs-num[data-target]');
  let ran = false;
  const strip = document.querySelector('.counter-strip');
  if (!strip) return;

  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !ran) {
      ran = true;
      nums.forEach(el => {
        const target = +el.dataset.target;
        const duration = 1400;
        const start = performance.now();
        function step(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(ease * target);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }
  }, { threshold: 0.4 });

  io.observe(strip);
})();

/* Contact form: HTTPS submission to configured Formspree endpoint. */
async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const status = document.getElementById('formStatus');
  const button = form.querySelector('button[type="submit"]');
  if (button.disabled || !form.reportValidity()) return;
  const endpoint = form.dataset.endpoint;
  if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
    status.textContent = 'Online enquiries are not yet enabled. Please use the Email Me link.';
    return;
  }
  const data = new FormData(form);
  for (const key of ['name', 'email', 'message']) {
    if (!String(data.get(key) || '').trim()) {
      status.textContent = 'Please complete all required fields.';
      return;
    }
  }
  button.disabled = true;
  status.textContent = 'Sending your enquiry…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      credentials: 'omit',
      redirect: 'error',
      signal: controller.signal
    });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    status.textContent = '';
    form.classList.add('hidden');
    document.getElementById('formSuccess').classList.add('show');
  } catch {
    status.textContent = 'We could not confirm delivery. Please try again or use the Email Me link.';
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
  }
}

/* ── SMOOTH ANCHOR SCROLL (offset for fixed nav) ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById('navbar').offsetHeight;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH - 12;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
