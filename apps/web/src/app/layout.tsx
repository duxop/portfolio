import './globals.css';

import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Albert_Sans, JetBrains_Mono } from 'next/font/google';
import { Field } from '@/components/field';
import { MoveOut } from '@/components/lift';
import { site } from '@/content/site';

// One family for the whole site (ADR 0020), as Federico Pian uses Safiro for his: light and in
// lower case for the big words, regular for reading, its italic for emphasis.
const albertSans = Albert_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-albert',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#0a0c11',
};

// Marks the page as scripted before the first paint, so the film layout (film.css) and the static
// layout never swap after load. It's a string, so TypeScript and ESLint can't check it.
const jsScript = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      // Next turns smooth scrolling off while it moves to a new page, so a film doesn't rewind.
      data-scroll-behavior="smooth"
      className={`${albertSans.variable} ${jetBrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsScript }} />
      </head>
      <body className="bg-background font-sans text-foreground">
        <Field />
        <MoveOut />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
