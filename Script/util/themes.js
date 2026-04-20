export function toggleTheme(){
  const btn = document.querySelector('.theme-switch-btn');

  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');

    document.querySelector('.icon-sun').style.display = isDark ? 'none' : 'inline-block';
    document.querySelector('.icon-moon').style.display = isDark ? 'inline-block' : 'none';

    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

export function loadTheme(){
  if(localStorage.getItem('theme') === 'dark'){
    document.body.classList.add('dark');
    document.querySelector('.icon-sun').style.display = 'none';
    document.querySelector('.icon-moon').style.display = 'inline-block';
  }
}