import type { Visual } from '@/content/site';

// The case studies' pictures, drawn as SVG so they stay sharp, weigh a few kB and follow the
// theme. "Before" pictures are labelled recreations; every product screen uses dummy data only
// (NFR-6). The text inside is decoration: each picture's meaning is in its aria-label.

const W = 480;
const H = 360;

const labels: Record<Visual, string> = {
  'crusher-before':
    'Recreation of a billing spreadsheet with gaps and question marks, and a handwritten weighbridge slip on top.',
  'crusher-flow':
    'The crusher workflow: weigh in, load, weigh out, invoice, payment, with exceptions such as split payments.',
  'crusher-screen':
    'A trip screen with dummy data: a live weighbridge reading, gross, tare and net weight, a GST invoice number and a split payment.',
  'crusher-after':
    'A dashboard with dummy data: trucks, sales and dues today, a seven-day bar chart and recent ledger entries.',
  'clinic-before':
    'Recreation of a paper appointment register with crossed-out rows and sticky notes.',
  'clinic-flow':
    'The clinic workflow: register, book, consult, prescribe, bill, with exceptions such as walk-ins and follow-ups.',
  'clinic-screen':
    'A day calendar with dummy patients across two doctors, each appointment marked booked, arrived or in consultation.',
  'clinic-after':
    'A waiting-room queue screen with dummy data: now serving token 04, the next tokens, and reminders sent.',
};

/** One case-study picture, picked by its key in the content file. */
export function CaseVisual({ visual, className = '' }: { visual: Visual; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={labels[visual]}
      className={`h-auto w-full font-mono ${className}`}
    >
      <rect
        x="0.5"
        y="0.5"
        width={W - 1}
        height={H - 1}
        rx="4"
        className="fill-surface stroke-divider"
      />
      {drawings[visual]}
    </svg>
  );
}

function Tag({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={text.length * 6.6 + 14}
        height="18"
        rx="2"
        className="fill-none stroke-field"
      />
      <text x={x + 7} y={y + 12.5} fontSize="10" letterSpacing="0.8" className="fill-muted">
        {text}
      </text>
    </g>
  );
}

function Flow({ steps, ink }: { steps: { name: string; who: string }[][]; ink: string }) {
  const nodes = steps[0]!;
  const exceptions = steps[1]!;
  const w = 80;
  const gap = 15;
  const x0 = (W - (nodes.length * w + (nodes.length - 1) * gap)) / 2;
  return (
    <g>
      <text x="24" y="40" fontSize="11" letterSpacing="1" className="fill-muted">
        THE WORKFLOW, MAPPED
      </text>
      {nodes.map((n, i) => {
        const x = x0 + i * (w + gap);
        return (
          <g key={n.name}>
            <rect
              x={x}
              y="120"
              width={w}
              height="92"
              rx="3"
              className="fill-background stroke-divider"
            />
            <text x={x + 10} y="142" fontSize="11" className={ink}>
              {String(i + 1).padStart(2, '0')}
            </text>
            <text
              x={x + 10}
              y="172"
              fontSize="13.5"
              className="fill-foreground font-sans"
              fontWeight="600"
            >
              {n.name}
            </text>
            <text x={x + 10} y="194" fontSize="9.5" className="fill-muted">
              {n.who}
            </text>
            {i < nodes.length - 1 && (
              <path
                d={`M${x + w + 3} 166 h${gap - 6} m-4 -4 l4 4 l-4 4`}
                className="fill-none stroke-muted"
                strokeWidth="1.5"
              />
            )}
          </g>
        );
      })}
      {exceptions.map((e, i) => {
        const x = 24 + i * 110;
        const target = x0 + Number(e.who) * (w + gap) + w / 2;
        return (
          <g key={e.name}>
            <path
              d={`M${x + 50} 262 C ${x + 50} 240, ${target} 240, ${target} 214`}
              className="fill-none stroke-divider"
              strokeDasharray="3 3"
            />
            <rect
              x={x}
              y="262"
              width="100"
              height="26"
              rx="13"
              className="fill-none stroke-field"
            />
            <text x={x + 50} y="279" fontSize="10" textAnchor="middle" className="fill-foreground">
              {e.name}
            </text>
          </g>
        );
      })}
      <text x="24" y="320" fontSize="10" className="fill-muted">
        + the exceptions, each one handled in the software
      </text>
    </g>
  );
}

