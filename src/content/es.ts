import type { Copy } from './types';

export const es: Copy = {
  meta: {
    title: 'Ana María Marrero Benítez · Desarrolladora de software fullstack',
    description:
      'Portfolio de Ana María Marrero Benítez, desarrolladora de software fullstack en Canarias: interfaces con React y Astro, y backend con Java, Spring Boot, Python y datos.',
  },
  ui: {
    skipToContent: 'Saltar al contenido',
    modeGroup: 'Ver mi currículum de',
    frontend: 'Frontend',
    backend: 'Backend',
    langGroup: 'Idioma',
    themeDark: 'Modo oscuro',
    menu: 'Menú',
    revealEmail: 'Mostrar email',
    copyEmail: 'Copiar',
    emailCopied: 'Copiado',
    detail: 'Ver detalle técnico',
    emailLabel: 'Email',
  },
  name: 'Ana María Marrero Benítez',
  role: 'Desarrolladora de software fullstack',
  location: 'Canarias, España',
  sections: {
    experience: 'Experiencia',
    projects: 'Proyectos',
    education: 'Formación',
    other: 'Otros títulos',
    skills: 'Stack',
    contact: 'Contacto',
    languages: 'Idiomas',
  },
  lens: {
    frontend: {
      tagline: 'Lo que se ve, con tanto criterio como lo que no se ve.',
      intro:
        'Construyo interfaces con React y Astro, y le pongo cariño al CSS. Mi proyecto open source, BandleBox, es la mejor muestra: un catálogo y constructor de mazos que funciona sin servidor y valida las reglas del juego en tiempo real.',
      skills: [
        { label: 'Interfaz', items: ['React', 'Astro', 'CSS', 'Tailwind CSS', 'JavaScript'] },
        { label: 'Herramientas', items: ['Git', 'GitHub', 'GitLab', 'Docker'] },
        { label: 'Con IA', items: ['Programación asistida por IA', 'Spec-Driven Development'] },
      ],
    },
    backend: {
      tagline: 'Datos que fluyen, procesos que no se rompen.',
      intro:
        'Java, Spring Boot, Python y SQL. En prácticas analicé procesos ETL en producción y diseñé un plan de migración a Dagster que la empresa aprobó para implementar. Programo con IA dentro de un flujo Spec-Driven para que el código sea predecible y mantenible.',
      skills: [
        { label: 'Lenguajes', items: ['Java', 'Python', 'SQL', 'JavaScript'] },
        { label: 'Backend', items: ['Spring Boot', 'API REST', 'Microservicios', 'PostgreSQL'] },
        { label: 'Datos', items: ['ETL', 'Pipelines de datos', 'Dagster'] },
        { label: 'Operaciones', items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'GitLab'] },
        {
          label: 'Con IA',
          items: ['Programación asistida', 'Integración de IA', 'Orquestación de modelos', 'Spec-Driven Development'],
        },
      ],
    },
  },
  jobs: [
    {
      id: 'bitbox',
      company: 'Bitbox S.L.',
      role: 'Desarrolladora de software en prácticas',
      period: 'jul 2026 – oct 2026',
      place: 'Telde, Canarias',
      summary:
        'Prácticas como desarrolladora backend en un entorno empresarial de producción, dentro del proyecto de migración de procesos ETL de Java y Spring Boot a Dagster.',
      bullets: [
        'Analicé el flujo de datos y el funcionamiento de los procesos ETL existentes.',
        'Estudié la migración de procesos basados en Java y Spring Boot a Dagster, una herramienta de orquestación.',
        'Trabajé con Python y SQL en el tratamiento y la consulta de los datos.',
        'Elaboré un plan de migración estable que fue aprobado por la empresa para su implementación.',
      ],
    },
  ],
  projects: [
    {
      id: 'bandlebox',
      name: 'BandleBox',
      kind: 'Open source · MIT',
      status: 'Publicado en GitHub',
      summary: {
        frontend:
          'Catálogo de cartas y constructor de mazos para Riftbound: filtros que viven en la URL, arrastrar y soltar, y compartir un mazo con un enlace.',
        backend:
          'Aplicación estática sin servidor ni base de datos, con un motor de reglas de dominio que valida cada mazo tras cada edición.',
      },
      highlights: {
        frontend: [
          'Filtros por tipo, rareza, set y texto, guardados en la URL.',
          'Arrastrar y soltar cartas a su zona, y vista rápida accesible con teclado.',
          'Compartir un mazo con un enlace, sin cuentas.',
        ],
        backend: [
          'Comprobador de legalidad del mazo: una regla por línea, guiada por constantes.',
          'Pruebas unitarias (Vitest) y end-to-end (Playwright).',
          'Estructura de capas vigilada con ESLint y control del tamaño del bundle en el build.',
        ],
      },
    },
  ],
  education: [
    {
      id: 'dam',
      title: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma',
      institution: 'ICSE',
      period: '2024 – 2026',
    },
    {
      id: 'anatomia',
      title: 'Técnico Superior en Anatomía Patológica y Citodiagnóstico',
      institution: 'I.E.S. Profesor Juan Pulido Castro',
      period: '2021 – 2023',
      note: 'Técnico de laboratorio',
    },
    {
      id: 'filosofia',
      title: 'Grado en Humanidades · Filosofía',
      institution: 'UNED',
      period: 'oct 2023 – jun 2024',
      note: 'Cursado parcialmente',
    },
    {
      id: 'bachillerato',
      title: 'Bachillerato de Humanidades',
      institution: 'ICSE',
      period: '2019 – 2021',
    },
  ],
  languages: [
    { label: 'Español', level: 'Nativo' },
    { label: 'Inglés', level: 'B2' },
  ],
  contact: {
    lead: {
      frontend: '¿Una interfaz que cuidar? Escríbeme.',
      backend: '¿Datos o procesos que poner en orden? Hablemos.',
    },
    note: 'Respondo a mensajes de reclutadores y de proyectos. El email se muestra bajo demanda para evitar el spam.',
  },
};
