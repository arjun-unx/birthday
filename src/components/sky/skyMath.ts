import * as Astronomy from "astronomy-engine";

export interface SkyData {
  source: string;
  stars: [number, number, number, number, string, string][]; // raDeg, decDeg, mag, bv, name, constellation
  lines: Record<string, [number, number][][]>;
  constellations: [string, string, number, number, number][]; // id, name, ra, dec, rank
}

export interface Horiz {
  alt: number;
  az: number;
}

/** J2000 RA/Dec (degrees) → altitude/azimuth for an observer at a time. Includes precession and refraction. */
export function makeProjector(date: Date, lat: number, lon: number) {
  const t = Astronomy.MakeTime(date);
  const obs = new Astronomy.Observer(lat, lon, 0);
  const rot = Astronomy.Rotation_EQJ_HOR(t, obs);
  return (raDeg: number, decDeg: number): Horiz => {
    const v = Astronomy.VectorFromSphere(new Astronomy.Spherical(decDeg, raDeg, 1), t);
    const h = Astronomy.HorizonFromVector(Astronomy.RotateVector(rot, v), "normal");
    return { alt: h.lat, az: h.lon };
  };
}

/** Galactic equator (b = 0) as J2000 RA/Dec points, for a faint Milky Way band. */
export function galacticEquator(): [number, number][] {
  const deg = Math.PI / 180;
  const raGP = 192.85948 * deg;
  const decGP = 27.12825 * deg;
  const lNCP = 122.93192 * deg;
  const pts: [number, number][] = [];
  for (let l = 0; l <= 360; l += 3) {
    const L = l * deg;
    const sinDec = Math.cos(decGP) * Math.cos(lNCP - L);
    const dec = Math.asin(sinDec);
    const y = Math.sin(lNCP - L);
    const x = -Math.sin(decGP) * Math.cos(lNCP - L);
    let ra = (Math.atan2(y, x) + raGP) / deg;
    ra = ((ra % 360) + 360) % 360;
    pts.push([ra, dec / deg]);
  }
  return pts;
}

export function bvToColor(bv: number) {
  if (bv < 0) return "#bcd3ff";
  if (bv < 0.3) return "#e4ecff";
  if (bv < 0.6) return "#fff8e7";
  if (bv < 1.0) return "#ffe8c2";
  if (bv < 1.4) return "#ffd2a1";
  return "#ffb98a";
}

export function formatRA(raDeg: number) {
  const h = raDeg / 15;
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  return `${hh}h ${String(mm).padStart(2, "0")}m`;
}

export function formatDec(dec: number) {
  const s = dec < 0 ? "−" : "+";
  const a = Math.abs(dec);
  const d = Math.floor(a);
  const m = Math.floor((a - d) * 60);
  return `${s}${d}° ${String(m).padStart(2, "0")}′`;
}
