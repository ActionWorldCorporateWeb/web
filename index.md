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

<section class="team" id="clientes-destacados">
  <h1>Clientes destacados</h1>
  {% include destacados.html items=site.data.destacados.clientes %}
</section>

<section class="team" id="management-musical">
  <h1>Management y producción musical propia</h1>
  {% include destacados.html items=site.data.destacados.management %}
</section>
