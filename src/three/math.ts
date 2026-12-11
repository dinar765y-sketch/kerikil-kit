export type V3 = [number, number, number];

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
export const easeOutBack = (t: number) => {
  const x = clamp(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// Pseudo-random deterministik (WAJIB: Math.random membuat frame berkedip saat render).
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Cam {
  p: V3;
  l: V3;
  fov: number;
  roll: number;
}

export interface CamKey {
  t: number; // 0..1 sepanjang shot
  p: V3;
  l: V3;
  fov?: number;
  roll?: number;
}

// Jalur kamera: interpolasi halus antar keyframe. u = progres shot 0..1.
export function camPath(keys: CamKey[], u: number): Cam {
  const k = keys;
  const x = clamp(u);
  if (k.length === 1 || x <= k[0].t) return { p: k[0].p, l: k[0].l, fov: k[0].fov ?? 50, roll: k[0].roll ?? 0 };
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[i];
    const b = k[i + 1];
    if (x <= b.t) {
      const e = smooth((x - a.t) / Math.max(1e-6, b.t - a.t));
      return {
        p: lerp3(a.p, b.p, e),
        l: lerp3(a.l, b.l, e),
        fov: lerp(a.fov ?? 50, b.fov ?? a.fov ?? 50, e),
        roll: lerp(a.roll ?? 0, b.roll ?? 0, e),
      };
    }
  }
  const z = k[k.length - 1];
  return { p: z.p, l: z.l, fov: z.fov ?? 50, roll: z.roll ?? 0 };
}

// Getar kamera deterministik.
export function shake(frame: number, amp: number, speed = 1): V3 {
  const f = frame * speed;
  return [
    amp * (Math.sin(f * 2.1) + 0.6 * Math.sin(f * 4.7 + 1.3)),
    amp * (Math.sin(f * 2.9 + 0.7) + 0.6 * Math.sin(f * 5.3)),
    amp * 0.4 * Math.sin(f * 3.3 + 2.1),
  ];
}

export const addV = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
