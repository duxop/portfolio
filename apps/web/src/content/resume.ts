// The on-screen résumé, word for word from ../build-in-public/jobs/resume.tex (the PDF's source).
// Change both together. **Bold** marks the figures the PDF sets in bold. The email is the site's
// public address, not the PDF's personal one.

export const resume = {
  name: 'Shivam Sangwan',
  role: 'Full-stack software engineer',
  contact: [
    { label: '+91 74140 07642', href: 'tel:+917414007642' },
    { label: 'hello@buildwithshivam.in', href: 'mailto:hello@buildwithshivam.in' },
    { label: 'buildwithshivam.in', href: 'https://buildwithshivam.in' },
    {
      label: 'linkedin.com/in/shivam-sangwan-414510173',
      href: 'https://www.linkedin.com/in/shivam-sangwan-414510173',
    },
    { label: 'github.com/duxop', href: 'https://github.com/duxop' },
  ],
  /** Figures from the projects below, shown as a band at the top. */
  glance: [
    { value: '2', label: 'systems in production' },
    { value: '7', label: 'live clinics on ClinicXpert' },
    { value: '24/7', label: 'a crusher site runs on Crusher ERP' },
    { value: '955', label: 'tests in Crusher ERP' },
  ],
  experience: [
    {
      org: 'Deloitte India',
      role: 'Full Stack Developer',
      stack: 'Next.js, React, Node.js, PostgreSQL, Databricks',
      when: 'Nov 2023 – Present',
      where: 'Gurugram, Haryana',
      points: [
        'Built full-stack features for an analytics platform **used by 200+ users**, with KPI dashboards over **millions of records**.',
        'Designed APIs for **multidimensional analytical queries with dynamic filtering** across products, markets and time, plus reusable KPI modules (YoY growth, market share, competitor analysis) with responsive dashboards.',
        'Built a middleware **RBAC framework** with server-side authorization, API validation and permission-driven routing.',
        'Cut **GitHub Actions CI/CD** deployment time **from 15 to 6 minutes** with dependency caching and parallel jobs.',
        'Leading the **Azure-to-GCP migration**: scripted provisioning and data moves, automated validation and cutover.',
      ],
    },
    {
      org: 'LTI (L&T Infotech)',
      role: 'Software Engineer Intern',
      stack: '',
      when: 'Jul 2022 – Dec 2022',
      where: 'Pune, Maharashtra',
      points: [
        'Built backend **REST APIs** (validation layers, workflow configuration) for an enterprise workflow platform.',
        'Resolved critical defects and remediated security vulnerabilities across **20+ services**.',
      ],
    },
  ],
  projects: [
    {
      name: 'Crusher ERP',
      what: 'Production ERP for stone-crusher sites',
      stack: 'TypeScript, Next.js, Node.js, PostgreSQL, AWS',
      when: 'Jul 2026 – Present',
      href: '/work/crusher-erp',
      project: 'crusher',
      points: [
        'Designed and shipped, **solo in 10 weeks**, a **production multi-tenant ERP** (weighbridge, GST billing, double-entry ledger) that runs **24/7** at a live crusher site.',
        'Isolated tenants at two levels, a Prisma extension that scopes every query and PostgreSQL **Row-Level Security** keyed on transaction-local session variables, with a CI check that fails on any table missing a policy.',
        'Wrote the **money engine** as pure, unit-tested functions on integer paise over a balanced **double-entry ledger**, and closed double-checkout races with **row locks** and request-hash-bound **idempotency keys** under concurrency tests.',
        'Own the production infra in **Terraform** (VPC, ALB, EC2, RDS, KMS, SSM, CloudWatch). **GitHub Actions** builds per merge via **OIDC**, deploys over SSM without SSH and promotes the same digest to prod behind a smoke test.',
        'Recorded every design choice in **48 Architecture Decision Records**, enforced the invariants in CI and ran a full self-audit before launch: **82 findings**, 3 criticals fixed, across 86K lines of strict TypeScript and 955 tests.',
      ],
    },
    {
      name: 'ClinicXpert',
      what: 'Multi-tenant clinic SaaS, live in production',
      stack: 'TypeScript, Next.js, Node.js, PostgreSQL, Prisma, AWS',
      when: '',
      href: '/work/clinicxpert',
      project: 'clinic',
      live: { label: 'clinicxpert.in ↗', href: 'https://clinicxpert.in' },
      points: [
        'Runs **7 live clinics** migrated from the first version, with a **realtime appointment calendar**, prescriptions written by pen or dictated by voice, GST billing with prepaid packages, **WhatsApp** reminders and QR walk-in registration.',
        'Built the sign-in system with Google sign-in, **TOTP MFA** and recovery codes, **step-up re-authentication** for privileged actions, refresh-token rotation that revokes on replay, and lockouts serialised under advisory locks.',
        'Kept provider calls out of database transactions. A **pg-boss** worker sends WhatsApp and SES notifications after commit and records each outcome, **Razorpay webhooks** replay safely, and **Socket.IO** pushes calendar changes live.',
        'Audited the whole codebase before go-live, 15 areas plus 3 cross-cutting sweeps, merging **519 raw findings into 298** verified ones and fixing all 9 rated high before any clinic signed in.',
      ],
    },
  ],
  education: {
    school: 'BITS Pilani',
    degree: 'B.E. Mechanical Engineering and M.Sc. Physics (dual degree)',
    when: 'May 2023',
    where: 'Pilani, Rajasthan',
  },
  skills: [
    { group: 'Languages', items: ['TypeScript', 'JavaScript (ES6+)', 'SQL', 'C++', 'Python'] },
    {
      group: 'Backend & Data',
      items: [
        'Node.js',
        'Express',
        'Socket.IO',
        'REST',
        'Prisma',
        'Zod',
        'PostgreSQL (RLS)',
        'Databricks',
        'JWT',
        'RBAC',
      ],
    },
    {
      group: 'Frontend',
      items: ['React', 'Next.js (App Router)', 'TanStack Query', 'Tailwind', 'shadcn/ui'],
    },
    {
      group: 'Cloud & DevOps',
      items: [
        'AWS (EC2, RDS, ALB, SSM, CloudWatch, S3, SES)',
        'Terraform',
        'Docker',
        'GitHub Actions',
        'Nginx',
        'Cloudflare',
      ],
    },
    {
      group: 'Testing & Practices',
      items: [
        'Vitest',
        'Supertest',
        'Playwright',
        'Architecture Decision Records',
        'CI-enforced invariants',
      ],
    },
  ],
  achievements: [
    '**500+ DSA problems**; LeetCode Global Rank **1609/22070** (Biweekly 95); **30+ Codeforces contests**, max rating **1220**.',
  ],
  labels: {
    glance: 'At a glance',
    experience: 'Experience',
    projects: 'Projects',
    education: 'Education',
    skills: 'Technical skills',
    achievements: 'Achievements',
    caseStudy: 'Case study →',
  },
};
