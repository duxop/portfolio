// The terminal page's engine (ADR 0027): parses a typed command and returns the lines it prints.
// Pure, so the page and the tests run the same code. The visitor's words are only ever text: the
// page renders them as React text, never as HTML.

export type Tone =
  'dim' | 'hi' | 'ok' | 'err' | 'key' | 'c1' | 'c2' | 'c3' | `sw${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`;
export type Piece = { t: string; tone?: Tone; href?: string };
export type Line = Piece[];

export type TerminalProject = {
  slug: string;
  name: string;
  tone: 'c1' | 'c2' | 'c3';
  status: string;
  about: string;
  steps: string[];
  next?: string;
  facts: string[];
  lines: number;
};

export type TerminalData = {
  name: string;
  title: string;
  headline: string;
  note: string;
  invite: string;
  site: string;
  projects: TerminalProject[];
  stack: { layer: string; tools: string[] }[];
  languages: [string, number][];
  total: number;
  /** How many repos the total counts. */
  repos: number;
  contact: { label: string; text: string; href: string }[];
  resume: string;
  /** The year of the first software role. */
  since: string;
  education: string;
  /** Commits on GitHub: in all, and in the last 12 months; and the lines added in those 12 months. */
  commits: { total: number; year: number; lines: number };
  uname: string;
};

/** Where the visitor is: [] is ~, ['work'] is ~/work, ['work', slug] is a project. */
export type Cwd = string[];

export type Result = {
  lines: Line[];
  cwd: Cwd;
  /** Clear the screen first. */
  clear?: boolean;
  /** Go to a page of this site. */
  go?: string;
  /** Open this address in a new tab. */
  open?: string;
};

const fmt = (n: number) => n.toLocaleString('en-US');
const p = (t: string, tone?: Tone, href?: string): Piece => ({ t, tone, href });
const text = (t: string, tone?: Tone): Line => [p(t, tone)];
const BLANK: Line = [];

/** The commands help lists, in order, with what each does. */
export const COMMANDS: [string, string][] = [
  ['help', 'this list, or help <command>'],
  ['whoami', 'who i am'],
  ['show work', 'what i have built'],
  ['show <project>', 'one project in full'],
  ['show stack', 'what i build with'],
  ['show lines', 'my lines, by language'],
  ['contact', 'how to reach me'],
  ['open <name>', 'open a project, resume, github, linkedin or x'],
  ['fastfetch', 'everything on one card'],
  ['ls, cd, cat, pwd', 'look around the files'],
  ['history', 'what you typed (!! runs the last one)'],
  ['clear', 'clear the screen (ctrl+l)'],
  ['home', 'back to the website'],
];

const NAMES = [
  'help',
  'whoami',
  'show',
  'contact',
  'open',
  'fastfetch',
  'neofetch',
  'ls',
  'cd',
  'cat',
  'pwd',
  'history',
  'clear',
  'home',
  'exit',
  'echo',
  'date',
  'uname',
  'resume',
];

const ALIASES: Record<string, string> = {
  about: 'whoami',
  'ask about me': 'whoami',
  'who are you': 'whoami',
  'who am i': 'whoami',
  me: 'whoami',
  work: 'show work',
  projects: 'show work',
  stack: 'show stack',
  lines: 'show lines',
  loc: 'show lines',
  email: 'contact',
  hire: 'contact',
  'hire me': 'contact',
  '?': 'help',
  man: 'help',
  dir: 'ls',
  cls: 'clear',
  logout: 'exit',
  quit: 'exit',
};

// ---- What the commands print ----

const whoami = (d: TerminalData): Line[] => [
  [p(d.name), p(` · ${d.title}`, 'dim')],
  BLANK,
  text(d.headline),
  text(d.note, 'dim'),
  BLANK,
  [p('two systems in production, one app in build. type ', 'dim'), p('show work', 'hi')],
];

const checks = (pr: TerminalProject): Line => [
  p(' '),
  ...pr.steps.flatMap((s) => [p('✓', 'ok'), p(` ${s} `)]),
  ...(pr.next ? [p('○', 'dim'), p(` ${pr.next}`, 'dim')] : []),
];

