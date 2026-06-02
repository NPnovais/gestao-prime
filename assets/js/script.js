const btntoggle = document.getElementById('menu-toggle');
const menuNav = document.getElementById('menu-nav');

btntoggle.addEventListener('click', () => {
  // alert('clicou')
  menuNav.classList.toggle('show');
});

window.addEventListener('click', (e) => {
  if (!menuNav.contains(e.target) && !btntoggle.contains(e.target)) {
    menuNav.classList.remove('show');
  }
});
 
 

