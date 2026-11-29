'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/lib/client-state';
import { fieldFallback, palettes, rgb, worldOf, type World } from '@/lib/field';

// A[i] is the palette blended from, B[i] the one blended to, K how far along (ADR 0019).
const FRAGMENT = `precision mediump float;
uniform vec2 R; uniform float T, K; uniform vec3 A[4], B[4];
float blob(vec2 p, vec2 c, float r) { vec2 d = p - c; return exp(-dot(d, d) / (r * r)); }
void main() {
  vec2 uv = gl_FragCoord.xy / R; float a = R.x / R.y; vec2 p = vec2(uv.x * a, uv.y);
  p += 0.07 * vec2(sin(p.y * 3.1 + T * 0.21), cos(p.x * 2.7 - T * 0.17));
  vec3 c = mix(A[0], B[0], K);
  c = mix(c, mix(A[2], B[2], K), 0.85 * blob(p, vec2(a * (0.22 + 0.16 * sin(T * 0.071)), 0.74 + 0.14 * cos(T * 0.093)), 0.55));
  c = mix(c, mix(A[1], B[1], K), 0.9 * blob(p, vec2(a * (0.74 + 0.14 * cos(T * 0.061)), 0.3 + 0.16 * sin(T * 0.083)), 0.44));
  c = mix(c, mix(A[3], B[3], K), 0.7 * blob(p, vec2(a * (0.52 + 0.24 * sin(T * 0.052 + 1.0)), 0.52 + 0.2 * sin(T * 0.041)), 0.36));
  gl_FragColor = vec4(c, 1.0);
}`;
const VERTEX = 'attribute vec2 v; void main() { gl_Position = vec4(v, 0.0, 1.0); }';
const BLEND_MS = 1000;
// The field is soft, so a fraction of the screen's pixels is enough.
const SCALE = 0.4;
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);

const load = (out: Float32Array, world: World) =>
  palettes[world].forEach((hex, i) => out.set(rgb(hex), i * 3));

// The one mounted field's blend, so a transition can start it before the route changes.
let blendTo: ((w: World) => void) | null = null;

/** Starts the field's blend to a world now, ahead of the page change (the lift, ADR 0019). */
export function blendField(world: World) {
  blendTo?.(world);
}

/**
 * The soft colour field behind every page. It lives in the root layout, so it keeps drifting
 * while the visitor moves between pages, and blends to the new world's colours when they do.
 */
export function Field() {
  const world = worldOf(usePathname());
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef(world);

  useEffect(() => {
    const canvas = canvasRef.current;
    // Transparent until the first frame, so the CSS gradient under it shows, never black.
    const gl = canvas?.getContext('webgl', { antialias: false, depth: false });
    // Without WebGL the CSS gradient stays.
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(program, s);
      return s;
    };
    const shaders = [shader(gl.VERTEX_SHADER, VERTEX), shader(gl.FRAGMENT_SHADER, FRAGMENT)];
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(program, 'R');
    const uT = gl.getUniformLocation(program, 'T');
    const uK = gl.getUniformLocation(program, 'K');
    const uA = gl.getUniformLocation(program, 'A');
    const uB = gl.getUniformLocation(program, 'B');

    const from = new Float32Array(12);
    const to = new Float32Array(12);
    load(to, worldRef.current);
    gl.uniform3fv(uB, to);
    let t0 = -BLEND_MS;
    let k = 1;
    let raf = 0;

    const draw = (now: number) => {
      k = reduce ? 1 : ease(Math.min(1, (now - t0) / BLEND_MS));
      gl.uniform1f(uK, k);
      gl.uniform1f(uT, reduce ? 40 : now / 1000 + 40);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * SCALE));
      const h = Math.max(1, Math.round(canvas.clientHeight * SCALE));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uR, w, h);
      if (reduce) draw(performance.now());
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    blendTo = (next) => {
      // Start from wherever the last blend had got to.
      for (let i = 0; i < 12; i++) from[i] = from[i]! + (to[i]! - from[i]!) * k;
      load(to, next);
      gl.uniform3fv(uA, from);
      gl.uniform3fv(uB, to);
      t0 = performance.now();
      if (reduce) draw(t0);
    };
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      blendTo = null;
      gl.deleteBuffer(buffer);
      shaders.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(program);
    };
  }, [reduce]);

  useEffect(() => {
    if (worldRef.current === world) return;
    worldRef.current = world;
    blendTo?.(world);
  }, [world]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 -z-10 h-lvh w-full"
        style={{ background: fieldFallback(world) }}
      />
      <div aria-hidden="true" className="field-dots" data-world={world} />
    </>
  );
}
