# ActionWorldCorporate – Web corporativa

Web corporativa e informativa del grupo **ACTION WORLD CORPORATE (AWC)**. Sitio estático con **Jekyll**, publicado con **GitHub Pages** (gema `github-pages`, solo plugins soportados por Pages). Contenido en español; el briefing pide también inglés (ver "Pendiente").

Fuentes de contenido: `../recursos/` (briefing `.docx`, logos `.png`/`.pdf`). Referencia de diseño y organización de servicios: https://www.wotancontrol.com/index.html (solo como inspiración; no copiar textos, imágenes ni datos).

## Desarrollo

- Ruby 3.3.14 vía rbenv (`.ruby-version`). El Ruby del sistema (2.6) no sirve.
- `bundle install` y `bundle exec jekyll serve --livereload` → http://127.0.0.1:4000/
- `_config.yml` **no se recarga en caliente**: reiniciar el servidor tras editarlo.
- Antes de publicar: Settings → Pages → rama `main`, carpeta `/`. Publicada en https://actionworldcorporate.com/ (dominio propio en DonDominio: 4 registros A a GitHub Pages y CNAME de `www`; archivo `CNAME` en la raíz; `baseurl` vacío). Usar siempre el filtro `relative_url` en enlaces y assets.

## El grupo y sus empresas

| Empresa | Actividad |
|---|---|
| **Action World Events** | Producción y organización de eventos musicales y deportivos. |
| **Action World Services** | Servicios integrales de limpieza, conserjería y mantenimiento a gran escala para empresas y administraciones de fincas. |
| **Action World Sports** | Gestión deportiva, esponsorización y organización de eventos deportivos. |
| **Action World Control y Seguridad** | Controladores, azafatas y personal auxiliar para eventos; vigilancia y seguridad. Opera a través de **WOTAN PROFESSIONAL GROUP** y **HOMELAND SECURITY SPAIN**. |

- Clientes: ayuntamientos de toda España y grupos empresariales que subcontratan servicios. Ámbito: España.
- Referencias de Action World Sports: **Madrid Club de Fútbol Femenino (MCFF)**, primera división femenina (**no confundir con el Real Madrid Femenino**), y **Unión Deportiva San Sebastián de los Reyes** (2.ª RFEF). No publicar más clientes sin autorización.
- No hay venta online, tienda ni pasarela de pago.

## Estructura de la web

Objetivo del visitante: identificar rápido el grupo, sus empresas y servicios, y contactar (llamar, escribir, pedir información o presupuesto).

```
Inicio (/)                        banner corporativo + acceso a Team y Servicios
Team (menú desplegable)
  ├─ Sobre nosotros  /sobre-nosotros/   historia, estructura, valores   [vacía por ahora]
  └─ Equipo humano   /equipo-humano/                                    [vacía por ahora]
Servicios (menú desplegable)
  ├─ Action World Events               /servicios/events/
  ├─ Action World Services             /servicios/services/
  ├─ Action World Sports               /servicios/sports/
  └─ Action World Control y Seguridad  /servicios/control-seguridad/
        (con Wotan Professional Group y Homeland Security Spain)
```

- La sección **Team** ya existe (menú, tarjetas en portada y dos páginas vacías).
- La sección **Servicios** tiene una página por empresa hija. Cada página: presentación de la empresa, áreas de actividad/servicios, referencias o clientes publicables y vía de contacto. La portada muestra una tarjeta por empresa, como las de Team.
- Apartados del briefing que **no** entran en esta primera versión: Clientes y experiencia, Galería y Contacto con formulario. Cuando se añadan, irán como nuevas entradas de `nav`.

## Organización del código

- `_config.yml`: `nav` (menú con `children`), `contact`, `delegations`, `social`. Todo dato de contacto o de menú se cambia aquí, no en los includes.
- `_layouts/default.html` (esqueleto) y `page.html` (título + contenido).
- `_includes/`: `header.html` (franja superior con logo, email, dirección y redes; barra de menú con teléfono), `footer.html` (delegaciones + copyright), `social.html`.
- `assets/css/main.css`: único CSS, variables en `:root`. Sin frameworks ni JS.
- Páginas nuevas: `.md` con front matter `layout: page`, `title` y `permalink` con barra final. Añadirlas a `nav` en `_config.yml`.
- Las páginas de empresas, cuando sean varias, conviene agruparlas en una carpeta `servicios/`.

## Imágenes de servicios

Fotos en `assets/img/servicios/`, todas **CC0 / dominio público** (originales de Unsplash, tomadas de Wikimedia Commons; no requieren atribución). Se usan en el carrusel de portada y en cada página de servicio. Los datos de los servicios (título, resumen, imagen, URL) están en `_data/servicios.yml`; el carrusel (`_includes/carousel.html`, `assets/js/carousel.js`) y el layout `service` leen de ahí.

| Servicio | Archivo | Origen en Commons |
|---|---|---|
| Events | `events.jpg` | Concert crowd (Unsplash), Hannah Rodrigo |
| Services | `services.jpg` | Reflective skyscraper facade (Unsplash), Guillaume Bolduc |
| Sports | `sports.jpg` | Drone aerial view of the soccer stadium (Unsplash), Liane Metzler |
| Control y Seguridad | `control-seguridad.jpg` | Ceiling surveillance camera (Unsplash), Alex Knight |

Son imágenes genéricas de stock: sustituirlas por fotos propias del grupo cuando las faciliten.

## Marca y diseño

- Logo: `assets/img/logo.png` (derivado de `../recursos/logo2.png`, recortado sin marco blanco y reducido). El briefing indica preferir originales vectoriales (AI/SVG/PDF) y PNG con fondo transparente: existe `../recursos/logo.pdf`, usarlo si se necesita una versión vectorial.
- Colores: cabecera negra (`#000`) para fundir el logo, que tiene fondo negro (el logo lleva un degradado interior en los bordes que lo integra); acento dorado `#f2a900` (`#a87000` para texto sobre fondo claro); barra de menú y pie oscuros `#0e0f12`.
- Tipografía Rajdhani (Google Fonts). Títulos en mayúsculas con línea de acento. Diseño moderno, limpio y responsive; impacto visual desde la primera pantalla.
- No hay manual de marca (colores y tipografías son elección nuestra).

## Pendiente / decisiones abiertas

- **Datos reales**: email, dirección, teléfonos, delegaciones y redes son marcadores de posición (`example.com`, `+34 600 000 000`). Aviso legal: faltan los datos fiscales.
- **Idiomas**: español e inglés. Aún no hay soporte i18n; Jekyll/Pages no lo trae de serie (plan: carpeta `/en/` con páginas duplicadas y selector de idioma, sin plugins no soportados).
- **Contenido**: textos, fotos y vídeos de calidad, y permisos de publicación (fotógrafo y personas que aparecen, sobre todo menores), sin recibir aún.
- **Validar antes de publicar**: nombres oficiales de las empresas, referencias de clientes, logotipos y autorizaciones de uso.
- **Plazo objetivo**: 3 de enero. Aprueban la web **Diego y Alberto**.
- **Wotan**: el briefing usa WOTAN CONTROL como referencia; Wotan Professional Group es además empresa del grupo, así que no copiar su web tal cual.

## Convenciones

- Comentarios y textos en español; mantener el estilo y densidad del código existente.
- No añadir gemas ni plugins fuera de la lista de GitHub Pages.
- No hacer commit ni push sin que se pida.
