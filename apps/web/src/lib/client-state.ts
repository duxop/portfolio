'use client';

import { useSyncExternalStore } from 'react';

const REDUCE = '(prefers-reduced-motion: reduce)';

/** True when the visitor asked for reduced motion. On the server, assume they did. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = matchMedia(REDUCE);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => matchMedia(REDUCE).matches,
    () => true,
  );
}
