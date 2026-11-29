// All copy on the site. Facts come from the resume (jobs/resume.tex, October 2026) and the brief.
// The crusher client's own figures (sales, plant count, manual work saved) stay out until the
// owner approves them (brief §4).

export const site = {
  name: 'Shivam Sangwan',
  url: 'https://buildwithshivam.in',
  title: 'Shivam Sangwan · Full-stack software engineer',
  description:
    'Full-stack software engineer. I build the whole system, from the database to the deploy, around how the business really works. Two systems in production.',
  repo: 'https://github.com/duxop/portfolio',
};

export const contact = {
  heading: 'Tell me how your business runs today.',
  whatsappNumber: '917414007642',
  whatsappDisplay: '+91 74140 07642',
  whatsappText: 'Hi Shivam, I found you on buildwithshivam.in',
  email: 'hello@buildwithshivam.in',
  emailSubject: 'Enquiry from buildwithshivam.in',
  bio: "I build software around how a business already works. You'll talk to me directly, from the first call to handover.",
  // Set to { src: '/shivam.jpg' } once the photo is in apps/web/public.
  photo: null as { src: string } | null,
  formNote: "Goes to my inbox. This site doesn't store it.",
  replyTime: 'one working day',
};

export const whatsappHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappText)}`;
export const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent(contact.emailSubject)}`;

export type Chapter = { rail: string; label: string; heading: string; note: string };

export type Project = 'crusher' | 'clinic';

/** Each project film's chapters after its opening (ADR 0013, ADR 0015). */
export const chapters: Record<Project, Chapter[]> = {
  crusher: [
    {
      rail: 'The mess',
      label: 'The mess',
      heading: 'A stone-crusher site ran on Excel, paper slips and phone calls.',
      note: 'Weighbridge slips, bills, customer records and the day’s figures sat in separate sheets and books, updated by hand.',
    },
    {
      rail: 'Observe',
      label: 'Observe',
      heading: 'I sat at the weighbridge and mapped how a truck becomes a bill.',
      note: 'Weigh in, load, weigh out, invoice, payment. Every step, and every exception.',
    },
    {
      rail: 'Build',
      label: 'Build',
      heading: 'Then I built one system around that flow.',
      note: 'Weighbridge readings, GST invoices, payments and a ledger in one place. Live in under nine weeks.',
    },
    {
      rail: 'Refined',
      label: 'Refined',
      heading: 'Now it runs the site, around the clock.',
      note: 'Billing, records and reports in one system, and the owner sees the day’s numbers without asking.',
    },
  ],
  clinic: [
    {
      rail: 'The mess',
      label: 'The mess',
      heading: 'Small clinics run the day on paper registers, appointment books and WhatsApp.',
      note: 'The register, the calendar, the prescriptions and the bills all live in different places.',
    },
    {
      rail: 'Observe',
      label: 'Observe',
      heading:
        'I followed the front desk through a day, from the first patient to closing the till.',
      note: 'Register, book, consult, prescribe, bill.',
    },
    {
      rail: 'Build',
      label: 'Build',
      heading: 'Then I built ClinicXpert around that day.',
      note: 'A live appointment calendar, prescriptions by pen or voice, GST billing and WhatsApp reminders in one app.',
    },
    {
      rail: 'Refined',
      label: 'Refined',
      heading: 'Seven clinics run on it today.',
      note: 'From the front desk to the doctor’s room, one system instead of five.',
    },
  ],
};

export const stills: Record<Project, string> = {
  crusher:
    'Scattered rocks and spreadsheet cells pass through a crusher and come out as an ordered dashboard.',
  clinic:
    'A busy clinic reception, papers flying and people rushing, turns into an orderly waiting room with a queue screen.',
};

/** A project's world page (ADR 0019): its hero, statement, pictures and numbers. */
export type WorldCopy = {
  /** The full-width wordmark at the foot of the hero. */
  name: string;
  intro: string;
  /** The status line under the intro. */
  label: string;
  /** Over the product's real screen. */
  product: string;
  /** One big sentence; its words light up as it scrolls by. */
  statement: string;
  /** What the hero's footage shows (also the stand-in's label until it lands). */
  shots: { hero: string };
  numbers: { value: string; label: string }[];
  /**
   * Footage that plays behind the hero, the statement and the chapters while their words scroll
   * over it (ADR 0019): a landscape loop, a portrait cut of it for portrait screens, the still the
   * video shows until it plays, and a sharper still at the source's full size for the band into
   * this world.
   */
  video?: { src: string; portrait: string; poster: string; still: string; credit: string };
};

