(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;

  // El carrusel ocupa la pantalla menos la cabecera fija (su alto cambia en móvil/escritorio/menú abierto).
  function setHeaderHeight() {
    if (header.classList.contains('menu-open')) return; // el menú desplegado no debe redimensionar el carrusel
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
  setHeaderHeight();
  if (window.ResizeObserver) new ResizeObserver(setHeaderHeight).observe(header);
  else window.addEventListener('resize', setHeaderHeight);

  var btn = document.querySelector('.menu-toggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var open = header.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
})();
