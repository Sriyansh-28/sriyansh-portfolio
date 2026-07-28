"use client";

import { useEffect, useState } from "react";

interface Position {
  x: number;
  y: number;
}

/**
 * Tracks the global mouse position. Used by the custom cursor.
 */
export function useMousePosition(): Position {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return position;
}
