import { describe, expect, it } from 'vitest';
import { terminalData, type Counts } from '@/content/terminal';
import { closest, complete, run } from './terminal';

const counts: Counts = {
  total: 600,
  repos: 4,
  yearAdded: 900,
  projects: { 'crusher-erp': 300, clinicxpert: 200, shelfstack: 50 },
  languages: { TypeScript: 400, Markdown: 150, Swift: 50 },
  commits: 1056,
};
const d = terminalData(counts);
const say = (lines: { t: string }[][]) => lines.map((l) => l.map((x) => x.t).join('')).join('\n');

describe('run', () => {
  it('answers whoami, and the ways people ask it', () => {
    for (const q of ['whoami', 'Who am I?', 'about', '  WHOAMI  ']) {
      expect(say(run(q, d, []).lines)).toContain('shivam sangwan');
    }
  });

  it('shows the work with each project and its line count', () => {
    const out = say(run('show work', d, []).lines);
    for (const pr of d.projects) {
      expect(out).toContain(pr.slug);
      expect(out).toContain(pr.lines.toLocaleString('en-US'));
    }
  });

  it('adds the languages up to the total', () => {
    expect(d.languages.reduce((s, [, n]) => s + n, 0)).toBe(d.total);
    const out = say(run('show lines', d, []).lines);
    expect(out).toContain('600 lines in 4 repos');
    expect(out).toContain('1,056 in 4 repos');
    expect(out).toContain('900 lines in the last 12 months');
  });

  it('moves around the files and reads them', () => {
    const inWork = run('cd work', d, []);
    expect(inWork.cwd).toEqual(['work']);
    expect(say(run('ls', d, inWork.cwd).lines)).toContain('shelfstack/');
    expect(run('cd ..', d, inWork.cwd).cwd).toEqual([]);
    expect(say(run('cat about.txt', d, []).lines)).toBe(say(run('whoami', d, []).lines));
    expect(say(run('cat ~/work/clinicxpert/README.md', d, ['work']).lines)).toContain(
      'clinicxpert',
    );
    expect(say(run('cd nowhere', d, []).lines)).toContain('no such file');
    expect(say(run('cat work', d, []).lines)).toContain('is a directory');
    expect(run('cd ../../..', d, ['work']).cwd).toEqual([]);
  });

  it('opens projects on this site and the rest in a new tab', () => {
    expect(run('open crusher-erp', d, []).go).toBe('/work/crusher-erp');
    expect(run('open .', d, ['work', 'shelfstack']).go).toBe('/work/shelfstack');
    expect(run('open resume', d, []).open).toBe(d.resume);
    expect(run('open github', d, []).open).toContain('github.com');
    expect(run('exit', d, []).go).toBe('/');
  });

  it('clears, repeats and remembers', () => {
    expect(run('clear', d, []).clear).toBe(true);
    expect(say(run('!!', d, [], ['contact']).lines)).toContain('email');
    expect(say(run('history', d, [], ['whoami', 'ls']).lines)).toMatch(/1\s+whoami[\s\S]*2\s+ls/);
  });

  it('says what it does not know, and guesses close typos', () => {
    const out = say(run('whomai', d, []).lines);
    expect(out).toContain('command not found: whomai');
    expect(out).toContain('did you mean whoami');
    expect(closest('zzzzzz')).toBeNull();
  });

  it('keeps the visitor text as plain text', () => {
    const lines = run('echo <img src=x onerror=alert(1)>', d, []).lines;
    expect(lines[0]?.[0]?.t).toBe('<img src=x onerror=alert(1)>');
  });
});

describe('fastfetch', () => {
  it('shows who I am, the education, the commits and the code', () => {
    const card = say(run('fastfetch', d, []).lines);
    expect(card).toContain(`software since ${d.since}`);
    expect(card).toContain('BITS Pilani');
    expect(card).toContain(d.commits.total.toLocaleString('en-US'));
    expect(card).toContain(d.total.toLocaleString('en-US'));
    expect(say(run('neofetch', d, []).lines)).toBe(card);
  });

  it('puts the art beside the facts when wide and above them when narrow', () => {
    const wide = run('fastfetch', d, [], [], { cols: 100 }).lines;
    const narrow = run('fastfetch', d, [], [], { cols: 40 }).lines;
    expect(say(wide).split('\n')[0]).toContain('shivam');
    expect(say(narrow).split('\n')[0]).not.toContain('shivam');
    expect(
      say(narrow)
        .split('\n')
        .every((l) => l.length <= 40),
    ).toBe(true);
  });
});

describe('complete', () => {
  it('fills in one match and lists several', () => {
    expect(complete('neo', d, []).value).toBe('neofetch ');
    expect(complete('cd w', d, []).value).toBe('cd work/');
    const two = complete('show s', d, []);
    expect(two.options).toEqual(expect.arrayContaining(['stack', 'shelfstack']));
    expect(two.value).toBe('show s');
    expect(complete('xyz', d, []).options).toEqual([]);
  });
});
