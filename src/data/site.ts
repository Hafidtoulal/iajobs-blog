export const SITE = {
  nombre: 'IAJobs.es',
  lema: 'Proyectos reales hechos con IA para pymes',
  descripcion:
    'Demos reales de webs interactivas y automatizaciones hechas con IA. Si te sirve, pide algo parecido y te ponemos en contacto con quien lo hizo.',
  url: 'https://iajobs.es',
  email: 'hola@iajobs.es', // TODO: cambiar por el correo real
  instagram: 'https://www.instagram.com/', // TODO: cambiar por la cuenta real
};

export const CATEGORIAS = {
  'webs-interactivas': {
    nombre: 'Webs interactivas y 3D',
    corto: 'Webs interactivas',
    descripcion: 'Webs que se tocan: configuradores 3D, cartas interactivas, experiencias que venden el producto.',
  },
  automatizaciones: {
    nombre: 'Automatizaciones para pymes',
    corto: 'Automatizaciones',
    descripcion: 'Tareas repetitivas que ya no hace nadie a mano: facturas, correos, pedidos, informes.',
  },
} as const;

export type Categoria = keyof typeof CATEGORIAS;

// Si se define PUBLIC_PLAUSIBLE_DOMAIN (p. ej. "iajobs.es") se activa la analítica sin cookies.
export const PLAUSIBLE_DOMAIN = import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN as string | undefined;
