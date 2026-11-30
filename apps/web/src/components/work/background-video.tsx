'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/lib/client-state';

/**
 * A muted background loop behind a world's story (ADR 0019). It plays only while it is on
 * screen, and never with reduced motion: then only the poster shows and the file isn't fetched
 * (the server renders preload="none"; it changes once the browser says motion is fine).
 * Portrait screens get a portrait cut of the same loop.
 */
export function BackgroundVideo({
  src,
  portrait,
  poster,
}: {
  src: string;
  portrait: string;
  poster: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    // React sets `muted` as a property, not in the HTML; autoplay needs it before play().
    video.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, [reduce]);

  return (
    <video
      ref={ref}
      className="wv-video"
      muted
      loop
      playsInline
      preload={reduce ? 'none' : 'auto'}
      poster={poster}
      aria-hidden="true"
    >
      <source media="(orientation: portrait)" src={portrait} type="video/mp4" />
      <source src={src} type="video/mp4" />
    </video>
  );
}
