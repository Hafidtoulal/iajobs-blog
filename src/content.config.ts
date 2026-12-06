import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: z.object({
    titulo: z.string(),
    // Frase que la gente busca en Google; se usa como H1.
    busqueda: z.string(),
    descripcion: z.string().max(160),
    categoria: z.enum(['webs-interactivas', 'automatizaciones']),
    orden: z.number().default(100),
  }),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string().max(200),
    categoria: z.enum(['webs-interactivas', 'automatizaciones']),
    servicios: z.array(reference('servicios')).default([]),
    herramientas: z.array(z.string()).default([]),
    // Dato concreto que convence a una pyme: "6 h menos a la semana", etc.
    resultado: z.string().optional(),
    autor: z.object({
      nombre: z.string(),
      descripcion: z.string().optional(),
      web: z.string().url().optional(),
      instagram: z.string().optional(),
    }),
    demo: z
      .object({
        video: z.string().optional(), // ruta en /public o URL de un .mp4
        imagen: z.string().optional(), // portada / póster
        url: z.string().url().optional(), // demo en vivo
        incrustar: z.boolean().default(false), // mostrar la demo dentro de la página (iframe aislado)
      })
      .default({ incrustar: false }),
    publicado: z.coerce.date(),
    destacado: z.boolean().default(false),
    // Proyectos de ejemplo: se marcan visiblemente hasta tener proyectos reales.
    ejemplo: z.boolean().default(false),
  }),
});

export const collections = { servicios, proyectos };
