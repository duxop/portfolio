import type { TechSlug } from './tech-icons';

// The home film's copy and the stack it builds (homepage concepts, rounds 2–4, 2026-11-28).
// Software first; the business sense is the second line. Every technology here is on the résumé.

export type FilmChapter = { rail: string; eyebrow: string; heading: string; note: string };

export const homeFilm = {
  opening: {
    rail: 'Opening',
    eyebrow: 'Full-stack software engineer',
    heading: { lead: 'I build the whole system,', emphasis: 'from the database to the deploy.' },
    note: 'And I learn how the business works first, so the software fits the way people actually work.',
  },
  chapters: [
    {
      rail: 'Read',
      eyebrow: 'Read the business',
      heading: 'Every system starts as a business process.',
      note: 'Orders, payments, stock, approvals. I learn how they really flow, including the exceptions nobody wrote down.',
    },
    {
      rail: 'Model',
      eyebrow: 'Model it',
      heading: 'I turn the process into a model.',
      note: 'Entities, rules and edge cases become a schema, and the database enforces the rules.',
    },
    {
      rail: 'Build',
      eyebrow: 'Build it',
      heading: 'Then I build every layer myself.',
      note: 'The database, a typed backend and APIs, and the apps people use every day.',
    },
    {
      rail: 'Ship',
      eyebrow: 'Ship it',
      heading: 'I ship it, and I own the pipeline.',
      note: 'Tests, CI, infrastructure as code, and releases that go out behind a smoke test.',
    },
    {
      rail: 'Run',
      eyebrow: 'Run it',
      heading: 'In production, 24/7, on this stack.',
      note: 'Every layer here is one I have shipped and run, in two systems that businesses use every day.',
    },
  ] satisfies FilmChapter[],
  /** Real problems a business owner says out loud: general, not one client's. Each one becomes a step. */
  messages: [
    { who: 'Owner · 9:42', text: 'Month-end closing takes us three days.', step: 'Reports' },
    { who: 'Accounts · 11:05', text: 'Who paid for order 218?', step: 'Payments' },
    { who: 'Store · 16:20', text: 'Stock in the sheet doesn’t match the godown.', step: 'Stock' },
  ],
  /** The business process; in production each step counts the requests it serves. */
  business: [
    { name: 'Orders', count: 846 },
    { name: 'Stock', count: 312 },
    { name: 'Invoices', count: 803 },
    { name: 'Payments', count: 791 },
    { name: 'Reports', count: 27 },
  ],
  /** The broken sheet the business runs on today. */
  sheet: {
    head: ['Order', 'Amount', 'Paid'],
    rows: [
      ['#214', '12,800', 'yes'],
      ['#215', '9,150', 'yes'],
      ['#216', '18,400', 'yes'],
      ['#217', '#REF!', '?'],
      ['#218', '4,200', 'call him'],
    ],
  },
  /** The sheet becomes this model, one field at a time. */
  schema: [
    'model Order {',
    '  id        String   @id',
    '  customer  Customer @relation(...)',
    '  invoice   Invoice?',
    '  total     Int      // paise, never floats',
    '  status    Status   @default(OPEN)',
    '}',
  ],
  /**
   * One terminal session through the whole film, from `mkdir` to production. `at` is the film's
   * second; each command comes just before what it makes on the right. A step's `checks` blink
   * the tools that ran it.
   */
  terminal: {
    title: '~/erp',
    /** Opens the terminal people can type in (ADR 0027). */
    play: 'Play in terminal',
    lines: [
      { at: 0, line: '$ mkdir erp && cd erp' },
      { at: 1, line: '$ git init' },
      { at: 1.5, line: 'Initialized empty Git repository' },
      { at: 2.1, line: '$ npm init -y' },
      { at: 2.6, line: 'Wrote to ~/erp/package.json' },
      { at: 3.1, line: '$ git add . && git commit -m "init"' },
      { at: 4.3, line: '$ open orders.xlsx' },
      { at: 5.1, line: '$ cat >> NOTES.md' },
      { at: 5.9, line: '- month-end close: 3 days' },
      { at: 7.1, line: '- order 218: who paid?' },
      { at: 8.3, line: '- stock ≠ godown' },
      { at: 8.7, line: '- #REF! in row 217' },
      { at: 9.4, line: '$ npx prisma init' },
      { at: 10.2, line: '✓ prisma/schema.prisma created' },
      { at: 12.4, line: '$ docker compose up -d db' },
      { at: 13, line: '✓ postgres started' },
      { at: 13.6, line: '$ npx prisma migrate dev' },
      { at: 14.4, line: '✓ migration applied' },
      { at: 15.9, line: '$ npm install express zod jsonwebtoken' },
      { at: 16.6, line: 'added 94 packages in 3s' },
      { at: 17.1, line: '$ npm install next react tailwindcss' },
      { at: 17.8, line: 'added 312 packages in 8s' },
      { at: 18.3, line: '$ npm test' },
      { at: 18.7, line: '✓ body checked by zod' },
      { at: 19, line: '✓ scoped to the tenant' },
      { at: 19.3, line: '✓ row locked, no double billing' },
      { at: 19.6, line: 'Tests  3 passed' },
      { at: 20.3, line: '$ git push origin main' },
      { at: 21, line: '✓ lint · typecheck', checks: ['githubactions'] },
      { at: 22, line: '✓ 955 tests passed', checks: ['vitest'] },
      { at: 23, line: '✓ image built', checks: ['docker'] },
      { at: 24, line: '✓ terraform plan · no drift', checks: ['terraform'] },
      {
        at: 25,
        line: '✓ smoke test · production',
        checks: ['amazonwebservices', 'googlecloud', 'cloudflare', 'nginx'],
      },
      { at: 25.6, line: '● live' },
      { at: 26.2, line: '$ tail -f logs/access.log' },
      { at: 28.4, line: 'POST /api/v1/orders    201  38ms' },
      { at: 28.7, line: 'GET  /api/v1/stock     200   9ms' },
      { at: 29, line: 'POST /api/v1/invoices  201  41ms' },
      { at: 29.3, line: 'POST /api/v1/payments  201  35ms' },
      { at: 29.6, line: 'GET  /api/v1/reports   200  62ms' },
    ] satisfies { at: number; line: string; checks?: TechSlug[] }[],
  },
  /** Over the stack at the film's end, before the tools streak into the work. */
  tools: 'The tools I build with',
  /** `enter` comes before the project's name, on the link into its world. */
  work: { label: 'Selected work', hint: 'Step into any one', enter: 'The making of' },
};

