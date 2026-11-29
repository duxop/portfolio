// The copy and links that the browser needs: the dock and the résumé link. They live apart from
// the big content files, so a client component can import them without shipping the rest.

import type { SocialIcon } from './social-icons';

export const resumeHref = '/shivam-sangwan-resume.pdf';

/** The résumé dialog's toolbar. The résumé itself is in content/resume.ts. */
export const resumeViewer = {
  title: 'Résumé',
  download: 'Download PDF',
  close: 'Close',
};

/** The profiles in the dock; X and Instagram are the build-in-public accounts. */
export const socials: { name: string; href: string; icon: SocialIcon }[] = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shivam-sangwan-414510173',
    icon: 'linkedin',
  },
  { name: 'X', href: 'https://x.com/duxtsx', icon: 'x' },
  { name: 'Instagram', href: 'https://www.instagram.com/dux.tsx/', icon: 'instagram' },
  { name: 'GitHub', href: 'https://github.com/duxop', icon: 'github' },
];

/** The dock's labels, and the work pop-up it opens. */
export const dock = {
  label: 'Work and profiles',
  work: 'Work',
  title: 'Selected work',
  hint: 'Step into either one',
  close: 'Close',
  newTab: '(opens in a new tab)',
};
