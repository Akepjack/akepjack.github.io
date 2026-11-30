// Theme, mobile navigation, and publication filters. No external libraries.
const root = document.documentElement;
const themeButton = document.querySelector('#theme');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '☀' : '☾';
  themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}
let savedTheme;
try { savedTheme = localStorage.getItem('cv-theme'); } catch (_) {}
setTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('cv-theme', next); } catch (_) {}
});
const menu = document.querySelector('#menu');
const navlinks = document.querySelector('#navlinks');
function closeMenu() { navlinks.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => { const open = navlinks.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
navlinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
const filters = document.querySelectorAll('.filter');
const publications = document.querySelectorAll('.pub');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(other => { other.classList.toggle('active', other === button); other.setAttribute('aria-pressed', String(other === button)); });
  publications.forEach(pub => { pub.hidden = button.dataset.filter !== 'all' && button.dataset.filter !== pub.dataset.type; });
}));
document.querySelector('#year').textContent = new Date().getFullYear();