export type Layer = {
  id: 'ui' | 'api' | 'data' | 'ops' | 'ai';
  name: string;
  short: string;
  items: [TechSlug, string][];
};

/** The stack, layer by layer. Integrations sit at the end of the backend row. */
export const stack: Layer[] = [
  {
    id: 'ui',
    name: 'Frontend',
    short: 'UI',
    items: [
      ['nextdotjs', 'Next.js'],
      ['react', 'React'],
      ['javascript', 'JavaScript'],
      ['tailwindcss', 'Tailwind'],
      ['reactquery', 'TanStack'],
      ['shadcnui', 'shadcn/ui'],
      ['threedotjs', 'three.js'],
    ],
  },
  {
    id: 'api',
    name: 'Backend',
    short: 'API',
    items: [
      ['nodedotjs', 'Node.js'],
      ['express', 'Express'],
      ['typescript', 'TypeScript'],
      ['zod', 'Zod'],
      ['socketdotio', 'Socket.IO'],
      ['jsonwebtokens', 'JWT'],
      ['whatsapp', 'WhatsApp'],
      ['razorpay', 'Razorpay'],
    ],
  },
  {
    id: 'data',
    name: 'Data',
    short: 'Data',
    items: [
      ['postgresql', 'PostgreSQL'],
      ['prisma', 'Prisma'],
      ['databricks', 'Databricks'],
      ['python', 'Python'],
    ],
  },
  {
    id: 'ops',
    name: 'DevOps',
    short: 'Ops',
    items: [
      ['githubactions', 'Actions'],
      ['docker', 'Docker'],
      ['terraform', 'Terraform'],
      ['amazonwebservices', 'AWS'],
      ['googlecloud', 'GCP'],
      ['cloudflare', 'Cloudflare'],
      ['nginx', 'Nginx'],
      ['vitest', 'Vitest'],
    ],
  },
  {
    id: 'ai',
    name: 'AI',
    short: 'AI',
    items: [
      ['claude', 'Claude Code'],
      ['openai', 'ChatGPT'],
    ],
  },
];

