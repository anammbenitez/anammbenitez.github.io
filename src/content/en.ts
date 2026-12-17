import type { Copy } from './types';

export const en: Copy = {
  meta: {
    title: 'Ana María Marrero Benítez · Fullstack software developer',
    description:
      'Portfolio of Ana María Marrero Benítez, a fullstack software developer in the Canary Islands: interfaces with React and Astro, and backend work with Java, Spring Boot, Python and data.',
  },
  ui: {
    skipToContent: 'Skip to content',
    modeGroup: 'View my résumé as',
    frontend: 'Frontend',
    backend: 'Backend',
    langGroup: 'Language',
    themeDark: 'Dark mode',
    menu: 'Menu',
    revealEmail: 'Show email',
    copyEmail: 'Copy',
    emailCopied: 'Copied',
    detail: 'View technical detail',
    emailLabel: 'Email',
  },
  name: 'Ana María Marrero Benítez',
  role: 'Fullstack software developer',
  location: 'Canary Islands, Spain',
  sections: {
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    other: 'Other qualifications',
    skills: 'Stack',
    contact: 'Contact',
    languages: 'Languages',
  },
  lens: {
    frontend: {
      tagline: 'What you see, built with as much care as what you don’t.',
      intro:
        'I build interfaces with React and Astro, and I care about the CSS. My open source project, BandleBox, is the best showcase: a card catalog and deck builder that runs without a server and validates the game’s rules in real time.',
      skills: [
        { label: 'Interface', items: ['React', 'Astro', 'CSS', 'Tailwind CSS', 'JavaScript'] },
        { label: 'Tooling', items: ['Git', 'GitHub', 'GitLab', 'Docker'] },
        { label: 'With AI', items: ['AI-assisted programming', 'Spec-Driven Development'] },
      ],
    },
    backend: {
      tagline: 'Data that flows, processes that don’t break.',
      intro:
        'Java, Spring Boot, Python and SQL. During my internship I analyzed production ETL processes and designed a migration plan to Dagster that the company approved for implementation. I program with AI inside a Spec-Driven workflow so the code stays predictable and maintainable.',
      skills: [
        { label: 'Languages', items: ['Java', 'Python', 'SQL', 'JavaScript'] },
        { label: 'Backend', items: ['Spring Boot', 'REST APIs', 'Microservices', 'PostgreSQL'] },
        { label: 'Data', items: ['ETL', 'Data pipelines', 'Dagster'] },
        { label: 'Operations', items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'GitLab'] },
        {
          label: 'With AI',
          items: ['AI-assisted programming', 'AI integration', 'Model orchestration', 'Spec-Driven Development'],
        },
      ],
    },
  },
  jobs: [
    {
      id: 'bitbox',
      company: 'Bitbox S.L.',
      role: 'Software developer intern',
      period: 'Jul 2026 – Oct 2026',
      place: 'Telde, Canary Islands',
      summary:
        'Backend internship in a production business environment, on the project migrating ETL processes from Java and Spring Boot to Dagster.',
      bullets: [
        'Analyzed the data flow and behavior of the existing ETL processes.',
        'Studied how to migrate Java and Spring Boot based processes to Dagster, an orchestration tool.',
        'Worked with Python and SQL to process and query the data.',
        'Wrote a stable migration plan that the company approved for implementation.',
      ],
    },
  ],
  projects: [
    {
      id: 'bandlebox',
      name: 'BandleBox',
      kind: 'Open source · MIT',
      status: 'Published on GitHub',
      summary: {
        frontend:
          'Card catalog and deck builder for Riftbound: filters that live in the URL, drag and drop, and sharing a deck with a link.',
        backend:
          'Static app with no server or database, built around a domain rules engine that validates every deck after each edit.',
      },
      highlights: {
        frontend: [
          'Filter by type, rarity, set and text, stored in the URL.',
          'Drag cards into their zone, plus a keyboard-accessible quick peek.',
          'Share a deck with a link, no accounts.',
        ],
        backend: [
          'Deck legality checker: one rule per line, driven by constants.',
          'Unit tests (Vitest) and end-to-end tests (Playwright).',
          'Layer boundaries enforced with ESLint and a bundle-size check in the build.',
        ],
      },
    },
  ],
  education: [
    {
      id: 'dam',
      title: 'Higher Technician in Multiplatform Application Development',
      institution: 'ICSE',
      period: '2024 – 2026',
    },
    {
      id: 'anatomia',
      title: 'Higher Technician in Pathological Anatomy and Cytodiagnosis',
      institution: 'I.E.S. Profesor Juan Pulido Castro',
      period: '2021 – 2023',
      note: 'Laboratory technician',
    },
    {
      id: 'filosofia',
      title: 'Bachelor’s degree in Humanities · Philosophy',
      institution: 'UNED',
      period: 'Oct 2023 – Jun 2024',
      note: 'Partially completed',
    },
    {
      id: 'bachillerato',
      title: 'Humanities Baccalaureate',
      institution: 'ICSE',
      period: '2019 – 2021',
    },
  ],
  languages: [
    { label: 'Spanish', level: 'Native' },
    { label: 'English', level: 'B2' },
  ],
  contact: {
    lead: {
      frontend: 'An interface that needs care? Write to me.',
      backend: 'Data or processes to put in order? Let’s talk.',
    },
    note: 'I answer recruiters and project inquiries. The email is shown on demand to keep spam away.',
  },
};
