---
layout: default
title: Inicio
---
{% include carousel.html %}

<section class="team">
  <h1>Team</h1>
  <p class="lead">Conoce a las personas y la filosofía detrás de {{ site.title }}.</p>
  <div class="grid">
    <a class="card" href="{{ '/sobre-nosotros/' | relative_url }}"><span class="card-num">01</span><h3>Sobre nosotros</h3><span class="card-link">Saber más →</span></a>
    <a class="card" href="{{ '/equipo-humano/' | relative_url }}"><span class="card-num">02</span><h3>Equipo humano</h3><span class="card-link">Saber más →</span></a>
  </div>
</section>