/**
 * The project worlds, in this order in the work boxes, the dock's pop-up and the work bar.
 * A new project is one entry here, its screen in work-boxes.tsx and its world.
 */
export const projects = [
  {
    slug: 'crusher-erp',
    project: 'crusher',
    name: 'Crusher ERP',
    tag: 'Live, 24/7',
    line: 'Billing and ERP for a stone-crusher site.',
  },
  {
    slug: 'clinicxpert',
    project: 'clinic',
    name: 'ClinicXpert',
    tag: '7 clinics',
    line: 'Clinic management, from the front desk to the doctor’s room.',
  },
  {
    slug: 'shelfstack',
    project: 'shelf',
    name: 'Shelfstack',
    tag: 'In build',
    line: 'An iPhone app that warns you before supplements and skincare run out.',
  },
] as const;

/** The work bar at the foot of the screen (ADR 0022). */
export const workBar = { label: 'Work', title: 'Selected work', count: 'projects' };

/** Said on each work box: the screens are copies of the real apps, filled with made-up data. */
export const demoNote = 'Demo data';

/**
 * The products' real main screens, rebuilt from their code (crusher: the Live Board; ClinicXpert:
 * Today; Shelfstack: Today, from its UI.md §3.1 and sample data §1.14). They show in the work
 * boxes, the work bar and at a world's "Build". Every name, number and plate is made up.
 */