export const worlds: Record<Project, WorldCopy> = {
  crusher: {
    name: 'Crusher ERP',
    intro:
      'Billing and ERP for a stone-crusher site. Weighbridge readings, GST invoices, payments and a ledger in one system.',
    label: 'In production · runs 24/7',
    product: 'The Live Board: every truck on the site, weighed and priced as it happens.',
    statement:
      'A stone-crusher site ran on Excel sheets, paper slips and phone calls. Now one system weighs every truck, bills it and keeps the ledger, around the clock.',
    shots: {
      hero: 'A conveyor carrying crushed stone across a quarry, a lake beyond',
    },
    numbers: [
      { value: '24/7', label: 'The site runs on it' },
      { value: '955', label: 'Tests' },
      { value: '86K', label: 'Lines of strict TypeScript' },
      { value: '48', label: 'Architecture decision records' },
    ],
    video: {
      src: '/media/crusher/belt-1440.mp4',
      portrait: '/media/crusher/belt-portrait.mp4',
      poster: '/media/crusher/belt-1440.webp',
      still: '/media/crusher/belt-2560.webp',
      credit: 'Footage: a conveyor at a quarry, by K on Pexels',
    },
  },
  clinic: {
    name: 'ClinicXpert',
    intro:
      'Clinic management, live. From the front desk to the doctor’s room, one system instead of five.',
    label: 'In production · 7 clinics',
    product: 'Today: the day’s visits, completed and billed on WhatsApp as the queue moves on.',
    statement:
      'Small clinics ran the day on paper registers, appointment books and WhatsApp. Now seven clinics run it on one app, from the front desk to the doctor’s room.',
    shots: {
      hero: 'A bright clinic in white and pale teal: people walk through, then stop at the reception',
    },
    numbers: [
      { value: '7', label: 'Clinics live' },
      { value: '1', label: 'App in place of five tools' },
      { value: '298', label: 'Verified findings in the pre-launch audit' },
      { value: '9/9', label: 'High-rated findings fixed before go-live' },
    ],
    video: {
      src: '/media/clinic/clinic-1080.mp4',
      portrait: '/media/clinic/clinic-portrait.mp4',
      poster: '/media/clinic/clinic-1080.webp',
      still: '/media/clinic/clinic-1080.webp',
      credit: 'Footage: a clinic, by Pavel Danilyuk on Pexels',
    },
  },
};

/** The words around a world page's parts. */
export const worldUi = {
  statement: 'In one sentence',
  story: 'How it was built',
  product: 'The product',
  numbers: 'In numbers',
  next: 'Next project →',
  back: '← Back to all work',
  toStory: 'The story ↓',
  hood: 'Under the hood',
  hoodFor: 'for developers',
  skipStory: 'Skip the story ↓',
  standIn: 'Stand-in',
};

export const proof = [
  { value: '2', label: 'systems in production' },
  { value: '7', label: 'clinics live on ClinicXpert' },
  { value: '24/7', label: 'a crusher site runs on it' },
  { value: '9', label: 'weeks to build and launch the ERP' },
];

export type Visual =
  | 'crusher-before'
  | 'crusher-flow'
  | 'crusher-screen'
  | 'crusher-after'
  | 'clinic-before'
  | 'clinic-flow'
  | 'clinic-screen'
  | 'clinic-after';

export type Step = {
  title: string;
  body: string;
  flow?: string[];
  visual: Visual;
  caption: string;
};

