'use client';

import { useEffect, useRef } from 'react';

/**
 * A proof number and its label. The final value is in the HTML; a whole number counts up to it
 * once as it enters the screen, unless the visitor asked for reduced motion (UI_DESIGN §4.2).
 */
export function Stat({ value, label }: { value: string; label: string }) {
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = num.current;
    const end = Number(value);
    if (!el || !Number.isInteger(end) || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / 1200);
        el.textContent = String(Math.round(end * (1 - (1 - t) ** 3)));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <li className="border-divider px-4 py-6 not-first:border-l md:px-6 [&:nth-child(3)]:border-l-0 md:[&:nth-child(3)]:border-l">
      <p className="text-[2.75rem] leading-none font-light tracking-[-0.04em] tabular-nums md:text-[4rem]">
        <span ref={num}>{value}</span>
      </p>
      <p className="mt-3 text-sm text-muted md:text-[0.9375rem]">{label}</p>
    </li>
  );
}