const project = (pr: TerminalProject): Line[] => [
  [p(pr.slug.padEnd(14), pr.tone), p(pr.status, 'dim')],
  checks(pr),
  text(`  ${pr.about}`),
  text(`  ${[`${fmt(pr.lines)} lines`, ...pr.facts].join(' · ')}`, 'dim'),
  [
    p('  -> ', 'dim'),
    p(`open ${pr.slug}`, 'hi'),
    p(' or visit ', 'dim'),
    p(`/work/${pr.slug}`, 'hi', `/work/${pr.slug}`),
  ],
];

const work = (d: TerminalData): Line[] =>
  d.projects.flatMap((pr, i) => [...(i ? [BLANK] : []), ...project(pr)]);

const BAR = 18;
const bar = (d: TerminalData, lang: string, n: number): Line => {
  const cells = Math.max(1, Math.round((n / d.total) * BAR));
  return [
    p(lang.padEnd(12)),
    p('='.repeat(cells), 'hi'),
    p('·'.repeat(BAR - cells), 'dim'),
    p(fmt(n).padStart(9)),
  ];
};

const linesByLanguage = (d: TerminalData): Line[] => [
  ...d.projects.map((pr) => [
    p(pr.slug.padEnd(14), pr.tone),
    p(`${fmt(pr.lines).padStart(7)} lines`),
  ]),
  BLANK,
  ...d.languages.map(([l, n]) => bar(d, l, n)),
  text('-'.repeat(BAR + 21), 'dim'),
  [p('total'.padEnd(12)), p(fmt(d.total), 'hi'), p(` lines in ${d.repos} repos`, 'dim')],
  [
    p('commits'.padEnd(12)),
    p(fmt(d.commits.total), 'hi'),
    p(' on GitHub · ', 'dim'),
    p(fmt(d.commits.year), 'hi'),
    p(' in the last 12 months', 'dim'),
  ],
  [p(' '.repeat(12)), p(fmt(d.commits.lines), 'hi'), p(' lines in the last 12 months', 'dim')],
  BLANK,
  text(
    'total: every line on main in my repos that git blame gives to me, docs and blank lines too.',
    'dim',
  ),
  text('last 12 months: every line in my commits, so a line changed twice counts twice.', 'dim'),
];

const stackLines = (d: TerminalData): Line[] =>
  d.stack.map(({ layer, tools }) => [p(layer.padEnd(10), 'dim'), p(tools.join(' · '))]);

const contactLines = (d: TerminalData): Line[] => [
  text(d.invite),
  BLANK,
  ...d.contact.map((c) => [p(c.label.padEnd(10), 'dim'), p(c.text, 'hi', c.href)]),
  [p('résumé'.padEnd(10), 'dim'), p(d.site + d.resume, 'hi', d.resume)],
];

const ART = [
  ' ____  ____  ',
  '/ ___|/ ___| ',
  '\\___ \\\\___ \\ ',
  ' ___) |___) |',
  '|____/|____/ ',
];
/** The art's lines, top to bottom, in the projects' colours and the site's yellow. */
const ART_TONES: Tone[] = ['c1', 'c3', 'hi', 'ok', 'c2'];
const KEY = 11;

