export const PROFILE = {
  name: 'Adrian Joseph Salva',
  short: 'Adrian Salva',
  handle: 'ajs0905',
  emailParts: ['YWRyaWFuc2FsdmExMw==', 'Z21haWwuY29t'],
  github: 'https://github.com/ajs0905',
  linkedin: 'https://www.linkedin.com/in/ajsalva',
};

export const PROJECTS = [
  {
    id: 'minerva',
    title: 'M.I.N.E.R.V.A.',
    kind: 'Thesis Project',
    year: 2026,
    mark: 'MINERVA',
    blurb: 'An Android game that teaches senior high students, especially first-time voters, to spot election misinformation. You scroll a fake social feed during a fictional Philippine election and decide whether to trust, report, or ignore each post. Your choices move the candidates\' approval ratings.',
    tags: ['Unity 6', 'C#', 'Android', 'Python'],
    links: [['Source code', 'https://github.com/robertgeraldsenasin/MINERVA']],
  },
  {
    id: 'sql',
    title: 'Error Propagation in Iterative GenAI Text-to-SQL Refinement',
    kind: 'Research Paper',
    year: 2026,
    mark: 'ERROR',
    blurb: 'We tested how 4 free AI chat models fix their own SQL when the only feedback they get is "Result: FAIL". We ran 12 tasks from Spider 2.0-Lite, up to 5 tries each, and logged how errors carried over from one try to the next.',
    tags: ['Python', 'SQLite', 'Spider 2.0-Lite'],
    links: [['Source code', 'https://github.com/robertgeraldsenasin/ProgLang_ErrorPropagation']],
  },
  {
    id: 'drive',
    title: 'Drive Thru MNL',
    kind: 'Personal Project',
    year: 2026,
    image: 'img/drive-pursuit.jpg',
    alt: 'An orange low-poly car chased by police cars down a BGC street in Drive Thru MNL',
    blurb: 'A low-poly driving game of BGC, Taguig that runs in the browser, built from OpenStreetMap data. You can free roam, do cargo runs with GPS routing, or get chased by the police. I made it to see how far a browser game can go and still run well on cheap phones.',
    tags: ['AI-assisted', 'TypeScript', 'Three.js', 'React Three Fiber', 'Rapier'],
    links: [['Play live', 'https://drive-thru-mnl.vercel.app'], ['Source code', 'https://github.com/ajs0905/drive-thru-mnl']],
  },
  {
    id: 'model-viewer',
    title: '3D Model Viewer',
    kind: 'Personal Project',
    year: 2026,
    status: 'WIP',
    mark: '?',
    blurb: 'A web-based 3D model viewer and editor I\'m building from scratch (FBX, GLB, OBJ, PMX/MMD files). Drag in a model (zipped folders work too), then mess around with its materials, textures, and parts, or make some light edits. I wanted a quick way to check a model without opening a heavy 3D program, on PC or phone. Still in local development.',
    tags: [],
    links: [],
  },
  {
    id: 'rig-viewer',
    title: '2D Rig Viewer',
    kind: 'Personal Project',
    year: 2026,
    status: 'WIP',
    mark: '?',
    blurb: 'A web-based viewer for Spine, Live2D, and other 2D rigs. Import a rig, then mess around with its animations, parts, and textures. Still scoping things out, so for now I\'m keeping it to Spine 3.8 and 4.x and Live2D 5. Planning for it to work on both PC and mobile.',
    tags: ['Spine 3.8', 'Spine 4.x', 'Live2D 5'],
    links: [],
  },
];

export const EDUCATION = {
  degree: 'BS Computer Science, Specialization in Software Engineering',
  school: 'FEU Institute of Technology',
  years: '2023 to 2027',
};

export const AWARDS = [
  { place: '3rd', title: 'Most Innovative', event: 'CS Expo 2026', date: 'Nov 2026' },
  { place: '2nd', title: 'Best Paper', event: 'FEU Tech Student Research Colloquium 2026', date: 'Jul 2026' },
  { place: '2nd', title: 'Best Poster', event: 'FEU Tech Student Research Colloquium 2026', date: 'Jul 2026' },
];

export const CERTS = [
  { name: 'Neo4j Certified Professional', issuer: 'Neo4j', date: 'Oct 2026', url: '' },
  { name: 'SAP Certified - Project Manager - SAP Activate for Agile Implementation Management', issuer: 'SAP', date: 'Jul 2026', url: '' },
  { name: 'Project Management Ready', issuer: 'Project Management Institute', date: 'Mar 2026', url: '' },
  { name: 'IT Specialist - Python', issuer: 'Certiport', date: 'Jul 2025', url: '' },
];

export const SKILLS = [
  { name: 'Languages', items: ['C++', 'C#', 'Python'] },
  { name: 'Databases', items: ['MySQL', 'Oracle SQL', 'Neo4j'] },
  { name: 'Frameworks and platforms', items: ['Node.js', 'Three.js', 'Unity 6', 'Android Studio', 'Vercel', 'GitHub Pages'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Figma', 'Claude Code'] },
];

export const THEMES = [
  { id: 'lime', name: 'Lime', swatch: '#d4f24a' },
  { id: 'blue', name: 'Blue', swatch: '#6fa8ff' },
  { id: 'orange', name: 'Signal orange', swatch: '#ff8a2b' },
  { id: 'rose', name: 'Rose', swatch: '#ff6478' },
];
