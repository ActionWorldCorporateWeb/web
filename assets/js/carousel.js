(function () {
  var root = document.querySelector('.carousel');
  if (!root) return;
  var slides = root.querySelectorAll('.slide');
  var dots = root.querySelectorAll('.dots button');
  var current = 0, timer;

  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) { s.classList.toggle('active', n === current); });
    dots.forEach(function (d, n) { d.classList.toggle('active', n === current); });
  }
  function start() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    clearInterval(timer);
    timer = setInterval(function () { show(current + 1); }, 6000);
  }
  root.querySelector('.prev').addEventListener('click', function () { show(current - 1); start(); });
  root.querySelector('.next').addEventListener('click', function () { show(current + 1); start(); });
  dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); start(); }); });
  root.addEventListener('mouseenter', function () { clearInterval(timer); });
  root.addEventListener('mouseleave', start);
  start();
})();