/** Wraps a value to `cols`; lines after the first start at the value column. */
const wrapValue = (v: string, cols: number): string[] => {
  const out: string[] = [];
  let line = '';
  for (const word of v.split(' ')) {
    if (line && line.length + 1 + word.length > cols) {
      out.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  return [...out, line];
};

/**
 * The fastfetch card: the art, then who I am, the work, the commits and the code. At `cols` of 80
 * or more the art sits beside the facts; narrower, it sits above them.
 */
const fastfetch = (d: TerminalData, cols: number): Line[] => {
  const top = d.languages[0];
  const facts: [string, string][] = [
    ['role', d.title],
    ['builds', 'the whole system, database to deploy'],
    ['building', `software since ${d.since}`],
    ['education', d.education],
    ['work', '2 in production · 1 in build'],
    ['commits', `${fmt(d.commits.total)} on GitHub · ${fmt(d.commits.year)} in the last 12 months`],
    [
      'code',
      `${fmt(d.total)} lines${top ? ` · ${Math.round((top[1] / d.total) * 100)}% ${top[0]}` : ''}`,
    ],
    ['site', d.site],
  ];
  const side = cols >= 80;
  const valueCols = Math.max(20, cols - KEY - (side ? ART[0]!.length + 3 : 0));
  const rows: Line[] = [
    [p('shivam', 'hi'), p('@', 'dim'), p(d.site.replace('.in', ''), 'ok')],
    text('-'.repeat(22), 'dim'),
    ...facts.flatMap(([k, v]) =>
      wrapValue(v, valueCols).map((part, i) => [p((i ? '' : k).padEnd(KEY), 'key'), p(part)]),
    ),
    ([1, 2, 3, 4, 5, 6, 7, 8] as const).map((n) => p('   ', `sw${n}`)),
  ];
  const art = ART.map((a, i): Line => [p(a, ART_TONES[i])]);
  if (!side) return [...art, BLANK, ...rows];
  const blank = ' '.repeat(ART[0]!.length);
  return rows.map((r, i) => [...(art[i] ?? [p(blank)]), p('   '), ...r]);
};

const help = (topic?: string): Line[] => {
  if (topic) {
    const hit = COMMANDS.find(([c]) => c.split(/[ ,]/)[0] === topic);
    return hit
      ? [[p(hit[0], 'hi'), p(`  ${hit[1]}`, 'dim')]]
      : [text(`no help for ${topic}. type help for the list.`, 'err')];
  }
  return [
    text(
      'type a command and press enter. tab completes, ↑ and ↓ go through what you typed.',
      'dim',
    ),
    BLANK,
    ...COMMANDS.map(([c, what]) => [p(`  ${c.padEnd(18)}`, 'hi'), p(what, 'dim')]),
  ];
};

// ---- The files ----

type Node = { dir: Record<string, Node> } | { read: (d: TerminalData) => Line[] };

const tree = (d: TerminalData): Node => ({
  dir: {
    'about.txt': { read: whoami },
    'stack.txt': { read: stackLines },
    'lines.txt': { read: linesByLanguage },
    'contact.txt': { read: contactLines },
    'resume.pdf': {
      read: () => [text('resume.pdf is a PDF. type open resume to read it.', 'dim')],
    },
    work: {
      dir: Object.fromEntries(
        d.projects.map((pr) => [pr.slug, { dir: { 'README.md': { read: () => project(pr) } } }]),
      ),
    },
  },
});

const pathName = (cwd: Cwd) => ['~', ...cwd].join('/');

/** Resolves a path from `cwd`; null if it leaves ~ or names nothing. */
function resolve(root: Node, cwd: Cwd, arg = '~'): { path: Cwd; node: Node } | null {
  const parts = arg.startsWith('~') ? arg.slice(1).split('/') : [...cwd, ...arg.split('/')];
  const path: Cwd = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      path.pop();
      continue;
    }
    path.push(part);
  }
  let node: Node = root;
  for (const part of path) {
    if (!('dir' in node)) return null;
    const next: Node | undefined = node.dir[part];
    if (!next) return null;
    node = next;
  }
  return { path, node };
}

const listing = (node: Node, long: boolean, d: TerminalData, path: Cwd): Line[] => {
  if (!('dir' in node)) return [];
  const names = Object.keys(node.dir);
  if (long && path.length === 1 && path[0] === 'work') {
    return d.projects.map((pr) => [
      p(`${pr.slug}/`.padEnd(15), pr.tone),
      p(pr.status.padEnd(36), 'dim'),
      p(`${fmt(pr.lines)} lines`),
    ]);
  }
  const shown = names.map((n) => ('dir' in node.dir[n]! ? p(`${n}/`, 'hi') : p(n)));
  return long ? shown.map((s) => [s]) : [shown.flatMap((s, i) => (i ? [p('  '), s] : [s]))];
};

