---
titulo: Facturas del email a la contabilidad, sin teclear
resumen: Las facturas de proveedores que llegan por correo se leen con IA, se revisan y se pasan solas al programa de contabilidad. Solo avisa cuando algo no cuadra.
categoria: automatizaciones
servicios: [automatizar-facturas]
herramientas: [n8n, Claude API, Google Drive]
resultado: Unas 6 h menos a la semana
autor:
  nombre: Equipo IAJobs
  descripcion: Proyecto de ejemplo para enseñar cómo se verá la plataforma.
publicado: 2026-12-05
destacado: true
ejemplo: true
---

## Qué problema resuelve

Una gestoría pequeña recibía unas 300 facturas al mes por email, cada proveedor con su formato. Una persona las abría una a una y copiaba los datos a mano.

## Cómo funciona

1. Cada factura que llega al correo se guarda en una carpeta de Google Drive.
2. La IA lee el PDF o la foto y extrae proveedor, NIF, fecha, base, IVA y total.
3. El sistema comprueba que los importes cuadren y que la factura no esté repetida.
4. Si todo está bien, la pasa a la contabilidad. Si no, la deja en una lista para revisar.

## Qué hace falta para algo parecido

- Saber por dónde llegan las facturas (email, WhatsApp, papel escaneado).
- Acceso al programa de contabilidad o, al menos, poder importar una hoja de cálculo.
