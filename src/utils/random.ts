/** Small deterministic PRNG so server and client render identical "random" skies. */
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

export interface StarPoint {
  x: number;
  y: number;
  r: number;
  d: number; // animation delay seconds
}

export function makeStars(count: number, seed: number, w = 100, h = 100, maxR = 1.4): StarPoint[] {
  const rnd = mulberry32(seed);
  return Array.from({ length: count }, () => ({
    x: +(rnd() * w).toFixed(2),
    y: +(rnd() * h).toFixed(2),
    r: +(0.3 + rnd() * maxR).toFixed(2),
    d: +(rnd() * 4).toFixed(2),
  }));
}
