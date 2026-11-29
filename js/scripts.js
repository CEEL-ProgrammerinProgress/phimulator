// Cierra el menú de navegación en móvil al tocar un enlace
document.querySelectorAll('#navbarSupportedContent .nav-link, #navbarSupportedContent .btn').forEach(link => {
  link.addEventListener('click', () => {
    const nav = document.getElementById('navbarSupportedContent');
    if (nav.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});