/** The closest known command, if it is at most two edits away. */
export function closest(word: string): string | null {
  const dist = (a: string, b: string) => {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0]!;
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const cur = row[j]!;
        row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = cur;
      }
    }
    return row[b.length]!;
  };
  let best: string | null = null;
  let bestD = 3;
  for (const name of NAMES) {
    const dd = dist(word, name);
    if (dd < bestD) [best, bestD] = [name, dd];
  }
  return best;
}

// ---- Running a command ----

/** Runs one typed line. `history` is what was typed before it, oldest first. */
export function run(
  raw: string,
  d: TerminalData,
  cwd: Cwd,
  history: string[] = [],
  { now = new Date(), cols = 100 }: { now?: Date; cols?: number } = {},
): Result {
  let input = raw.trim().replace(/\s+/g, ' ').slice(0, 200);
  if (input === '!!') input = history.at(-1) ?? '';
  if (!input) return { lines: [], cwd };

  const lower = input.toLowerCase().replace(/[?!.]+$/, '');
  const alias = ALIASES[lower];
  const [cmd = '', ...args] = (alias ?? input).split(' ');
  const name = cmd.toLowerCase();
  const arg = args.join(' ');
  const root = tree(d);
  const out = (lines: Line[], extra: Partial<Result> = {}): Result => ({ lines, cwd, ...extra });
  const find = (slug: string) =>
    d.projects.find((pr) => pr.slug === slug.toLowerCase().replace(/\/$/, ''));

  switch (name) {
    case 'help':
      return out(help(arg.toLowerCase() || undefined));
    case 'whoami':
      return out(whoami(d));
    case 'contact':
      return out(contactLines(d));
    case 'fastfetch':
    case 'neofetch':
      return out(fastfetch(d, cols));
    case 'resume':
      return out([
        [p('the résumé: ', 'dim'), p(d.site + d.resume, 'hi', d.resume)],
        text('type open resume to open it.', 'dim'),
      ]);
    case 'show': {
      const what = arg.toLowerCase();
      if (what === 'work' || what === 'projects') return out(work(d));
      if (what === 'stack') return out(stackLines(d));
      if (what === 'lines') return out(linesByLanguage(d));
      const pr = find(what);
      if (pr) return out(project(pr));
      return out([
        text(what ? `show: nothing called ${what}.` : 'show what?', 'err'),
        text(`try: show work, show stack, show lines, show ${d.projects[0]?.slug ?? ''}`, 'dim'),
      ]);
    }
    case 'open': {
      const what = arg.toLowerCase() || (cwd[0] === 'work' && cwd[1]) || '';
      const pr = find(what === '.' && cwd[1] ? cwd[1] : what);
      if (pr) return out([text(`opening ${pr.name}…`, 'dim')], { go: `/work/${pr.slug}` });
      if (what === 'resume' || what === 'résumé')
        return out([text('opening the résumé in a new tab…', 'dim')], { open: d.resume });
      const link = d.contact.find((c) => c.label === what);
      if (link) return out([text(`opening ${link.text}…`, 'dim')], { open: link.href });
      if (what === 'site' || what === 'home')
        return out([text('taking you home…', 'dim')], { go: '/' });
      return out([
        text(what ? `open: nothing called ${what}.` : 'open what?', 'err'),
        text(`try: open ${d.projects[0]?.slug ?? ''}, open resume, open github`, 'dim'),
      ]);
    }
    case 'ls': {
      const long = args.some((a) => a.startsWith('-') && a.includes('l'));
      const target = args.find((a) => !a.startsWith('-'));
      const hit = resolve(root, cwd, target ?? pathName(cwd));
      if (!hit) return out([text(`ls: ${target}: no such file or directory`, 'err')]);
      if (!('dir' in hit.node)) return out([text(target ?? '')]);
      return out(listing(hit.node, long, d, hit.path));
    }
    case 'cd': {
      const hit = resolve(root, cwd, arg || '~');
      if (!hit) return out([text(`cd: ${arg}: no such file or directory`, 'err')]);
      if (!('dir' in hit.node)) return out([text(`cd: ${arg}: not a directory`, 'err')]);
      return { lines: [], cwd: hit.path };
    }
    case 'cat': {
      if (!arg) return out([text('cat what? try: cat about.txt', 'err')]);
      const hit = resolve(root, cwd, arg);
      if (!hit) return out([text(`cat: ${arg}: no such file or directory`, 'err')]);
      if ('dir' in hit.node) return out([text(`cat: ${arg}: is a directory`, 'err')]);
      return out(hit.node.read(d));
    }
    case 'pwd':
      return out([text(`/home/shivam${cwd.length ? `/${cwd.join('/')}` : ''}`)]);
    case 'history':
      return out(history.map((h, i) => [p(String(i + 1).padStart(4), 'dim'), p(`  ${h}`)]));
    case 'clear':
      return { lines: [], cwd, clear: true };
    case 'echo':
      return out([text(arg)]);
    case 'date':
      return out([text(now.toString())]);
    case 'uname':
      return out([text(d.uname)]);
    case 'home':
    case 'exit':
      return out([text('bye. taking you home…', 'dim')], { go: '/' });
    case 'sudo':
      return out([
        text('visitor is not in the sudoers file. this incident will be reported.', 'err'),
      ]);
    case 'rm':
      return out([text('rm: permission denied. everything here is read-only.', 'err')]);
    case 'hi':
    case 'hello':
    case 'hey':
      return out([
        [p('hi! type ', 'dim'), p('help', 'hi'), p(' to see what you can do here.', 'dim')],
      ]);
    case 'ping':
      return out([text('pong')]);
    default: {
      const guess = closest(name);
      return out([
        text(`command not found: ${cmd}`, 'err'),
        guess
          ? [p('did you mean ', 'dim'), p(guess, 'hi'), p('? type help for the list.', 'dim')]
          : [p('type ', 'dim'), p('help', 'hi'), p(' for the list.', 'dim')],
      ]);
    }
  }
}

