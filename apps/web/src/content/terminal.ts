// The terminal page's copy and facts (ADR 0027). The facts come from the rest of the site's
// content; the page builds them on the server and hands the browser only this small object.
import type { TerminalData } from '@/lib/terminal';
import { homeFilm, projects, stack } from './home';
import { resumeHref, socials } from './links';
import { resume } from './resume';
import { contact, emailHref, site, whatsappHref, worlds } from './site';

/**
 * Lines of code, counted by `terminal/count-lines.mjs` in the duxop profile repo: non-blank lines
 * on each project's main branch, without lockfiles, generated code, docs or data. The profile
 * README shows the same numbers; recount both together.
 */
const lines = {
  counted: '2026-11-30',
  projects: { 'crusher-erp': 96971, clinicxpert: 72802, shelfstack: 33662 } as Record<
    string,
    number
  >,
  languages: [
    ['TypeScript', 157072],
    ['Swift', 32919],
    ['SQL', 6059],
    ['Prisma', 3221],
    ['Terraform', 2174],
    ['CSS', 1338],
    ['JavaScript', 340],
    ['Shell', 312],
  ] as [string, number][],
};

/**
 * The owner's commits on GitHub, private repos included, from `terminal/count-commits.mjs` in the
 * duxop profile repo: every year since the account began, and the last 12 months.
 */
const commits = { total: 1331, year: 1123 };

/** The year of the first software role on the résumé. */
const since = Math.min(...resume.experience.map((e) => Number(/\d{4}/.exec(e.when)?.[0] ?? 9999)));

type Slug = (typeof projects)[number]['slug'];

/** What each project's build line ticks off, and the facts beside its line count. */
const builds: Record<
  Slug,
  { steps: string[]; next?: string; facts: string[]; tone: 'c1' | 'c2' | 'c3' }
> = {
  'crusher-erp': {
    steps: ['database', 'api', 'web app', 'live'],
    facts: ['955 tests'],
    tone: 'c1',
  },
  clinicxpert: {
    steps: ['database', 'api', 'web app', 'live'],
    facts: ['7 clinics live'],
    tone: 'c2',
  },
  shelfstack: {
    steps: ['database', 'ios app', 'widgets'],
    next: 'app store',
    facts: ['452 tests', '0 servers'],
    tone: 'c3',
  },
};

const world = {
  'crusher-erp': worlds.crusher,
  clinicxpert: worlds.clinic,
  shelfstack: worlds.shelf,
};

/** The page's own words. */
export const terminalPage = {
  title: 'Terminal',
  description:
    'A terminal you can type in. Ask who I am, what I have built, how many lines it took and how to reach me.',
  heading: 'Type a command',
  windowTitle: 'shivam@buildwithshivam',
  inputLabel: 'Type a command, then press Enter',
  quick: 'Try',
  welcome: [
    'Welcome to buildwithshivam.in. This terminal is real: type a command and press Enter.',
    'New here? Type help, or tap a command under the screen.',
  ],
};

/** Builds the terminal's data from the site's content. Runs on the server. */
export function terminalData(): TerminalData {
  const total = lines.languages.reduce((sum, [, n]) => sum + n, 0);
  return {
    name: site.name.toLowerCase(),
    title: homeFilm.opening.eyebrow.toLowerCase(),
    headline: `${homeFilm.opening.heading.lead} ${homeFilm.opening.heading.emphasis}`,
    note: homeFilm.opening.note,
    invite: contact.heading,
    site: site.url.replace('https://', ''),
    projects: projects.map((p) => {
      const b = builds[p.slug];
      const w = world[p.slug];
      return {
        slug: p.slug,
        name: p.name,
        tone: b.tone,
        status: w.label.toLowerCase(),
        about: w.intro,
        steps: b.steps,
        next: b.next,
        facts: b.facts,
        lines: lines.projects[p.slug] ?? 0,
      };
    }),
    stack: [
      ...stack.map((layer) => ({
        layer: layer.name.toLowerCase(),
        tools: layer.items.map(([, name]) => name),
      })),
      { layer: 'ios', tools: ['Swift 6', 'GRDB'] },
    ],
    languages: lines.languages,
    total,
    counted: lines.counted,
    contact: [
      { label: 'email', text: contact.email, href: emailHref },
      { label: 'whatsapp', text: contact.whatsappDisplay, href: whatsappHref },
      ...socials
        .filter((s) => s.icon !== 'instagram')
        .map((s) => ({
          label: s.name.toLowerCase(),
          text: s.href.replace(/^https:\/\/(www\.)?/, ''),
          href: s.href,
        })),
    ],
    resume: resumeHref,
    since: String(since),
    education: `${resume.education.school} · B.E. Mechanical + M.Sc. Physics, ${resume.education.when.slice(-4)}`,
    commits,
    uname: 'buildwithshivam.in · Next.js 16 · React 19 · Tailwind CSS 4 · Vercel',
  };
}
