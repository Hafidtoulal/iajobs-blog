# IAJobs.es

Del foro al marketplace: escaparate de proyectos reales hechos con IA (webs interactivas y automatizaciones para pymes). Las empresas ven la demo, pulsan «Quiero algo parecido» y las ponemos en contacto con el creador.

## Hoja de ruta

```mermaid
flowchart TD
    IG["Instagram<br/>Reels con demos"] --> F
    G["Google<br/>Búsquedas de servicios"] --> F
    F["1. Foro de proyectos con IA<br/>Webs interactivas y automatizaciones"] --> Q
    Q["2. «Quiero algo parecido»<br/>Conectas a la empresa con el creador"] --> P
    P(["Si se repiten los pedidos de presupuesto"]) --> M
    M["3. Marketplace de servicios<br/>Servicios, precios y presupuestos"]
```

**Estado:** fase 1 en marcha. En esta primera versión los proyectos son curados: los creadores los envían con un formulario y se publican tras revisarlos.

## Tecnología

- [Astro](https://astro.build): web estática, rápida y buena para SEO. Cada proyecto es un archivo Markdown.
- [Netlify](https://www.netlify.com): alojamiento y formularios (sin servidor ni base de datos).
- Analítica opcional sin cookies con Plausible (variable `PUBLIC_PLAUSIBLE_DOMAIN`).

## Trabajar en local

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la web en dist/
```

## Añadir un proyecto

Crea un archivo en `src/content/proyectos/`, por ejemplo `mi-proyecto.md`. El nombre del archivo será la URL: `/proyectos/mi-proyecto/`.

```md
---
titulo: Facturas del email a la contabilidad, sin teclear
resumen: Frase corta (máx. 200 caracteres) que sale en la tarjeta y en Google.
categoria: automatizaciones        # o webs-interactivas
servicios: [automatizar-facturas]  # nombres de archivo de src/content/servicios/
herramientas: [n8n, Claude API]
resultado: Unas 6 h menos a la semana   # opcional
autor:
  nombre: Nombre del creador
  descripcion: Una línea sobre quién es   # opcional
  web: https://…                          # opcional
  instagram: "@usuario"                   # opcional
demo:
  video: /demos/mi-proyecto.mp4    # opcional: archivo en public/demos/
  imagen: /demos/mi-proyecto.jpg   # opcional: portada (16:9)
  url: https://demo.ejemplo.com    # opcional: demo en vivo
  incrustar: false                 # true = se puede probar dentro de la página
publicado: 2026-12-06
destacado: false
---

## Qué problema resuelve
…

## Cómo funciona
…

## Qué hace falta para algo parecido
…
```

Los proyectos de ejemplo llevan `ejemplo: true` y se muestran marcados como «Ejemplo». Hay que borrarlos cuando haya proyectos reales.

Los servicios (páginas pensadas para Google) se añaden igual en `src/content/servicios/`.

## Formularios

Netlify detecta los formularios al publicar la web:

- `quiero-algo-parecido`: solicitudes de empresas. El campo `origen` dice de qué proyecto o servicio vienen. **Es el registro que decide cuándo pasar a la fase 3.**
- `publica-proyecto`: proyectos enviados por creadores.

Los envíos se ven en el panel de Netlify, en **Forms**. Desde ahí se pueden activar avisos por email.

## Antes de publicar

- [ ] Completar los datos entre corchetes en `src/pages/aviso-legal.astro` y `src/pages/privacidad.astro`, y que los revise un profesional.
- [ ] Cambiar el email y el Instagram en `src/data/site.ts`.
- [ ] Sustituir los proyectos de ejemplo por proyectos reales.
- [ ] Conectar el dominio iajobs.es en Netlify.
