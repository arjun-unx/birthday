"use client";

import { Compass, Locate, Minus, Plus, RotateCcw, Star as StarIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { bvToColor, formatDec, formatRA, galacticEquator, makeProjector, type SkyData } from "@/components/sky/skyMath";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skyCopy, skyDefaults, skyLocations } from "@/data/sky";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatInZone, getZonedParts, zonedTimeToUtc } from "@/utils/time";

interface Placed {
  i: number;
  x: number;
  y: number;
  r: number;
  alt: number;
  az: number;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A real sky chart: catalogue star positions converted to altitude/azimuth for the chosen
 * place and time (Astronomy Engine), drawn as a stereographic planisphere (zenith at centre,
 * horizon at the rim, north up, east on the left — like holding a chart overhead).
 *
 * Rendered in 2D canvas rather than Three.js: it reads better on a phone and costs far less.
 */
export function StarMap() {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [data, setData] = useState<SkyData | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const [locId, setLocId] = useState(skyDefaults.location);
  const [local, setLocal] = useState(() => {
    const d = skyDefaults.date;
    return `${d.year}-${pad(d.month)}-${pad(d.day)}T${pad(d.hour)}:${pad(d.minute)}`;
  });
  const [zoom, setZoom] = useState(1);
  const [rot, setRot] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [ours, setOurs] = useLocalStorage("bhavishya-our-stars", skyDefaults.ours);
  const [showLines, setShowLines] = useState(true);
  const placed = useRef<Placed[]>([]);
  const [, setDrawn] = useState(0); // re-render after each draw so the info panel uses fresh positions
  const drag = useRef<{ x: number; rot: number; moved: boolean; pts: Map<number, { x: number; y: number }>; dist?: number; zoom?: number }>({ x: 0, rot: 0, moved: false, pts: new Map() });

  const loc = skyLocations.find((l) => l.id === locId)!;

  const when = useMemo(() => {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local);
    if (!m) return new Date();
    return new Date(zonedTimeToUtc(+m[1], +m[2], +m[3], +m[4], +m[5], loc.timeZone));
  }, [local, loc.timeZone]);

  // load the catalogue only when the section comes near the viewport
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        fetch("/sky/sky.json")
          .then((r) => (r.ok ? r.json() : Promise.reject()))
          .then((d: SkyData) => setData(d))
          .catch(() => setLoadErr(true));
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const conName = useMemo(() => {
    const m = new Map<string, string>();
    data?.constellations.forEach((c) => m.set(c[0], c[1]));
    return m;
  }, [data]);

  const ourIdx = useMemo(() => {
    if (!data) return { a: -1, b: -1 };
    return { a: data.stars.findIndex((s) => s[4] === ours.arjun), b: data.stars.findIndex((s) => s[4] === ours.bhavishya) };
  }, [data, ours]);

