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
    {% if m.email or m.phone %}
    <ul class="member-contact">
      {% if m.email %}<li><a href="mailto:{{ m.email }}">{{ m.email }}</a></li>{% endif %}
      {% if m.phone %}<li>{{ m.phone }}</li>{% endif %}
    </ul>
    {% endif %}
  </article>
  {% endfor %}
</div>
