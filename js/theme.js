// js/theme.js
export function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggleBtn.textContent = '🌙 Тёмная';
  } else {
    themeToggleBtn.textContent = '☀️ Светлая';
  }

  themeToggleBtn.addEventListener('click', function() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    
    if (isLight) {
      themeToggleBtn.textContent = '🌙 Тёмная';
      localStorage.setItem('theme', 'light');
    } else {
      themeToggleBtn.textContent = '☀️ Светлая';
      localStorage.setItem('theme', 'dark');
    }
  });
}