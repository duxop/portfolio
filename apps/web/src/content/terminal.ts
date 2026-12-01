// The terminal page's copy and facts (ADR 0027). The facts come from the rest of the site's
// content; the page builds them on the server and hands the browser only this small object.
import { z } from 'zod';
import type { TerminalData } from '@/lib/terminal';
import { homeFilm, projects, stack } from './home';
import { resumeHref, socials } from './links';
import { resume } from './resume';
import { contact, emailHref, site, whatsappHref, worlds } from './site';

/**
 * The line and commit counts. The "count" Action in the duxop profile repo makes them and commits
 * them to `terminal/lines.json`, so the README and this page show the same numbers (ADR 0028).
 */
const COUNTS_URL = 'https://raw.githubusercontent.com/duxop/duxop/main/terminal/lines.json';

const countsSchema = z.object({
  total: z.number(),
  repos: z.number(),
  yearAdded: z.number(),
  projects: z.record(z.string(), z.number()),
  languages: z.record(z.string(), z.number()),
  commits: z.number(),
});
export type Counts = z.infer<typeof countsSchema>;

/**
 * Reads the counts once, at build time. If the read fails, the build fails and the live site stays
 * as it was.
 */
export async function loadCounts(): Promise<Counts> {
  // Next keeps a build's fetch in its cache and gives it to the next build, on Vercel too. A new
  // URL on each build makes it read the file again.
  const res = await fetch(`${COUNTS_URL}?build=${Date.now()}`);
  if (!res.ok) throw new Error(`The counts: ${res.status} from ${COUNTS_URL}`);
  return countsSchema.parse(await res.json());
}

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

/** Builds the terminal's data from the site's content and the counts. Runs on the server. */
export function terminalData(counts: Counts): TerminalData {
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
        lines: counts.projects[p.slug] ?? 0,
      };
    }),
    stack: [
      ...stack.map((layer) => ({
        layer: layer.name.toLowerCase(),
        tools: layer.items.map(([, name]) => name),
      })),
      { layer: 'ios', tools: ['Swift 6', 'GRDB'] },
    ],
    languages: Object.entries(counts.languages),
    total: counts.total,
    repos: counts.repos,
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
    commits: { total: counts.commits, lines: counts.yearAdded },
    uname: 'buildwithshivam.in · Next.js 16 · React 19 · Tailwind CSS 4 · Vercel',
  };
}
