// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

// Menu tabs
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.menu-panel');
tabs.forEach(tab => tab.addEventListener('click', () => {
  const key = tab.dataset.tab;
  tabs.forEach(t => {
    const active = t === tab;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  panels.forEach(p => p.classList.toggle('is-active', p.dataset.panel === key));
}));

// Reservation form (client-side only; connect to a backend when available)
const form = document.getElementById('reservation-form');
const status = form.querySelector('.form-status');
form.addEventListener('submit', e => {
  e.preventDefault();
  const required = form.querySelectorAll('[required]');
  const missing = [...required].find(el => !el.value.trim());
  if (missing) {
    status.className = 'form-status';
    status.textContent = 'Please complete all required fields.';
    missing.focus();
    return;
  }
  status.className = 'form-status ok';
  status.textContent = 'Thank you! We will confirm your request shortly.';
  form.reset();
});
