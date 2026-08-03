"use client";

import { useEffect } from "react";

/**
 * Mounted once in the root layout. Tracks the pointer and, whenever it's
 * over a `.glow-btn` element, writes that element's local --mx/--my so the
 * CSS radial-gradient in globals.css can follow it. No-op elsewhere.
 */
export default function CursorGlow() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    function handlePointerMove(e: PointerEvent) {
      const target = (e.target as HTMLElement)?.closest?.(
        ".glow-btn"
      ) as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return null;
}
