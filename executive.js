(() => {
  const button = document.getElementById('themeToggle');
  if (!button) return;
  let theme = 'light';
  try { if (localStorage.getItem('portfolio-theme') === 'dark') theme = 'dark'; } catch {}
  function apply() {
    document.documentElement.dataset.theme = theme;
    button.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
  apply();
  button.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
    apply();
  });
})();
