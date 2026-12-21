export type GearGroup = 'weapon' | 'artifact' | 'armour' | 'relic' | 'support';

export interface Gear {
  /** Used in the HTML ids, so lowercase letters, numbers and dashes only */
  id: string;
  name: string;
  /** Two or three letters shown in the icon square */
  abbr: string;
  group: GearGroup;
  kind: string;
  blurb: string;
  note?: string;
  /**
   * Equipped is automatic: an item is equipped when a loadout lists it.
   * "active" = I still use it, but it is not in a loadout.
   * "stash" = used before, not lately.
   * "locked" = still learning it, so no experience claims and no projects.
   */
  status?: 'active' | 'stash' | 'locked';
  /** Shown on a locked item as the "unlock requirement". */
  unlock?: string;
  /**
   * Project tags (exactly as written in src/content/projects/*.md) that count
   * as "connected inventory"
   */
  tags?: string[];
}

export const groups: {
  id: string;
  title: string;
  subtitle: string;
  includes: GearGroup[];
}[] = [
  {
    id: 'weapon',
    title: 'Weapons',
    subtitle: 'Languages & runtimes',
    includes: ['weapon'],
  },
  {
    id: 'artifact',
    title: 'Artifacts',
    subtitle: 'Frameworks & libraries',
    includes: ['artifact'],
  },
  {
    id: 'armour',
    title: 'Armour & relics',
    subtitle: 'Ops & data',
    includes: ['armour', 'relic'],
  },
  {
    id: 'support',
    title: 'Support skills',
    subtitle: 'Design & media',
    includes: ['support'],
  },
];

export const slotNames: Record<GearGroup, string> = {
  weapon: 'Weapon',
  artifact: 'Artifact',
  armour: 'Armour',
  relic: 'Relic',
  support: 'Support',
};

export interface Loadout {
  /** Used in the HTML ids: lowercase letters, numbers and dashes only */
  id: string;
  /** Tab label. */
  label: string;
  /**
   * Each id must exist in `gear` below. Use `{ id, slot }` to override the
   * caption (e.g. "Main weapon"); otherwise it comes from the gear's group.
   */
  gear: (string | { id: string; slot: string })[];
}

export const loadouts: Loadout[] = [
  {
    id: 'web',
    label: 'Web Stack',
    gear: [
      { id: 'typescript', slot: 'Main weapon' },
      'sveltekit',
      { id: 'nodejs', slot: 'Sub weapon' },
      'postgresql',
      'django',
    ],
  },
  {
    id: 'server',
    label: 'Server Infra',
    gear: ['docker', 'traefik', 'git', 'wireguard'],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    gear: [
      { id: 'typescript', slot: 'Main weapon' },
      { id: 'nodejs', slot: 'Sub weapon' },
      'sveltekit',
      'capacitor',
      'docker',
    ],
  },
];

export const loadoutEntry = (entry: Loadout['gear'][number]) =>
  typeof entry === 'string' ? { id: entry, slot: undefined } : entry;

