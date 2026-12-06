---
titulo: Respuestas automáticas a pedidos por WhatsApp
resumen: Una tienda online contesta sola las preguntas de «¿dónde está mi pedido?» por WhatsApp, consultando el estado real del envío. Lo demás pasa a una persona.
categoria: automatizaciones
servicios: [atencion-cliente-ia]
herramientas: [WhatsApp Business API, Make, Claude API]
resultado: 7 de cada 10 consultas resueltas solas
autor:
  nombre: Equipo IAJobs
  descripcion: Proyecto de ejemplo para enseñar cómo se verá la plataforma.
publicado: 2026-12-01
ejemplo: true
---

## Qué problema resuelve

La mayoría de mensajes que recibía la tienda eran sobre el estado del pedido. Contestarlos ocupaba casi toda la mañana de una persona.

## Cómo funciona

1. El cliente escribe por WhatsApp, como siempre.
2. La IA entiende qué pregunta y, si es sobre un pedido, busca su estado real en la tienda y en la empresa de transporte.
3. Responde con el estado y el enlace de seguimiento.
4. Si es una queja, una devolución o algo que no entiende, avisa a una persona y se lo dice al cliente.

## Qué hace falta para algo parecido

- Un número dado de alta en la API de WhatsApp Business.
- Acceso a la tienda online (Shopify, WooCommerce, PrestaShop…) para consultar pedidos.
