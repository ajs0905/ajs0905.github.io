import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AWARDS, CERTS, EDUCATION, PROFILE, PROJECTS, SKILLS, THEMES } from './data.js';

const NAV = ['Projects', 'About', 'Contact'];

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

function Ext({ href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 12 12" className="size-3 shrink-0" aria-hidden="true">
      <path d="M3 9L9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

const CELL = 40;
const centers = n => Array.from({ length: n }, (_, i) => 160 + (i - (n - 1) / 2) * CELL);

function LetterTiles({ word }) {
  const letters = [...word];
  const xs = centers(letters.length);
  const tiles = [];
  for (let r = 0; r < 5; r++) {
    for (let k = -4; k <= 4; k++) {
      const cx = 160 + k * CELL;
      const i = r === 2 ? xs.findIndex(x => x === cx) : -1;
      const on = i >= 0;
      tiles.push(
        <g key={`${k}-${r}`}>
          <rect x={cx - 17} y={r * CELL + 3} width="34" height="34" rx="7" className={on ? 'fill-acc' : 'fill-ink'} opacity={on ? 1 : 0.06} />
          {on && <text x={cx} y={r * CELL + 28} textAnchor="middle" className="fill-onacc font-display" fontSize="22">{letters[i]}</text>}
        </g>
      );
    }
  }
  return tiles;
}

function WordTile({ word }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <LetterTiles word={word} />
    </svg>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-2">
        <button onClick={scrollToTop} className="min-h-11 font-display text-[clamp(1rem,4.8vw,1.125rem)] whitespace-nowrap transition-colors duration-150 ease-out hover:text-acc" aria-label="Back to top">
          {PROFILE.handle}
        </button>
        <nav aria-label="Sections" className="site-nav">
          {NAV.map(label => (
            <button key={label} onClick={() => scrollToId(label.toLowerCase())} className="nav-link">
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="wrap py-16 md:py-28">
      <p className="font-medium text-acc">Hi, I'm Adrian!</p>
      <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(32px,11.8vw,44px)] sm:text-[clamp(44px,7.4vw,96px)] leading-[1.02]">
        I like games and building stuff.
      </h1>
      <p className="mt-6 max-w-[46ch] text-lg text-mute">
        Usually with a cup of coffee nearby. Currently a Computer Science student at FEU Tech.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={() => scrollToId('projects')} className="btn btn-primary">View projects</button>
        <Ext href={PROFILE.github} className="btn">GitHub <Arrow /></Ext>
      </div>
    </section>
  );
}

function ProjectTile({ p }) {
  if (p.image) {
    return <img src={p.image} alt={p.alt} width="1600" height="800" loading="lazy" className="h-full w-full object-cover" />;
  }
  return <WordTile word={p.mark} />;
}

function ProjectCard({ p }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-panel transition-colors duration-150 ease-out hover:border-acc">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-raise">
        <span className="absolute top-4 left-4 z-10 mr-4 rounded bg-bg px-2 py-1 text-xs font-medium">{p.kind}</span>
        <ProjectTile p={p} />
      </div>
      <div className="flex grow flex-col gap-4 p-5 min-[360px]:p-6 md:p-7">
        <div>
          <p className="font-mono text-xs text-mute">{p.status ? `${p.year}, ${p.status}` : p.year}</p>
          <h3 className="mt-2 font-display text-[clamp(18px,6.6vw,22px)] md:text-[clamp(22px,2.4vw,28px)] leading-tight">{p.title}</h3>
        </div>
        <p className="leading-relaxed text-mute">{p.blurb}</p>
        {p.tags.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {p.tags.map(t => <li key={t} className="tag">{t}</li>)}
          </ul>
        )}
        <div className="mt-auto flex min-h-11 flex-wrap items-center gap-x-6 gap-y-1 pt-2">
          {p.links.length > 0
            ? p.links.map(([label, href]) => <Ext key={href} href={href} className="text-link">{label} <Arrow /></Ext>)
            : <span className="text-sm text-mute">No public link yet</span>}
        </div>
      </div>
    </article>
  );
}

function SectionTitle({ id, title, note }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
      <h2 id={id} className="font-display text-[clamp(34px,5vw,56px)] leading-none">{title}</h2>
      {note && <p className="max-w-[40ch] text-mute">{note}</p>}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="wrap py-20 md:py-28">
      <SectionTitle id="projects-title" title="Projects" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map(p => <ProjectCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}

function Group({ title, children }) {
  return (
    <div className="border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0">
      <h3 className="mb-4 text-sm font-medium text-mute">{title}</h3>
      {children}
    </div>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap border-t border-line py-20 md:py-28">
      <SectionTitle id="about-title" title="About me" />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <div className="space-y-5 text-lg leading-relaxed">
            <p>I'm Adrian, a fourth-year Computer Science student at FEU Institute of Technology, specializing in Software Engineering. I'm into game development and design, software development, and a bit of AI and machine learning.</p>
            <p>I like games, and I'm always up to learn and study new things. I also like coffee. Yes, I mentioned it already. It's that important.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {SKILLS.map(g => (
              <div key={g.name}>
                <h3 className="mb-3 text-sm font-medium text-mute">{g.name}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map(s => <li key={s} className="tag">{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-line bg-panel p-5 min-[360px]:p-6 md:p-8">
          <Group title="Education">
            <p className="font-medium">{EDUCATION.degree}</p>
            <p className="mt-1 text-mute">{EDUCATION.school}</p>
            <p className="mt-1 font-mono text-xs text-mute">{EDUCATION.years}</p>
          </Group>
          <Group title="Awards">
            <ul className="space-y-4">
              {AWARDS.map(a => (
                <li key={a.title} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-3">
                  <span className="font-display text-2xl leading-none text-acc">{a.place}</span>
                  <div>
                    <p className="font-medium">{a.title}</p>
                    <p className="text-sm text-mute">{a.event}, {a.date}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-mute">All three for M.I.N.E.R.V.A.</p>
          </Group>
          <Group title="Certifications">
            <ul className="space-y-4">
              {CERTS.map(c => (
                <li key={c.name} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium leading-snug">{c.name}</p>
                    <p className="text-sm text-mute">{c.issuer}, {c.date}</p>
                  </div>
                  {c.url && <Ext href={c.url} className="text-link shrink-0">Verify <Arrow /></Ext>}
                </li>
              ))}
            </ul>
          </Group>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [address, setAddress] = useState('');

  function emailMe() {
    const email = PROFILE.emailParts.map(part => atob(part)).join('@');
    setAddress(email);
    window.location.href = `mailto:${email}`;
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap pb-16">
      <div className="rounded-lg border border-line bg-panel px-5 py-10 min-[360px]:px-6 md:px-12 md:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="contact-title" className="font-display text-[clamp(32px,4.6vw,52px)] leading-tight">Send me a message</h2>
            <p className="mt-4 text-mute">About projects, ideas, or just to say hi, I guess..</p>
            <p aria-live="polite" className="mt-1 min-h-6 font-mono break-all select-all">{address}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={emailMe} className="btn btn-primary">Email me</button>
            <Ext href={PROFILE.github} className="btn">GitHub <Arrow /></Ext>
            <Ext href={PROFILE.linkedin} className="btn">LinkedIn <Arrow /></Ext>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-sm text-mute">
      <p>&copy; 2026 {PROFILE.name}</p>
      <button onClick={scrollToTop} className="text-link">Back to top</button>
    </footer>
  );
}

function themeFromHash() {
  const h = window.location.hash.slice(1);
  return THEMES.some(t => t.id === h) ? h : null;
}

function App() {
  const [theme, setTheme] = useState(themeFromHash() || 'lime');

  useEffect(() => {
    const onHash = () => setTheme(themeFromHash() || 'lime');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div data-theme-accent={theme} className="min-h-screen bg-bg font-sans text-ink">
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
