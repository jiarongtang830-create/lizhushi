const nav = document.querySelector('.cinema-nav');
const menu = document.querySelector('#site-menu');
const menuButton = document.querySelector('#menu-open');

function updateNav(){
  nav.classList.toggle('scrolled', window.scrollY > 50);
}
addEventListener('scroll', updateNav, {passive:true});
updateNav();
menuButton.addEventListener('click', () => {
  if(typeof menu.showModal === 'function') menu.showModal();
  else location.hash = 'work';
});
menu.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => menu.close()));
