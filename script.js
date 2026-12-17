const root = document.documentElement;
const theme = document.getElementById('theme');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const label = () => { theme.textContent = isDark() ? 'Light mode' : 'Dark mode'; };
theme.hidden = false;
label();
theme.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  label();
});

// Without JavaScript every project stays visible
const choices = document.getElementById('choices');
const buttons = choices.querySelectorAll('button');
const show = (chosen) => buttons.forEach((button) => {
  const on = button === chosen;
  button.setAttribute('aria-pressed', on);
  document.getElementById(button.getAttribute('aria-controls')).hidden = !on;
});
buttons.forEach((button) => button.addEventListener('click', () => show(button)));
choices.hidden = false;
show(buttons[0]);
