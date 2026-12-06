"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { illustrationOverrides } from "@/data/illustrations";
import { sceneRegistry, type SceneKey } from "./scenes";
import { H, W } from "./primitives";

interface SceneProps {
  name: SceneKey;
  className?: string;
  /** Load eagerly (above the fold). */
  priority?: boolean;
  /** How the 3:2 artwork fits its box. */
  fit?: "slice" | "meet";
  decorative?: boolean;
}

/** Renders a scene only once it comes near the viewport (then keeps it). Priority scenes render immediately. */
function useNearViewport(eager: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(eager);
  useEffect(() => {
    if (near || !ref.current) return;
    if (typeof IntersectionObserver === "undefined") return setNear(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        io.disconnect();
      }
    }, { rootMargin: "800px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near]);
  return { ref, near };
}

export function Scene({ name, className = "", priority = false, fit = "slice", decorative = false, lazy = true }: SceneProps & { lazy?: boolean }) {
  const { ref, near } = useNearViewport(priority || !lazy);
  const raw = useId();
  const u = `s${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const entry = sceneRegistry[name];
  const override = illustrationOverrides[name];

  if (override) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={override}
          alt={decorative ? "" : entry.label}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 60vw"
          className={fit === "slice" ? "object-cover" : "object-contain"}
        />
      </div>
    );
  }

  if (!near) {
    return <div ref={ref} className={`bg-midnight-800/60 ${className}`} role={decorative ? undefined : "img"} aria-label={decorative ? undefined : entry.label} aria-hidden={decorative || undefined} />;
  }

  const C = entry.C;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={`xMidYMid ${fit}`}
      className={`block ${className}`}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : entry.label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <C u={u} />
    </svg>
  );
}