export const gear: Gear[] = [
  // ---- Weapons: languages & runtimes ----
  {
    id: 'typescript',
    name: 'TypeScript',
    abbr: 'TS',
    group: 'weapon',
    kind: 'Language',
    blurb: 'JavaScript with types checked before the code runs.',
    note: 'I moved over from JavaScript in 2021.',
    tags: ['TypeScript'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    abbr: 'JS',
    group: 'weapon',
    kind: 'Language',
    blurb: 'The language of the browser, and of Node.js on the server.',
    note: 'I wrote Discord bots in plain JavaScript from 2017, before moving to TypeScript. Most of my projects are tagged TypeScript instead, to keep their tag lists short.',
    status: 'active',
    tags: ['JavaScript'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    abbr: 'ND',
    group: 'weapon',
    kind: 'Runtime',
    blurb: 'JavaScript on the server.',
    note: 'My back end for the past couple of years, usually with Express, TypeScript and Drizzle.',
    tags: ['Node.js'],
  },
  {
    id: 'java',
    name: 'Java',
    abbr: 'JV',
    group: 'weapon',
    kind: 'Language',
    blurb: 'Statically typed, object-oriented language.',
    note: 'My first programming language, from making a Spigot plugin in 2016.',
    status: 'active',
    tags: ['Java'],
  },
  {
    id: 'csharp',
    name: 'C#',
    abbr: 'C#',
    group: 'weapon',
    kind: 'Language',
    blurb: 'Statically typed language behind the .NET ecosystem.',
    note: 'Picked up at Dayforce for backend changes on .NET Framework.',
    status: 'active',
    tags: ['C#'],
  },
  {
    id: 'python',
    name: 'Python',
    abbr: 'PY',
    group: 'weapon',
    kind: 'Language',
    blurb: 'General-purpose language, and the one Django is written in.',
    status: 'active',
    tags: ['Python'],
  },
  {
    id: 'php',
    name: 'PHP',
    abbr: 'PH',
    group: 'weapon',
    kind: 'Language',
    blurb: 'Server-side language behind much of the web.',
    note: 'Used on the Laravel application during my three-month internship.',
    status: 'active',
    tags: ['PHP'],
  },
  // {
  //   id: 'rust',
  //   name: 'Rust',
  //   abbr: 'RS',
  //   group: 'weapon',
  //   kind: 'Language',
  //   blurb: 'Memory-safe systems language prioritising speed and thread safety.',
  //   status: 'locked',
  //   unlock:
  //     'Currently in the active research phase: I am still learning it. Check back later.',
  // },
  {
    id: 'scala',
    name: 'Scala',
    abbr: 'SC',
    group: 'weapon',
    kind: 'Language',
    blurb:
      'Language that mixes object-oriented and functional styles on the JVM.',
    status: 'stash',
    tags: ['Scala'],
  },
  {
    id: 'html',
    name: 'HTML',
    abbr: 'HT',
    group: 'weapon',
    kind: 'Markup',
    blurb: 'Markup for web pages.',
    note: 'Learned in 2017, starting from Bootstrap Studio and working down to the HTML underneath. Nearly every web project uses it, so projects are tagged with their artifacts instead.',
    status: 'active',
    tags: ['HTML'],
  },
  {
    id: 'css',
    name: 'CSS',
    abbr: 'CS',
    group: 'weapon',
    kind: 'Styles',
    blurb: 'Styling for web pages.',
    note: 'Learned in 2017 alongside HTML, starting from Bootstrap Studio and working down to the CSS underneath. Nearly every web project uses it, so projects are tagged with their artifacts instead.',
    status: 'active',
    tags: ['CSS'],
  },

  // ---- Artifacts: frameworks & libraries ----
  {
    id: 'sveltekit',
    name: 'SvelteKit',
    abbr: 'SV',
    group: 'artifact',
    kind: 'Framework',
    blurb:
      'Svelte’s full-stack framework. Svelte compiles components at build time.',
    note: 'Learned in 2023 to rebuild my portfolio. It is the framework I reach for first.',
    tags: ['SvelteKit'],
  },
  {
    id: 'django',
    name: 'Django',
    abbr: 'DJ',
    group: 'artifact',
    kind: 'Framework',
    blurb: 'Python web framework with the ORM, admin and auth built in.',
    note: 'Where I started full stack in 2020. I used it with Django REST framework on Subtitles and have recently gone back to it.',
    tags: ['Django'],
  },
  {
    id: 'vue',
    name: 'Vue',
    abbr: 'VU',
    group: 'artifact',
    kind: 'Framework',
    blurb: 'Component framework with HTML-like templates.',
    note: 'Chose Vue over it in 2020. First used it professionally at Dayforce, on a front end migrated from Dojo Toolkit, checking feature parity and fixing UI bugs.',
    status: 'active',
    tags: ['Vue'],
  },
  {
    id: 'nuxt',
    name: 'Nuxt 3',
    abbr: 'NX',
    group: 'artifact',
    kind: 'Framework',
    blurb: 'Vue’s full-stack framework, with server-side rendering.',
    note: 'Used for my first portfolio, for the server-side rendering and contact forms.',
    status: 'stash',
  },
  {
    id: 'angular',
    name: 'Angular',
    abbr: 'AN',
    group: 'artifact',
    kind: 'Framework',
    blurb: 'Opinionated framework for large single-page apps.',
    note: 'Learned for KitaHack 2024 and not used since.',
    status: 'stash',
    tags: ['Angular'],
  },
  {
    id: 'express',
    name: 'Express',
    abbr: 'EX',
    group: 'artifact',
    kind: 'Framework',
    blurb: 'Minimal routing and middleware for Node.js.',
    note: 'Paired with Node.js and TypeScript on the back end.',
    status: 'active',
    tags: ['Express'],
  },
  {
    id: 'drizzle',
    name: 'Drizzle',
    abbr: 'DR',
    group: 'artifact',
    kind: 'ORM',
    blurb: 'TypeScript ORM and query builder.',
    note: 'The ORM I use with Node.js, Express and TypeScript.',
    status: 'active',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    abbr: 'LV',
    group: 'artifact',
    kind: 'Framework',
    blurb: 'PHP web framework.',
    note: 'The framework behind the application I worked on during my internship.',
    status: 'stash',
    tags: ['Laravel'],
  },
  {
    id: 'aspnet',
    name: 'ASP.NET',
    abbr: '.N',
    group: 'artifact',
    kind: 'Framework',
    blurb: 'Microsoft’s framework for web apps and APIs on .NET.',
    note: 'Used at Dayforce for backend changes on .NET Framework when front-end features needed them.',
    status: 'active',
    tags: ['ASP.NET'],
  },
  {
    id: 'astro',
    name: 'Astro',
    abbr: 'AS',
    group: 'artifact',
    kind: 'Framework',
    blurb: 'Builds mostly static pages and ships little JavaScript.',
    note: 'This portfolio is built with it.',
    status: 'active',
  },
  {
    id: 'capacitor',
    name: 'Capacitor',
    abbr: 'CP',
    group: 'artifact',
    kind: 'Native wrapper',
    blurb: 'Wraps a web app as a native mobile app.',
    note: 'It let me turn a SvelteKit and TypeScript app into a mobile app without learning a separate mobile stack, and I have shipped one that way, with Docker handling the deployment side.',
    tags: ['Capacitor'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    abbr: 'TW',
    group: 'artifact',
    kind: 'Styling',
    blurb: 'Utility-first CSS framework.',
    status: 'stash',
    tags: ['Tailwind'],
  },
  {
    id: 'scss',
    name: 'SCSS',
    abbr: 'SS',
    group: 'artifact',
    kind: 'Styling',
    blurb: 'CSS with variables, nesting and mixins.',
    note: 'Modern CSS now covers most of what I used it for, like nesting and variables, so I write plain CSS in my own projects instead.',
    status: 'stash',
    tags: ['SCSS'],
  },
  {
    id: 'discordjs',
    name: 'discord.js',
    abbr: 'DC',
    group: 'artifact',
    kind: 'Library',
    blurb: 'Library for building Discord bots in Node.js.',
    note: 'How I started building bots in 2017–18, and the base of my first freelance work.',
    status: 'stash',
    tags: ['discord.js'],
  },
  {
    id: 'spigot',
    name: 'Spigot',
    abbr: 'SP',
    group: 'artifact',
    kind: 'Platform',
    blurb: 'Server software and API for Minecraft plugins.',
    note: 'Where I started in 2016. I have published four plugins on SpigotMC.',
    status: 'stash',
    tags: ['Spigot'],
  },
  {
    id: 'react',
    name: 'React',
    abbr: 'R',
    group: 'artifact',
    kind: 'Library',
    blurb: 'Library for building user interfaces from components.',
    note: 'Chose Vue over it in 2020. First used it professionally at Dayforce, building custom components to a shared design system to migrate a Dojo Toolkit section, and checking feature parity on others.',
    status: 'active',
    tags: ['React'],
  },
  {
    id: 'next',
    name: 'Next.js',
    abbr: 'Nx',
    group: 'artifact',
    kind: 'Framework',
    blurb:
      'React’s full-stack framework, with server rendering and API routes.',
    status: 'locked',
    unlock:
      'The future is connected to the past... a project is incoming as this artifact gets studied. El Psy Kongroo.',
  },

  // ---- Armour & relics: ops & data ----
  {
    id: 'docker',
    name: 'Docker',
    abbr: 'DK',
    group: 'armour',
    kind: 'Containers',
    blurb: 'Packages an app and its dependencies into a container.',
    note: 'Learned in 2023–24 and used to deploy my projects ever since. This year I started developing inside dev containers.',
    tags: ['Docker'],
  },
  {
    id: 'traefik',
    name: 'Traefik',
    abbr: 'TR',
    group: 'armour',
    kind: 'Reverse proxy',
    blurb: 'Routes incoming requests to the right container.',
    note: 'Now sits in front of my containers, including older projects like Recipe Roots (Apache in its own container) and the self-hosted services on my home server.',
    tags: ['Traefik'],
  },
  {
    id: 'wireguard',
    name: 'WireGuard',
    abbr: 'WG',
    group: 'armour',
    kind: 'VPN',
    blurb: 'Lightweight VPN that creates encrypted tunnels between machines.',
    note: 'I use it through my VPS for private access to dashboards, and for a separate tunnel that lets me connect remotely to my home server.',
    tags: ['WireGuard'],
  },
  {
    id: 'git',
    name: 'Git',
    abbr: 'GT',
    group: 'armour',
    kind: 'Version control',
    blurb: 'Tracks changes to code.',
    note: 'Every project of mine lives in it, and it is what drives my CI/CD: a push is what kicks off the automated builds and deploys in GitHub Actions.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    abbr: 'MG',
    group: 'relic',
    kind: 'Database',
    blurb: 'Document database that stores JSON-like records.',
    note: 'My go-to NoSQL database but nowadays I prefer relational databases. I still use it for some smaller projects like Discord bots.',
    status: 'stash',
    tags: ['MongoDB'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    abbr: 'PG',
    group: 'relic',
    kind: 'Database',
    blurb: 'Open-source relational database.',
    note: 'My usual choice of database.',
    tags: ['PostgreSQL'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    abbr: 'MY',
    group: 'relic',
    kind: 'Database',
    blurb: 'Relational database.',
    note: 'Part of the stack I worked on during my internship.',
    status: 'active',
    tags: ['MySQL'],
  },
  {
    id: 'mariadb',
    name: 'MariaDB',
    abbr: 'MD',
    group: 'relic',
    kind: 'Database',
    blurb: 'Open-source relational database, forked from MySQL.',
    note: 'What I use when a project needs a MySQL-compatible database, such as an assignment.',
    status: 'active',
    tags: ['MariaDB'],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    abbr: 'SQ',
    group: 'relic',
    kind: 'Database',
    blurb: 'Relational database stored in a single file.',
    note: 'Used for small projects or when a lightweight database is needed. Also used when I first started learning Django, because it is the default database for new Django projects.',
    status: 'active',
    tags: ['SQLite'],
  },
  {
    id: 'mssql',
    name: 'Microsoft SQL Server',
    abbr: 'MS',
    group: 'relic',
    kind: 'Database',
    blurb: 'Microsoft’s relational database, usually paired with .NET.',
    note: 'Used at Dayforce to verify behaviour during testing and to change site settings that were not available through the UI.',
    status: 'active',
    tags: ['MSSQL'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    abbr: 'SB',
    group: 'armour',
    kind: 'Backend platform',
    blurb: 'Hosted Postgres database with auth and storage.',
    note: 'Nowadays I only use it for very small projects because I prefer self-hosting everything with Docker.',
    status: 'active',
    tags: ['Supabase'],
  },
  {
    id: 'firebase',
    name: 'Firebase',
    abbr: 'FB',
    group: 'armour',
    kind: 'Backend platform',
    blurb: 'Google’s hosted database, auth and hosting.',
    note: 'Used at KitaHack 2024.',
    status: 'stash',
    tags: ['Firebase'],
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    abbr: 'GQ',
    group: 'armour',
    kind: 'API query language',
    blurb: 'Lets clients ask an API for exactly the fields they need.',
    note: 'Believe it or not, this portfolio uses GraphQL to fetch data from GitHub and AniList APIs for the home page but I generally prefer REST APIs for my own projects.',
    status: 'stash',
    tags: ['GraphQL'],
  },
  {
    id: 'apache',
    name: 'Apache',
    abbr: 'AP',
    group: 'armour',
    kind: 'Web server',
    blurb: 'Long-running, module-based web server.',
    note: 'Part of the stack I worked on during my internship. My older projects preferred using Nginx, but I have since moved to Traefik for my own projects.',
    status: 'stash',
    tags: ['Apache'],
  },
  {
    id: 'nginx',
    name: 'Nginx',
    abbr: 'NG',
    group: 'armour',
    kind: 'Web server',
    blurb: 'Web server and reverse proxy.',
    note: 'What my older projects used in front of their apps, before I moved to Traefik.',
    status: 'stash',
    tags: ['Nginx'],
  },
  // ---- Support skills: design & media ----
  {
    id: 'figma',
    name: 'Figma',
    abbr: 'FG',
    group: 'support',
    kind: 'UI design',
    blurb: 'Collaborative design tool for interfaces and prototypes.',
    note: 'I design my screens here before building them, like the SVPS app. I moved over from Adobe XD.',
    status: 'active',
    tags: ['Figma'],
  },
  {
    id: 'davinci-resolve',
    name: 'DaVinci Resolve',
    abbr: 'DR',
    group: 'support',
    kind: 'Video editing',
    blurb: 'Video editor with colour grading and audio tools.',
    note: 'My editor for recent videos, including my university presentation assignments. You can watch them in the Cutscenes section of my Profile.',
    status: 'active',
  },
  {
    id: 'photopea',
    name: 'Photopea',
    abbr: 'PP',
    group: 'support',
    kind: 'Image editing',
    blurb: 'Photoshop-style image editor that runs in the browser.',
    note: 'What I use now for profile pictures, banners and thumbnails, in place of Photoshop.',
    status: 'active',
  },
  {
    id: 'premiere',
    name: 'Premiere Pro',
    abbr: 'PR',
    group: 'support',
    kind: 'Video editing',
    blurb: 'Adobe\u2019s video editor.',
    note: 'What I edited my early gaming videos in, before I moved to DaVinci Resolve.',
    status: 'stash',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    abbr: 'PS',
    group: 'support',
    kind: 'Image editing',
    blurb: 'Adobe\u2019s image editor.',
    note: 'How I used to make profile pictures, banners and thumbnails, before I moved to Photopea.',
    status: 'stash',
  },
  {
    id: 'adobe-xd',
    name: 'Adobe XD',
    abbr: 'XD',
    group: 'support',
    kind: 'UI design',
    blurb: 'Adobe\u2019s tool for designing and prototyping interfaces.',
    note: 'What I designed in before I moved to Figma.',
    status: 'stash',
  },
];
