---
layout: page
title: Equipo humano
permalink: /equipo-humano/
---
<p class="lead">Las personas detrás de {{ site.title }}.</p>

<div class="team-grid">
  {% for m in site.data.equipo %}
  <article class="member">
    {% if m.photo %}
      <img class="member-photo" src="{{ m.photo | relative_url }}" alt="{{ m.name }}">
    {% else %}
      <div class="member-photo placeholder" role="img" aria-label="Foto pendiente de {{ m.name }}">{{ m.name | slice: 0, 1 }}</div>
    {% endif %}
    <h3>{{ m.name }}</h3>
    <p class="member-role{% unless m.role %} pending{% endunless %}">{{ m.role | default: "Cargo por definir" }}</p>
    <ul class="member-contact">
      <li><a href="mailto:{{ m.email }}">{{ m.email }}</a></li>
      <li{% unless m.phone %} class="pending"{% endunless %}>{{ m.phone | default: "Teléfono por definir" }}</li>
    </ul>
  </article>
  {% endfor %}
</div>
