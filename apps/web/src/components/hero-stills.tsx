import { type Project, stills } from '@/content/site';

// The hero's static images, one per theme (UI_DESIGN §5.3): shown with reduced motion, without
// WebGL, while the scene loads, and if it fails. Composed on the design canvas; transparent, so
// they sit on the page like the 3D scene does.

/** The still for one project's film. */
export function HeroStill({ project }: { project: Project }) {
  return project === 'crusher' ? (
    <svg viewBox="0 0 480 360" className="h-full w-full" role="img" aria-label={stills.crusher}>
      <g className="fill-stone-600">
        <polygon points="40,92 70,70 96,88 88,120 50,124" />
        <polygon points="110,150 132,138 150,156 140,176 116,172" />
        <polygon points="34,214 58,200 76,220 64,240 38,238" />
        <polygon points="98,262 124,252 140,272 122,292 100,286" />
      </g>
      <g className="fill-stone-400">
        <polygon points="70,70 96,88 82,62" />
        <polygon points="132,138 150,156 146,134" />
        <polygon points="124,252 140,272 142,250" />
      </g>
      <g className="fill-none stroke-stone-600" strokeWidth="1.5">
        <rect x="24" y="150" width="62" height="22" transform="rotate(-8 55 161)" />
        <line x1="44" y1="148" x2="46" y2="172" transform="rotate(-8 55 161)" />
        <rect x="132" y="70" width="58" height="22" transform="rotate(10 161 81)" />
      </g>
      <g transform="rotate(12 168 237)">
        <rect x="150" y="214" width="36" height="46" className="fill-stone-100" opacity="0.85" />
        <line x1="156" y1="226" x2="180" y2="226" className="stroke-stone-600" strokeWidth="2" />
        <line x1="156" y1="236" x2="176" y2="236" className="stroke-stone-600" strokeWidth="2" />
      </g>
      <polygon
        points="196,118 292,118 268,186 220,186"
        className="fill-basalt-950 stroke-signal"
        strokeWidth="2"
      />
      <g className="stroke-stone-600" strokeWidth="1.5">
        <rect x="220" y="186" width="48" height="60" className="fill-basalt-950" />
        <line x1="228" y1="200" x2="260" y2="232" />
        <line x1="260" y1="200" x2="228" y2="232" />
        <line x1="232" y1="268" x2="318" y2="268" strokeWidth="2" />
      </g>
      <g className="fill-stone-400">
        <rect x="244" y="254" width="12" height="12" />
        <rect x="264" y="254" width="12" height="12" />
        <rect x="284" y="254" width="12" height="12" />
      </g>
      <rect
        x="318"
        y="72"
        width="146"
        height="216"
        rx="3"
        className="fill-basalt-900 stroke-stone-600"
        strokeWidth="1.5"
      />
      <g className="fill-stone-600">
        <rect x="330" y="86" width="122" height="8" />
        <rect x="330" y="100" width="122" height="8" />
        <rect x="330" y="114" width="90" height="8" />
      </g>
      <rect x="330" y="136" width="56" height="44" className="fill-basalt-950 stroke-stone-600" />
      <rect x="396" y="136" width="56" height="44" className="fill-basalt-950 stroke-stone-600" />
      <g className="fill-stone-400">
        <rect x="334" y="236" width="14" height="40" />
        <rect x="354" y="212" width="14" height="64" />
        <rect x="374" y="224" width="14" height="52" />
        <rect x="414" y="220" width="14" height="56" />
        <rect x="434" y="230" width="14" height="46" />
      </g>
      <rect x="394" y="196" width="14" height="80" className="fill-signal" />
    </svg>
  ) : (
    <svg viewBox="0 0 480 360" className="h-full w-full" role="img" aria-label={stills.clinic}>
      <line x1="0" y1="290" x2="480" y2="290" className="stroke-chalk-200" strokeWidth="2" />
      <g className="fill-white stroke-chalk-200">
        <rect x="40" y="50" width="24" height="32" transform="rotate(-24 52 66)" />
        <rect x="110" y="80" width="24" height="32" transform="rotate(32 122 96)" />
        <rect x="70" y="140" width="24" height="32" transform="rotate(50 82 156)" />
        <rect x="170" y="40" width="24" height="32" transform="rotate(-10 182 56)" />
      </g>
      <line
        x1="44"
        y1="60"
        x2="60"
        y2="60"
        className="stroke-clinic"
        strokeWidth="2"
        transform="rotate(-24 52 66)"
      />
      <g className="fill-stone-600">
        <circle cx="70" cy="200" r="10" />
        <circle cx="130" cy="196" r="10" />
        <circle cx="340" cy="216" r="9" />
        <circle cx="382" cy="216" r="9" />
        <circle cx="424" cy="216" r="9" />
      </g>
      <polygon
        points="58,214 82,214 90,264 50,264"
        className="fill-stone-400"
        transform="rotate(-14 70 240)"
      />
      <rect
        x="84"
        y="222"
        width="16"
        height="20"
        className="fill-white stroke-stone-600"
        transform="rotate(-20 92 232)"
      />
      <polygon
        points="118,210 142,210 148,264 112,264"
        className="fill-clinic"
        transform="rotate(10 130 237)"
      />
      <g className="stroke-stone-600" strokeWidth="4">
        <line x1="60" y1="264" x2="48" y2="288" />
        <line x1="80" y1="264" x2="96" y2="286" />
        <line x1="120" y1="264" x2="110" y2="288" />
        <line x1="140" y1="264" x2="152" y2="288" />
      </g>
      <polygon points="170,230 300,230 308,290 162,290" className="fill-chalk-200" />
      <rect x="170" y="222" width="130" height="10" className="fill-clinic" />
      <rect x="220" y="206" width="30" height="16" className="fill-white stroke-chalk-200" />
      <rect x="300" y="40" width="160" height="96" rx="3" className="fill-basalt-900" />
      <rect x="314" y="58" width="52" height="8" className="fill-stone-400" />
      <rect x="314" y="76" width="52" height="40" className="fill-clinic" />
      <rect x="380" y="56" width="66" height="10" className="fill-clinic" />
      <g className="fill-stone-600">
        <rect x="380" y="72" width="66" height="10" />
        <rect x="380" y="88" width="66" height="10" />
        <rect x="380" y="104" width="46" height="10" />
      </g>
      <rect x="320" y="262" width="140" height="8" className="fill-chalk-200" />
      <g className="fill-stone-400">
        <polygon points="330,228 350,228 352,262 328,262" />
        <polygon points="372,228 392,228 394,262 370,262" />
        <polygon points="414,228 434,228 436,262 412,262" />
      </g>
    </svg>
  );
}
