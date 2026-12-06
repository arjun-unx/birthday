"use client";

import Image from "next/image";
import { useId } from "react";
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

export function Scene({ name, className = "", priority = false, fit = "slice", decorative = false }: SceneProps) {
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
