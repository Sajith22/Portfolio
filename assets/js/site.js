// Theme toggle
const root = document.documentElement;
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
function syncThemeButton() {
  const dark = root.getAttribute('data-theme') === 'dark';
  // The button names the theme you will switch to
  themeIcon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  themeLabel.textContent = dark ? 'Light' : 'Dark';
}
syncThemeButton();
document.getElementById('theme-toggle').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  syncThemeButton();
});

// Mobile menu
const menuBtn = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// Local time in Sri Lanka (home page only)
const lk = document.getElementById('lk-time');
if (lk) {
  const tick = () => {
    const t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Colombo' }).format(new Date());
    lk.textContent = 'Sri Lanka, ' + t + ' local time';
  };
  tick(); setInterval(tick, 30000);
}

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contact form → prefilled email (home page only)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const body = `${v('cf-message')}\n\n— ${v('cf-name')} (${v('cf-email')})`;
    window.location.href = 'mailto:sajithlk22@gmail.com'
      + '?subject=' + encodeURIComponent(v('cf-subject'))
      + '&body=' + encodeURIComponent(body);
    form.style.display = 'none';
    document.getElementById('form-success').classList.add('show');
  });
}