  const draw = useCallback(() => {
    const cv = canvas.current;
    if (!cv || !data) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = cv.clientWidth;
    if (size < 80) return; // not laid out yet (or hidden) — the ResizeObserver will call again
    if (cv.width !== size * dpr) {
      cv.width = size * dpr;
      cv.height = size * dpr;
    }
    const ctx = cv.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const c = size / 2;
    const R = (size / 2 - 18) * zoom;
    const proj = makeProjector(when, loc.lat, loc.lon);
    const rotRad = (rot * Math.PI) / 180;
    const toXY = (alt: number, az: number) => {
      const r = R * Math.tan(((90 - alt) * Math.PI) / 360);
      const a = (az * Math.PI) / 180 + rotRad;
      return { x: c - r * Math.sin(a), y: c - r * Math.cos(a), r };
    };

    // sky disc
    ctx.save();
    ctx.beginPath();
    ctx.arc(c, c, size / 2 - 18, 0, Math.PI * 2);
    ctx.clip();
    const g = ctx.createRadialGradient(c, c, 0, c, c, size / 2);
    g.addColorStop(0, "#0f1640");
    g.addColorStop(1, "#060920");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);

    // Milky Way (galactic equator band)
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(185,167,232,0.07)";
    ctx.lineWidth = 46 * zoom;
    ctx.beginPath();
    let pen = false;
    for (const [ra, dec] of galacticEquator()) {
      const h = proj(ra, dec);
      if (h.alt < -2) {
        pen = false;
        continue;
      }
      const p = toXY(h.alt, h.az);
      if (pen) ctx.lineTo(p.x, p.y);
      else ctx.moveTo(p.x, p.y);
      pen = true;
    }
    ctx.stroke();

    // altitude rings
    ctx.strokeStyle = "rgba(232,201,143,0.08)";
    ctx.lineWidth = 1;
    for (const alt of [30, 60]) {
      const r = R * Math.tan(((90 - alt) * Math.PI) / 360);
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // constellation figures
    if (showLines) {
      ctx.strokeStyle = "rgba(185,167,232,0.38)";
      ctx.lineWidth = 1;
      for (const segs of Object.values(data.lines)) {
        for (const seg of segs) {
          ctx.beginPath();
          let started = false;
          for (const [ra, dec] of seg) {
            const h = proj(ra, dec);
            if (h.alt < 0) {
              started = false;
              continue;
            }
            const p = toXY(h.alt, h.az);
            if (started) ctx.lineTo(p.x, p.y);
            else ctx.moveTo(p.x, p.y);
            started = true;
          }
          ctx.stroke();
        }
      }
    }

    // stars
    const out: Placed[] = [];
    const magLimit = 4.2 + Math.min(1, (zoom - 1) * 0.8);
    data.stars.forEach((s, i) => {
      if (s[2] > magLimit) return;
      const h = proj(s[0], s[1]);
      if (h.alt < 0) return;
      const p = toXY(h.alt, h.az);
      const rad = Math.max(0.6, (4.6 - s[2]) * 0.75) * Math.sqrt(zoom);
      ctx.fillStyle = bvToColor(s[3]);
      ctx.globalAlpha = Math.min(1, 0.45 + (5 - s[2]) * 0.14);
      ctx.beginPath();
      ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
      ctx.fill();
      out.push({ i, x: p.x, y: p.y, r: rad, alt: h.alt, az: h.az });
    });
    ctx.globalAlpha = 1;
    placed.current = out;
    setDrawn((n) => n + 1);

    // constellation names
    ctx.font = `${11 + (zoom > 1.6 ? 1 : 0)}px var(--font-sans), sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(217,207,245,0.6)";
    for (const [, name, ra, dec, rank] of data.constellations) {
      if (rank > (zoom > 1.6 ? 3 : 1)) continue;
      const h = proj(ra, dec);
      if (h.alt < 8) continue;
      const p = toXY(h.alt, h.az);
      ctx.fillText(name.toUpperCase(), p.x, p.y);
    }

    // bright star names
    ctx.font = "italic 12px var(--font-serif), serif";
    ctx.fillStyle = "rgba(255,244,214,0.75)";
    ctx.textAlign = "left";
    for (const p of out) {
      const s = data.stars[p.i];
      if (s[4] && s[2] < (zoom > 1.6 ? 2.6 : 1.6)) ctx.fillText(s[4], p.x + p.r + 4, p.y - 3);
    }

    // our line (artistic)
    const A = out.find((p) => p.i === ourIdx.a);
    const B = out.find((p) => p.i === ourIdx.b);
    if (A && B) {
      ctx.setLineDash([5, 7]);
      ctx.strokeStyle = "rgba(232,201,143,0.9)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const [p, label, col] of [
        [A, "Arjun", "#b9a7e8"],
        [B, "Bhavishya", "#f6d3dc"],
      ] as const) {
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = "16px var(--font-hand), cursive";
        ctx.fillStyle = col;
        ctx.textAlign = "center";
        ctx.fillText(label, p.x, p.y + p.r + 22);
      }
    }

    // selection
    const S = out.find((p) => p.i === selected);
    if (S) {
      ctx.strokeStyle = "#fff4d6";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(S.x, S.y, S.r + 10, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // horizon rim + cardinal points
    ctx.strokeStyle = "rgba(232,201,143,0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(c, c, size / 2 - 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = "600 12px var(--font-sans), sans-serif";
    ctx.fillStyle = "#e8c98f";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const [lab, az] of [
      ["N", 0],
      ["E", 90],
      ["S", 180],
      ["W", 270],
    ] as const) {
      const a = (az * Math.PI) / 180 + rotRad;
      const rr = size / 2 - 8;
      ctx.fillText(lab, c - rr * Math.sin(a), c - rr * Math.cos(a));
    }
    ctx.textBaseline = "alphabetic";
  }, [data, when, loc, zoom, rot, selected, ourIdx, showLines]);

  useEffect(() => {
    draw();
    const ro = new ResizeObserver(() => draw());
    if (canvas.current) ro.observe(canvas.current);
    return () => ro.disconnect();
  }, [draw]);

  // pointer: drag to rotate, pinch / wheel to zoom, tap to select
  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    drag.current.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    drag.current.x = e.clientX;
    drag.current.rot = rot;
    drag.current.moved = false;
    if (drag.current.pts.size === 2) {
      const [a, b] = [...drag.current.pts.values()];
      drag.current.dist = Math.hypot(a.x - b.x, a.y - b.y);
      drag.current.zoom = zoom;
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.pts.has(e.pointerId)) return;
    d.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (d.pts.size === 2 && d.dist) {
      const [a, b] = [...d.pts.values()];
      setZoom(Math.min(3.5, Math.max(1, (d.zoom ?? 1) * (Math.hypot(a.x - b.x, a.y - b.y) / d.dist))));
      d.moved = true;
      return;
    }
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    if (d.moved) setRot(d.rot + dx * 0.4);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    d.pts.delete(e.pointerId);
    if (d.moved || !canvas.current) return;
    const box = canvas.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    let best: Placed | null = null;
    let bd = 22;
    for (const p of placed.current) {
      const dd = Math.hypot(p.x - x, p.y - y);
      if (dd < bd) {
        bd = dd;
        best = p;
      }
    }
    setSelected(best ? best.i : null);
  };
  const onWheel = (e: React.WheelEvent) => {
    if (!e.ctrlKey && Math.abs(e.deltaY) < 1) return;
    setZoom((z) => Math.min(3.5, Math.max(1, z * (e.deltaY < 0 ? 1.1 : 0.9))));
  };

  const now = () => {
    const mel = skyLocations.find((l) => l.id === "melbourne")!;
    const p = getZonedParts(Date.now(), mel.timeZone);
    setLocId("melbourne");
    setLocal(`${p.year}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}`);
  };
  const reset = () => {
    const d = skyDefaults.date;
    setLocId(skyDefaults.location);
    setLocal(`${d.year}-${pad(d.month)}-${pad(d.day)}T${pad(d.hour)}:${pad(d.minute)}`);
    setZoom(1);
    setRot(0);
  };

  const brightNamed = useMemo(
    () => (data ? data.stars.map((st, i) => ({ i, name: st[4], mag: st[2] })).filter((x) => x.name && x.mag < 2.6).sort((a, b) => a.name.localeCompare(b.name)) : []),
    [data],
  );
  const sel = selected !== null && data ? data.stars[selected] : null;
  const selPlaced = placed.current.find((p) => p.i === selected);

  return (
    <div id="sky" className="section-shell scroll-mt-20 py-20 sm:py-28">
      <SectionHeading kicker="Our sky" title={skyCopy.heading} sub={skyCopy.sub} />
      <Reveal className="mx-auto mt-8 max-w-2xl space-y-1 text-center font-serif text-lg italic text-cream/80">
        {skyCopy.lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </Reveal>

      <div ref={host} className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="relative mx-auto w-full max-w-[640px]">
          {!data && !loadErr && <div className="aspect-square w-full animate-pulse rounded-full bg-midnight-800/60" aria-label="Loading the sky" />}
          {loadErr && <p className="rounded-2xl bg-cream/5 p-6 text-center text-cream/70">The star catalogue couldn&apos;t load. Check your connection and refresh.</p>}
          {data && (
            <canvas
              ref={canvas}
              className="aspect-square w-full touch-none select-none rounded-full"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={(e) => drag.current.pts.delete(e.pointerId)}
              onWheel={onWheel}
              role="img"
              aria-label={`Star chart for ${loc.name} at ${formatInZone(when.getTime(), loc.timeZone, { dateStyle: "long", timeStyle: "short" })}. Drag to rotate, pinch or use the buttons to zoom, tap a star to learn its name.`}
            />
          )}
          {data && (
            <div className="absolute bottom-2 right-2 flex flex-col gap-1">
              <button type="button" onClick={() => setZoom((z) => Math.min(3.5, z * 1.25))} aria-label="Zoom in" className="grid h-10 w-10 place-items-center rounded-full bg-midnight-900/80 text-cream hover:text-champagne">
                <Plus className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => setZoom((z) => Math.max(1, z / 1.25))} aria-label="Zoom out" className="grid h-10 w-10 place-items-center rounded-full bg-midnight-900/80 text-cream hover:text-champagne">
                <Minus className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => setRot((r) => r + 45)} aria-label="Rotate the sky" className="grid h-10 w-10 place-items-center rounded-full bg-midnight-900/80 text-cream hover:text-champagne">
                <Compass className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="rounded-3xl border border-cream/10 bg-midnight-800/60 p-5">
            <p className="kicker">Where &amp; when</p>
            <label className="mt-3 block text-xs text-cream/60" htmlFor="sky-loc">
              Place
            </label>
            <select id="sky-loc" value={locId} onChange={(e) => setLocId(e.target.value)} className="mt-1 min-h-[44px] w-full rounded-xl border border-cream/15 bg-midnight-950/60 px-3 text-cream">
              {skyLocations.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
            <label className="mt-3 block text-xs text-cream/60" htmlFor="sky-time">
              Local time there
            </label>
            <input id="sky-time" type="datetime-local" value={local} onChange={(e) => e.target.value && setLocal(e.target.value)} className="mt-1 min-h-[44px] w-full rounded-xl border border-cream/15 bg-midnight-950/60 px-3 text-cream [color-scheme:dark]" />
            <p className="mt-3 text-xs leading-relaxed text-cream/55">
              {loc.lat.toFixed(2)}°{loc.lat >= 0 ? "N" : "S"}, {loc.lon.toFixed(2)}°E · {loc.timeZone}
              <br />
              UTC {when.toISOString().slice(0, 16).replace("T", " ")}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn-ghost !min-h-[40px] !px-3 text-xs" onClick={reset}>
                <RotateCcw className="h-3.5 w-3.5" /> 26 Jan 2019
              </button>
              <button type="button" className="btn-ghost !min-h-[40px] !px-3 text-xs" onClick={now}>
                <Locate className="h-3.5 w-3.5" /> Melbourne tonight
              </button>
              <button type="button" className="btn-ghost !min-h-[40px] !px-3 text-xs" onClick={() => setShowLines((s) => !s)} aria-pressed={showLines}>
                Figures {showLines ? "on" : "off"}
              </button>
            </div>
          </div>

          {(
            <div>
              <label htmlFor="sky-find" className="text-xs text-cream/60">
                Find a bright star
              </label>
              <select id="sky-find" disabled={!data} value={selected ?? ""} onChange={(e) => setSelected(e.target.value === "" ? null : Number(e.target.value))} className="mt-1 min-h-[44px] w-full rounded-xl border border-cream/15 bg-midnight-950/60 px-3 text-cream">
                <option value="">{data ? "Choose a star…" : "Loading stars…"}</option>
                {brightNamed.map((x) => (
                  <option key={x.i} value={x.i}>
                    {x.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="min-h-[9rem] rounded-3xl border border-cream/10 bg-midnight-800/60 p-5" aria-live="polite">
            {sel ? (
              <>
                <p className="font-serif text-2xl text-champagne">{sel[4] || "An unnamed star"}</p>
                <p className="text-sm text-cream/70">in {conName.get(sel[5]) ?? sel[5]}</p>
                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-cream/70">
                  <dt>Brightness</dt>
                  <dd>magnitude {sel[2].toFixed(2)}</dd>
                  <dt>RA / Dec (J2000)</dt>
                  <dd>
                    {formatRA(sel[0])} / {formatDec(sel[1])}
                  </dd>
                  {!selPlaced && (
                    <>
                      <dt>Position</dt>
                      <dd>below the horizon at this time and place</dd>
                    </>
                  )}
                  {selPlaced && (
                    <>
                      <dt>Altitude / Azimuth</dt>
                      <dd>
                        {selPlaced.alt.toFixed(1)}° / {selPlaced.az.toFixed(1)}°
                      </dd>
                    </>
                  )}
                </dl>
                {sel[4] && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className="btn-ghost !min-h-[36px] !px-3 text-xs" onClick={() => setOurs({ ...ours, arjun: sel[4] })}>
                      <StarIcon className="h-3 w-3" /> Arjun&apos;s star
                    </button>
                    <button type="button" className="btn-ghost !min-h-[36px] !px-3 text-xs" onClick={() => setOurs({ ...ours, bhavishya: sel[4] })}>
                      <StarIcon className="h-3 w-3" /> Bhavishya&apos;s star
                    </button>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-cream/60">Tap any star to see its name, constellation and where it sat in the sky. Drag to rotate; pinch or use + / − to zoom.</p>
            )}
          </div>

          <p className="text-xs leading-relaxed text-cream/50">{skyCopy.reference}</p>
          <p className="text-xs leading-relaxed text-cream/50">{skyCopy.ourLine}</p>
          <p className="text-[0.65rem] leading-relaxed text-cream/35">{skyCopy.source}</p>
        </aside>
      </div>
    </div>
  );
}
