import { ImageResponse } from 'next/og';
import { homeFilm } from '@/content/home';
import { site } from '@/content/site';

const heading = `${homeFilm.opening.heading.lead} ${homeFilm.opening.heading.emphasis}`;
export const alt = `${site.name}: ${heading}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The link-preview card for WhatsApp, LinkedIn and Gmail (PRD FR-13), built at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#0a0c11',
        color: '#eef0f6',
      }}
    >
      <div style={{ display: 'flex', fontSize: 26, letterSpacing: 4, color: '#ffd166' }}>
        FULL-STACK SOFTWARE ENGINEER
      </div>
      <div
        style={{ display: 'flex', fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}
      >
        {heading}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', fontSize: 34 }}>{site.name}</div>
        <div style={{ display: 'flex', gap: 12 }}>
          {[62, 88, 74, 120, 96].map((h, i) => (
            <div
              key={i}
              style={{ width: 28, height: h, background: i === 3 ? '#ffd166' : '#2b3349' }}
            />
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}
