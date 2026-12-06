# IA Jobs

Comunidad donde creadores publican proyectos hechos con IA (webs interactivas, 3D, automatizaciones para pymes) y las empresas que ven algo que les sirve pueden contactar con quien lo hizo.

## Hoja de ruta

```mermaid
flowchart TD
    IG["Instagram<br/>Reels con demos reales"] --> D["Publicación del proyecto<br/>Demo, explicación y autor"]
    G["Google<br/>Búsquedas por servicio"] --> D

    subgraph F["1. Foro de proyectos con IA"]
        W["Webs interactivas y 3D"] --> D
        A["Automatizaciones para pymes"] --> D
    end

    D --> C["Comentar y dar ideas"]
    D --> Q["Quiero algo parecido"]
    Q --> M["2. Conectas a la empresa<br/>con el creador"]
    M --> P{"¿Se repiten las solicitudes<br/>de presupuesto?"}
    P -->|Sí| S["3. Marketplace<br/>Servicios, precios y presupuestos"]
    P -->|Todavía pocas| R["Mejora las demos y prueba<br/>qué servicios interesan"]
    R --> D
```

### Fase 1: Foro de proyectos con IA

- Cada publicación muestra una **demo real**, una **explicación** de cómo se hizo y su **autor**.
- Dos categorías para empezar: **webs interactivas y 3D** y **automatizaciones para pymes**.
- Los visitantes pueden **comentar y dar ideas**.
- Captación de tráfico:
  - **Instagram**: reels que enseñan las demos funcionando.
  - **Google**: páginas pensadas para búsquedas por servicio (p. ej. "automatizar facturas pyme").

### Fase 2: Conectar empresas con creadores

- Botón **"Quiero algo parecido"** en cada proyecto.
- La solicitud llega al equipo, que pone en contacto a la empresa con el creador.
- Se registra cada solicitud de presupuesto para saber qué servicios se piden.

### Fase 3: Marketplace

Solo cuando las solicitudes de presupuesto se repitan:

- Catálogo de **servicios** con **precios** orientativos.
- Petición de **presupuestos** directamente en la plataforma.

Si todavía llegan pocas solicitudes, se mejoran las demos y se prueba qué servicios interesan más antes de construir el marketplace.