export type CaseStudy = {
  id: string;
  /** The page's address: /work/<slug>. */
  slug: string;
  project: Project;
  eyebrow: string;
  title: string;
  outcome: string;
  live?: { href: string; label: string };
  steps: Step[];
  underTheHood: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'crusher',
    slug: 'crusher-erp',
    project: 'crusher',
    eyebrow: 'Case study 01',
    title: 'Billing and ERP for a stone-crusher site',
    outcome: 'From Excel sheets and paper slips to one system that runs the site 24/7.',
    steps: [
      {
        title: 'The problem',
        body: 'The site ran on Excel and paper. Weighbridge slips, bills, customer records and the day’s figures sat in separate sheets and books, updated by hand. The owner had to ask to know how the day went.',
        visual: 'crusher-before',
        caption: 'Before · a recreation, not the real sheet',
      },
      {
        title: 'What I observed',
        body: 'I spent time at the weighbridge and in the office, and mapped how a truck becomes a bill. Every truck is weighed in and out, billed with a GST invoice or a cash bill, and paid in cash, by bank, or both.',
        flow: ['Weigh in', 'Load', 'Weigh out', 'Invoice', 'Payment'],
        visual: 'crusher-flow',
        caption: 'The workflow, as mapped on site',
      },
      {
        title: 'What I built',
        body: 'One system for the whole flow. The weighbridge reading goes straight into the browser, invoice numbers run without gaps as GST rules require, split payments are recorded, and every rupee lands in a double-entry ledger.',
        visual: 'crusher-screen',
        caption: 'A trip, weighed and billed · dummy data',
      },
      {
        title: 'Result',
        body: 'Live in production since September 2026, running 24/7 at the site. Built solo, from the first line of code to production in under nine weeks. Billing, records and reports now live in one place.',
        visual: 'crusher-after',
        caption: 'After · the day at a glance, dummy data',
      },
    ],
    underTheHood: [
      'TypeScript, Next.js, Node.js and PostgreSQL on AWS, with all infrastructure in Terraform.',
      'Each site’s data is isolated twice: every query is scoped in the app, and PostgreSQL Row-Level Security backs it up.',
      'Money is stored as integer paise, and every movement is a balanced double-entry transaction.',
      'Row locks and idempotency keys stop a truck from being billed twice.',
      '48 architecture decision records, and 955 tests across 86K lines of strict TypeScript. A self-audit before launch found 82 issues; all 3 critical ones were fixed.',
    ],
  },
  {
    id: 'clinicxpert',
    slug: 'clinicxpert',
    project: 'clinic',
    eyebrow: 'Case study 02',
    title: 'ClinicXpert: clinic management, live',
    outcome: 'One app for the clinic’s whole day, used by 7 clinics.',
    live: { href: 'https://clinicxpert.in', label: 'See it live' },
    steps: [
      {
        title: 'The problem',
        body: 'Small clinics run the day on paper registers, appointment books and WhatsApp. The register, the calendar, the prescriptions and the bills live in different places.',
        visual: 'clinic-before',
        caption: 'Before · a recreation of a paper register',
      },
      {
        title: 'What I observed',
        body: 'I followed the front desk through a day, from the first patient to closing the till, and mapped each hand-off.',
        flow: ['Register', 'Book', 'Consult', 'Prescribe', 'Bill'],
        visual: 'clinic-flow',
        caption: 'The workflow, as mapped at the front desk',
      },
      {
        title: 'What I built',
        body: 'A realtime appointment calendar, prescriptions written by pen or dictated by voice, GST billing with prepaid packages, WhatsApp reminders and QR walk-in registration. For clinics with one branch or several.',
        visual: 'clinic-screen',
        caption: 'The day’s calendar · dummy patients',
      },
      {
        title: 'Result',
        body: 'Seven clinics run on it today, all moved over from the first version. Before any clinic signed in, I audited the whole codebase and fixed every finding rated high.',
        visual: 'clinic-after',
        caption: 'After · the waiting room runs on a queue, dummy data',
      },
    ],
    underTheHood: [
      'TypeScript, Next.js, Node.js, PostgreSQL and Prisma on AWS.',
      'Multi-tenant: each clinic’s data is walled off from every other’s.',
      'Google sign-in, TOTP two-factor, recovery codes, and re-authentication before sensitive actions.',
      'WhatsApp and email notifications go out from a background worker after each change is saved, and every outcome is recorded.',
      'Razorpay webhooks are safe to replay, and calendar changes appear live on every screen.',
    ],
  },
];

export const process = {
  eyebrow: 'How I work',
  heading: 'Four steps, from your floor to working software',
  steps: [
    {
      name: 'Observe',
      what: 'I spend time where the work happens and watch how it’s done today.',
      give: 'a few hours of access',
      get: 'a written map of how things flow',
      duration: '~1 week',
    },
    {
      name: 'Map',
      what: 'I turn what I saw into a plan: screens, records, and who does what.',
      give: 'feedback on the plan',
      get: 'a scope and a timeline',
      duration: '~1 week',
    },
    {
      name: 'Build',
      what: 'I build in small steps you can try every week.',
      give: 'time to test',
      get: 'working software, early',
      duration: '~4–8 weeks',
    },
    {
      name: 'Hand over',
      what: 'Training, documents and support while your team settles in.',
      give: 'your team’s time',
      get: 'a system your team owns',
      duration: '~1–2 weeks',
    },
  ],
};
