document.addEventListener('DOMContentLoaded', () => {

  const nav = document.getElementById('nav');

  const hamburger = document.getElementById('hamburger');

  const navLinks = document.querySelector('.nav__links');

  const themeToggle = document.getElementById('themeToggle');

  document.addEventListener('DOMContentLoaded', () => {

  /* DARK MODE */

  const themeToggle = document.getElementById('themeToggle');

  themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

    if(document.body.classList.contains('dark-mode')){

      themeToggle.textContent = '☀';

      localStorage.setItem('theme', 'dark');

    } else {

      themeToggle.textContent = '🌙';

      localStorage.setItem('theme', 'light');

    }

  });

  /* SAVE MODE */

  if(localStorage.getItem('theme') === 'dark'){

    document.body.classList.add('dark-mode');

    themeToggle.textContent = '☀';

  }

});

  /* NAV SCROLL */

  window.addEventListener('scroll', () => {

    if(window.scrollY > 50){
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

  });

  /* MOBILE MENU */

hamburger.addEventListener('click', () => {

  navLinks.classList.toggle('open');

  hamburger.classList.toggle('active');

});
  
  /* DARK MODE */

  themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

    if(document.body.classList.contains('dark-mode')){

      themeToggle.textContent = '☀';

      localStorage.setItem('theme', 'dark');

    } else {

      themeToggle.textContent = '🌙';

      localStorage.setItem('theme', 'light');

    }

  });

  /* LOAD SAVED THEME */

  if(localStorage.getItem('theme') === 'dark'){

    document.body.classList.add('dark-mode');

    themeToggle.textContent = '☀';

  }

  /* SCROLL REVEAL */

  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if(entry.isIntersecting){

        entry.target.classList.add('visible');

      }

    });

  });

  reveals.forEach(el => observer.observe(el));

});