(() => {
  const byId = id => document.getElementById(id);
  const root = document.documentElement;
  const menu = byId('menu');
  const nav = byId('nav');
  const theme = byId('theme');
  function setTheme(value) {
    root.dataset.theme = value;
    theme.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
  try {setTheme(localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light');}
  catch {setTheme('light');}
  theme.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try {localStorage.setItem('portfolio-theme', root.dataset.theme);} catch {}
  });
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    toggleMenu(open);
    if (open) nav.querySelector('a').focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('header')) toggleMenu(false);
  });
  window.addEventListener('resize', () => toggleMenu(false));
  menu.hidden = theme.hidden = false;
  root.classList.add('js');

  const choices = document.querySelectorAll('[data-index]');
  const labels = document.querySelectorAll('[data-node]');
  const routes = document.querySelectorAll('.process');
  const nodes = [["Order","Receipt","Payment"],["Order","Fulfilment","Collection"],["Journal","Review","Reporting"]];
  const selectFlow = index => {
    choices.forEach((button, j) => button.setAttribute('aria-pressed', String(j === index)));
    labels.forEach((node, j) => node.textContent = nodes[index][j]);
    byId('number').textContent = '0' + (index + 1) + ' / 03';
    byId('flowTitle').textContent = choices[index].getAttribute('aria-label');
  };
  choices.forEach((button,index) => button.addEventListener('click', () => selectFlow(index)));
  document.querySelector('.selectors').hidden = false;
  document.querySelector('.flow-link').addEventListener('click', () => {
    routes.forEach((route, j) => route.open = choices[j].getAttribute('aria-pressed') === 'true');
  });
  routes.forEach((route, j) => route.addEventListener('toggle', () => {
    if (route.open) selectFlow(j);
  }));

  const money = new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0});
  function illustrate(field, amount, message, describe) {
    const input = byId(field);
    input.disabled = false;
    const update = () => {
      const value = Number(input.value);
      const formatted = money.format(value);
      byId(amount).textContent = formatted;
      input.setAttribute('aria-valuetext', formatted);
      byId(message).textContent = describe(value);
    };
    input.addEventListener('input', update);
    update();
  }
  illustrate('amount','bill','decision', value => value > 10000 ? 'Second approval required' : 'Standard approval route');
  illustrate('payable','balance','variance', value => {
    const delta = value - 50000;
    if (!delta) return 'Balances match · No variance';
    return money.format(Math.abs(delta)) + (delta > 0 ? ' excess' : ' short') + ' · Review entries';
  });

  const progress = document.querySelector('.progress');
  const links = Array.from(nav.querySelectorAll('a'));
  const sections = links.map(a => byId(a.hash.slice(1)));
  function updateProgress() {
    const distance = Math.max(1,root.scrollHeight - innerHeight);
    progress.style.transform = 'scaleX(' + Math.min(1,Math.max(0,scrollY / distance)) + ')';
    const active = sections.reduce((last, item, j) => item.getBoundingClientRect().top <= 125 ? j : last, -1);
    links.forEach((link,j) => {
      if (active === j) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll',updateProgress,{passive:true});
  window.addEventListener('resize',updateProgress);
  updateProgress();
})();
