(function () {
  var btn = document.querySelector('.menu-toggle');
  var header = document.querySelector('.site-header');
  if (!btn || !header) return;
  btn.addEventListener('click', function () {
    var open = header.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
})();