const crusherRows = [
  ['01/10', 'HR55 1234', '20mm', '26.3', '31,584', 'cash'],
  ['01/10', 'HR38 9921', 'dust', '18.9', '?', 'call'],
  ['02/10', 'HR55 1234', '40mm', '24.1', '27,960', 'bank'],
  ['02/10', 'DL1L 4410', '20mm', '', '22,410', 'half?'],
  ['03/10', 'HR38 9921', 'GSB', '28.7', '30,135', ''],
  ['03/10', 'HR63 0087', '10mm', '21.2', '?', 'pending'],
  ['04/10', 'HR55 1234', '20mm', '25.8', '30,960', 'cash'],
];

const drawings: Record<Visual, React.ReactNode> = {
  'crusher-before': (
    <g>
      <text x="16" y="24" fontSize="11" className="fill-muted">
        billing_oct_FINAL(2).xlsx
      </text>
      <rect x="0.5" y="36" width={W - 1} height="22" className="fill-background" />
      {['', 'Date', 'Vehicle', 'Material', 'Wt (t)', 'Amount ₹', 'Paid'].map((h, c) => (
        <text
          key={h || c}
          x={c === 0 ? 12 : 44 + (c - 1) * 72}
          y="51"
          fontSize="10"
          className="fill-muted"
        >
          {h}
        </text>
      ))}
      {crusherRows.map((row, r) => (
        <g key={r}>
          <line x1="0" y1={58 + r * 26} x2={W} y2={58 + r * 26} className="stroke-divider" />
          <text x="14" y={75 + r * 26} fontSize="10" className="fill-muted">
            {r + 2}
          </text>
          {row.map((cell, c) => (
            <text
              key={c}
              x={44 + c * 72}
              y={75 + r * 26}
              fontSize="11"
              className={/\?|call|pending/.test(cell) ? 'fill-ink-crusher' : 'fill-foreground'}
            >
              {cell}
            </text>
          ))}
        </g>
      ))}
      {[38, 110, 182, 254, 326, 398].map((x) => (
        <line key={x} x1={x} y1="36" x2={x} y2="240" className="stroke-divider" />
      ))}
      <g transform="rotate(7 360 280)">
        <rect x="290" y="214" width="150" height="120" rx="2" className="fill-stone-100" />
        <text x="302" y="236" fontSize="10" className="fill-basalt-900" fontWeight="600">
          CHALLAN No. 2231
        </text>
        {[252, 270, 288, 306].map((y) => (
          <line key={y} x1="302" y1={y} x2="428" y2={y} className="stroke-stone-400" />
        ))}
        <text x="304" y="266" fontSize="11" className="fill-basalt-900" fontStyle="italic">
          HR38 9921 · dust
        </text>
        <text x="304" y="284" fontSize="11" className="fill-basalt-900" fontStyle="italic">
          31.0 t / 12.1 t
        </text>
        <text x="304" y="302" fontSize="11" className="fill-signal-700" fontStyle="italic">
          paid? ask Ramesh
        </text>
      </g>
      <Tag x={24} y={318} text="RECREATION" />
    </g>
  ),

  'crusher-flow': (
    <Flow
      ink="fill-ink-crusher"
      steps={[
        [
          { name: 'Weigh in', who: 'weighbridge' },
          { name: 'Load', who: 'loader' },
          { name: 'Weigh out', who: 'weighbridge' },
          { name: 'Invoice', who: 'office' },
          { name: 'Payment', who: 'cash · bank' },
        ],
        [
          { name: 'Overload', who: '2' },
          { name: 'Credit buyer', who: '3' },
          { name: 'Cancelled bill', who: '3' },
          { name: 'Split payment', who: '4' },
        ],
      ]}
    />
  ),

  'crusher-screen': (
    <g>
      <rect x="0.5" y="0.5" width="56" height={H - 1} rx="4" className="fill-background" />
      {[40, 72, 104, 136].map((y, i) => (
        <rect
          key={y}
          x="18"
          y={y}
          width="20"
          height="20"
          rx="3"
          className={i === 1 ? 'fill-ink-crusher' : 'fill-divider'}
        />
      ))}
      <text x="80" y="40" fontSize="11" letterSpacing="1" className="fill-muted">
        TRIP #1042
      </text>
      <text x="80" y="66" fontSize="18" className="fill-foreground font-sans" fontWeight="600">
        HR55 AB 1234 · 20 mm aggregate
      </text>
      <rect
        x="80"
        y="86"
        width="200"
        height="104"
        rx="3"
        className="fill-background stroke-divider"
      />
      <circle cx="98" cy="106" r="4" className="fill-ink-crusher" />
      <text x="108" y="110" fontSize="10" className="fill-ink-crusher">
        LIVE · WEIGHBRIDGE
      </text>
      <text x="96" y="164" fontSize="40" className="fill-foreground">
        38.42
      </text>
      <text x="232" y="164" fontSize="16" className="fill-muted">
        t
      </text>
      {[
        ['Gross', '38.42 t'],
        ['Tare', '12.10 t'],
        ['Net', '26.32 t'],
      ].map(([k, v], i) => (
        <g key={k}>
          <text x="300" y={106 + i * 30} fontSize="11" className="fill-muted">
            {k}
          </text>
          <text x="450" y={106 + i * 30} fontSize="13" textAnchor="end" className="fill-foreground">
            {v}
          </text>
          <line x1="300" y1={116 + i * 30} x2="450" y2={116 + i * 30} className="stroke-divider" />
        </g>
      ))}
      <text x="80" y="222" fontSize="11" className="fill-muted">
        Invoice GST/26-27/0418 · no gaps, per CGST Rule 46
      </text>
      <text x="80" y="252" fontSize="11" className="fill-muted">
        Payment ₹31,584
      </text>
      <rect x="80" y="262" width="370" height="12" rx="2" className="fill-divider" />
      <rect x="80" y="262" width="118" height="12" rx="2" className="fill-ink-crusher" />
      <text x="80" y="292" fontSize="10" className="fill-foreground">
        cash ₹10,000
      </text>
      <text x="450" y="292" fontSize="10" textAnchor="end" className="fill-foreground">
        bank ₹21,584
      </text>
      <rect x="330" y="310" width="120" height="32" rx="4" className="fill-accent" />
      <text
        x="390"
        y="330"
        fontSize="12"
        textAnchor="middle"
        className="fill-on-accent font-sans"
        fontWeight="600"
      >
        Save &amp; print
      </text>
      <Tag x={80} y={318} text="DUMMY DATA" />
    </g>
  ),

  'crusher-after': (
    <g>
      <text x="24" y="36" fontSize="11" letterSpacing="1" className="fill-muted">
        TODAY · SITE 1
      </text>
      <Tag x={366} y={22} text="DUMMY DATA" />
      {[
        ['Trucks', '86'],
        ['Sales', '₹3.9L'],
        ['Dues', '₹1.2L'],
      ].map(([k, v], i) => (
        <g key={k}>
          <rect
            x={24 + i * 148}
            y="52"
            width="136"
            height="76"
            rx="3"
            className="fill-background stroke-divider"
          />
          <text x={38 + i * 148} y="76" fontSize="11" className="fill-muted">
            {k}
          </text>
          <text
            x={38 + i * 148}
            y="112"
            fontSize="28"
            className={i === 1 ? 'fill-ink-crusher' : 'fill-foreground'}
          >
            {v}
          </text>
        </g>
      ))}
      <rect
        x="24"
        y="144"
        width="232"
        height="192"
        rx="3"
        className="fill-background stroke-divider"
      />
      <text x="38" y="166" fontSize="10" className="fill-muted">
        Sales, last 7 days
      </text>
      {[62, 88, 74, 102, 96, 120, 108].map((h, i) => (
        <rect
          key={i}
          x={42 + i * 30}
          y={316 - h}
          width="18"
          height={h}
          className={i === 5 ? 'fill-ink-crusher' : 'fill-muted'}
          opacity={i === 5 ? 1 : 0.55}
        />
      ))}
      <rect
        x="272"
        y="144"
        width="184"
        height="192"
        rx="3"
        className="fill-background stroke-divider"
      />
      <text x="286" y="166" fontSize="10" className="fill-muted">
        Ledger
      </text>
      {[
        ['Invoice 0418', '+31,584'],
        ['Cash in', '+10,000'],
        ['Invoice 0419', '+22,410'],
        ['Bank in', '+21,584'],
        ['Diesel', '−8,200'],
      ].map(([k, v], i) => (
        <g key={k}>
          <text x="286" y={196 + i * 28} fontSize="10.5" className="fill-foreground">
            {k}
          </text>
          <text x="442" y={196 + i * 28} fontSize="10.5" textAnchor="end" className="fill-muted">
            {v}
          </text>
        </g>
      ))}
    </g>
  ),

  'clinic-before': (
    <g>
      <rect x="40" y="28" width="400" height="304" rx="2" className="fill-stone-100" />
      <line x1="84" y1="28" x2="84" y2="332" className="stroke-signal-700" opacity="0.5" />
      <text x="96" y="54" fontSize="12" className="fill-basalt-900" fontWeight="600">
        OPD REGISTER · 14 / 11
      </text>
      {Array.from({ length: 9 }, (_, i) => (
        <line
          key={i}
          x1="40"
          y1={74 + i * 28}
          x2="440"
          y2={74 + i * 28}
          className="stroke-stone-400"
          opacity="0.6"
        />
      ))}
      {[
        ['12', 'R. Sharma', '10:15', '300'],
        ['13', 'A. Khan', '10:40', '300'],
        ['14', 'P. Verma', '11:05', '?'],
        ['15', 'S. Gupta', '11:30', '500'],
        ['16', 'walk-in', '—', '300'],
        ['17', 'M. Joshi', '12:10', 'pkg'],
      ].map((r, i) => (
        <g key={r[0]} fontStyle="italic" fontSize="12">
          {r.map((cell, c) => (
            <text key={c} x={[54, 96, 280, 360][c]} y={94 + i * 28} className="fill-basalt-900">
              {cell}
            </text>
          ))}
          {i === 1 && (
            <line
              x1="94"
              y1={90 + i * 28}
              x2="200"
              y2={90 + i * 28}
              className="stroke-signal-700"
              strokeWidth="1.5"
            />
          )}
        </g>
      ))}
      <g transform="rotate(-6 380 270)">
        <rect x="318" y="234" width="112" height="70" className="fill-clinic" opacity="0.85" />
        <text x="328" y="258" fontSize="11" className="fill-basalt-950" fontStyle="italic">
          call back Mrs. V
        </text>
        <text x="328" y="276" fontSize="11" className="fill-basalt-950" fontStyle="italic">
          re: report?
        </text>
      </g>
      <Tag x={54} y={300} text="RECREATION" />
    </g>
  ),

  'clinic-flow': (
    <Flow
      ink="fill-ink-clinic"
      steps={[
        [
          { name: 'Register', who: 'front desk' },
          { name: 'Book', who: 'calendar' },
          { name: 'Consult', who: 'doctor' },
          { name: 'Prescribe', who: 'pen or voice' },
          { name: 'Bill', who: 'GST · packages' },
        ],
        [
          { name: 'Walk-in', who: '0' },
          { name: 'Reschedule', who: '1' },
          { name: 'Follow-up', who: '3' },
          { name: 'Prepaid pack', who: '4' },
        ],
      ]}
    />
  ),

  'clinic-screen': (
    <g>
      <text x="24" y="36" fontSize="11" letterSpacing="1" className="fill-muted">
        TUE 14 NOV
      </text>
      <Tag x={366} y={22} text="DUMMY DATA" />
      {['Dr. A', 'Dr. B'].map((d, i) => (
        <text
          key={d}
          x={92 + i * 186}
          y="66"
          fontSize="12"
          className="fill-foreground font-sans"
          fontWeight="600"
        >
          {d}
        </text>
      ))}
      {['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00'].map((t, i) => (
        <g key={t}>
          <text x="24" y={92 + i * 38} fontSize="10" className="fill-muted">
            {t}
          </text>
          <line x1="76" y1={88 + i * 38} x2="456" y2={88 + i * 38} className="stroke-divider" />
        </g>
      ))}
      {(
        [
          [0, 0, 1, 'Patient 01', 'In consult'],
          [0, 1, 1, 'Patient 02', 'Arrived'],
          [0, 3, 2, 'Patient 04', 'Booked'],
          [1, 0, 2, 'Patient 03', 'In consult'],
          [1, 2, 1, 'Patient 05', 'Arrived'],
          [1, 4, 1, 'Patient 06', 'Booked'],
          [0, 5, 1, 'Walk-in', 'Arrived'],
        ] as const
      ).map(([col, row, len, who, state]) => {
        const x = 86 + col * 186;
        const y = 92 + row * 38;
        return (
          <g key={who}>
            <rect
              x={x}
              y={y}
              width="176"
              height={len * 38 - 6}
              rx="3"
              className={
                state === 'In consult' ? 'fill-ink-clinic' : 'fill-background stroke-ink-clinic'
              }
            />
            <text
              x={x + 10}
              y={y + 18}
              fontSize="11"
              className={
                state === 'In consult' ? 'fill-background font-sans' : 'fill-foreground font-sans'
              }
              fontWeight="600"
            >
              {who}
            </text>
            <text
              x={x + 166}
              y={y + 18}
              fontSize="9"
              textAnchor="end"
              className={state === 'In consult' ? 'fill-background' : 'fill-muted'}
            >
              {state}
            </text>
          </g>
        );
      })}
    </g>
  ),

  'clinic-after': (
    <g>
      <rect x="24" y="24" width="276" height="196" rx="4" className="fill-basalt-900" />
      <text x="44" y="56" fontSize="11" letterSpacing="1.2" className="fill-stone-400">
        NOW SERVING
      </text>
      <text x="44" y="132" fontSize="64" className="fill-clinic">
        04
      </text>
      <text x="44" y="164" fontSize="11" className="fill-stone-400">
        Dr. A · room 2
      </text>
      {['05', '06', '07'].map((t, i) => (
        <g key={t}>
          <rect
            x="176"
            y={44 + i * 44}
            width="104"
            height="34"
            rx="3"
            className="fill-basalt-950"
          />
          <text x="190" y={66 + i * 44} fontSize="13" className="fill-stone-100">
            {t}
          </text>
          <text x="268" y={66 + i * 44} fontSize="9" textAnchor="end" className="fill-stone-400">
            {i === 0 ? 'next' : 'waiting'}
          </text>
        </g>
      ))}
      <rect
        x="316"
        y="24"
        width="140"
        height="196"
        rx="4"
        className="fill-background stroke-divider"
      />
      <text x="330" y="50" fontSize="10" className="fill-muted">
        WhatsApp today
      </text>
      {['Reminder · 01', 'Reminder · 02', 'Report · 03', 'Reminder · 05'].map((m, i) => (
        <g key={m}>
          <text x="330" y={80 + i * 30} fontSize="10.5" className="fill-foreground">
            {m}
          </text>
          <path
            d={`M436 ${74 + i * 30} l3 3 l6 -6`}
            className="fill-none stroke-ink-clinic"
            strokeWidth="1.8"
          />
        </g>
      ))}
      <rect
        x="24"
        y="236"
        width="432"
        height="100"
        rx="4"
        className="fill-background stroke-divider"
      />
      <text x="40" y="262" fontSize="10" className="fill-muted">
        Waiting room
      </text>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <circle cx={64 + i * 50} cy="290" r="9" className="fill-muted" />
          <rect
            x={56 + i * 50}
            y="302"
            width="16"
            height="20"
            rx="2"
            className={i < 5 ? 'fill-ink-clinic' : 'fill-divider'}
          />
        </g>
      ))}
      <Tag x={366} y={248} text="DUMMY DATA" />
    </g>
  ),
};