export const demo = {
  crusher: {
    site: 'D',
    date: 'Sat, 28 Nov',
    shift: 'Shift A · 06:00–14:00',
    chips: ['Scale · Live', 'Slip printer'],
    newTrip: '+ New Trip',
    user: 'RK',
    title: 'Live Board',
    sub: 'Active trips, site-wide.',
    actions: ['Past Trips', 'Cash'],
    metrics: [
      { label: 'Active trucks', value: '7' },
      { label: 'Cash in drawer', value: '₹48,250', sub: ['Party advances', '₹6,000'] },
      {
        label: 'Net cash in shift',
        value: '₹1,12,400',
        sub: ['Actual cash collected', '₹1,18,400'],
      },
      { label: 'Awaiting payment', value: '2', next: '3' },
    ],
    search: 'Search truck or trip number…',
    materials: [
      { name: '20mm', count: 3, color: '#2a78d6' },
      { name: '10mm', count: 2, color: '#eb6834' },
      { name: 'Dust', count: 2, color: '#1baf7a' },
    ],
    /** The truck on the scale: its exit weight comes in live, then the trip is priced. */
    live: {
      truck: 'HR 55 AB 1234',
      trip: 'T-0419',
      material: '20mm',
      color: '#2a78d6',
      dwell: '6m',
      entry: '11.82 t',
      exitKg: 36760,
      net: '24.94 t',
      amount: '₹11,223',
    },
    trips: [
      {
        truck: 'HR 69 C 4471',
        trip: 'T-0417',
        material: '10mm',
        color: '#eb6834',
        dwell: '41m',
        heat: 'yellow',
        entry: '13.05 t',
        net: '21.30 t',
        amount: '₹9,585',
        action: 'Checkout',
      },
      {
        truck: 'RJ 14 GD 8823',
        trip: 'T-0415',
        material: 'Dust',
        color: '#1baf7a',
        dwell: '1h18m',
        heat: 'orange',
        entry: '10.40 t',
        net: '15.60 t',
        amount: '₹6,240',
        action: 'Take payment',
        note: 'Bill issued · payment pending',
      },
    ],
    words: {
      entry: 'Entry',
      net: 'Net',
      exit: 'kg',
      capture: 'Capture',
      saveExit: 'Save exit',
      checkout: 'Checkout',
      print: 'Print slip',
    },
  },
  clinic: {
    brand: 'ClinicXpert',
    clinic: 'Demo Clinic',
    nav: ['Home', 'Patients', 'Appointments', 'Invoices', 'Collection', 'Analytics'],
    date: 'Saturday, 28 November',
    title: 'Today',
    actions: ['Register patient', 'Book appointment'],
    stats: [
      { tone: 'confirmed', label: 'Booked', value: '24', note: 'Not cancelled' },
      { tone: 'checked-in', label: 'Waiting', value: '3', next: '2', note: '1 with the doctor' },
      { tone: 'completed', label: 'Done', value: '11', next: '12', note: 'Completed visits' },
      {
        tone: 'brand',
        label: 'Collected',
        value: '₹18,600',
        next: '₹19,100',
        note: 'Payments less refunds',
      },
    ],
    list: 'Appointments',
    head: ['Time', 'Patient', 'Doctor', 'Booked via', 'Status'],
    /** The day list. The first three rows move on during the loop: done, started, checked in. */
    rows: [
      {
        time: '10:30',
        name: 'Ritu Verma',
        no: 'P-0142',
        doctor: 'Dr. A. Rao',
        slot: 0,
        via: 'Walk in',
        status: ['in-progress', 'completed'],
        action: 'Complete',
      },
      {
        time: '10:45',
        name: 'Aman Gupta',
        no: 'P-0156',
        doctor: 'Dr. S. Kapoor',
        slot: 1,
        via: 'Phone',
        status: ['checked-in', 'in-progress'],
        action: 'Start',
        next: 'Complete',
      },
      {
        time: '11:00',
        name: 'Neha Singh',
        no: 'P-0161',
        doctor: 'Dr. A. Rao',
        slot: 0,
        via: 'Website',
        status: ['confirmed', 'checked-in'],
        action: 'Check in',
        next: 'Start',
      },
      {
        time: '11:15',
        name: 'Karan Mehta',
        no: 'P-0170',
        doctor: 'Dr. S. Kapoor',
        slot: 1,
        via: 'QR',
        status: ['confirmed'],
        action: 'Check in',
      },
      {
        time: '11:30',
        name: 'Pooja Yadav',
        no: 'P-0173',
        doctor: '',
        slot: 2,
        via: 'Mobile app',
        status: ['pending'],
        action: 'Confirm',
      },
    ],
    noDoctor: 'No doctor yet',
    open: 'Open',
    status: {
      pending: 'Pending',
      confirmed: 'Confirmed',
      'checked-in': 'Checked in',
      'in-progress': 'In progress',
      completed: 'Completed',
    },
    toast: 'Bill sent on WhatsApp · INV-0231',
  },
  shelf: {
    time: '1:05',
    date: 'Thursday, Oct 29',
    streak: '12',
    initials: 'AM',
    greeting: 'Good afternoon, Alex',
    ring: { done: 3, of: 8, lead: '4 left today', next: 'Next: Lunch at 1:00 PM' },
    /** One segment a day up to the next milestone. */
    streakBar: { days: 12, to: 14, note: 'Day 12. 2 days to your new app icon' },
    upNext: {
      label: 'Up next · 1:00 PM',
      badge: 'Now',
      name: 'Lunch',
      left: '1 item left',
      item: { name: 'Probiotic', sub: '1 capsule, with food' },
    },
    earlier: {
      label: 'Earlier today',
      name: 'Morning',
      meta: '3 of 4 done',
      action: 'Show all',
      item: { name: 'Sunscreen SPF 50', sub: 'Still open' },
    },
    later: { label: 'Later today', name: 'Night', meta: '9:30 PM · 3 items' },
    tabs: ['Today', 'Shelf', 'Spend', 'Progress'],
  },
} as const;