/** Completes the word being typed. One match fills it in; several come back as options. */
export function complete(
  raw: string,
  d: TerminalData,
  cwd: Cwd,
): { value: string; options: string[] } {
  const parts = raw.replace(/^\s+/, '').split(' ');
  const word = parts.at(-1) ?? '';
  let pool: string[];
  if (parts.length === 1) pool = NAMES;
  else {
    const first = parts[0]!.toLowerCase();
    if (first === 'show') pool = ['work', 'stack', 'lines', ...d.projects.map((pr) => pr.slug)];
    else if (first === 'open')
      pool = [
        ...d.projects.map((pr) => pr.slug),
        'resume',
        'site',
        ...d.contact.map((c) => c.label),
      ];
    else if (first === 'help') pool = NAMES;
    else if (first === 'cd' || first === 'ls' || first === 'cat') {
      const slash = word.lastIndexOf('/');
      const base = slash >= 0 ? word.slice(0, slash + 1) : '';
      const hit = resolve(tree(d), cwd, base || pathName(cwd));
      pool =
        hit && 'dir' in hit.node
          ? Object.entries(hit.node.dir).map(([n, node]) => base + n + ('dir' in node ? '/' : ''))
          : [];
    } else pool = [];
  }
  const options = pool.filter((o) => o.startsWith(word.toLowerCase()));
  if (!options.length) return { value: raw, options: [] };
  if (options.length === 1) {
    const done = options[0]!;
    return {
      value: [...parts.slice(0, -1), done].join(' ') + (done.endsWith('/') ? '' : ' '),
      options: [],
    };
  }
  let prefix = options[0]!;
  for (const o of options) while (!o.startsWith(prefix)) prefix = prefix.slice(0, -1);
  return { value: [...parts.slice(0, -1), prefix].join(' '), options };
}

/** The prompt's path, like ~/work. */
export const promptPath = pathName;
