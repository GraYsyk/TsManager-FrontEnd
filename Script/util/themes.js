export function toggleTheme(){
  const btn = document.querySelector('.theme-switch-btn');
  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');

    document.querySelector('.icon-sun').style.display = isDark ? 'none' : 'block';
    document.querySelector('.icon-moon').style.display = isDark ? 'block' : 'none';
  });
}