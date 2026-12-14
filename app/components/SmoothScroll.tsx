"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { useEffect, useState } from "react";

/**
 * Smooth scroll global con Lenis. También suaviza los links a anclas (#seccion),
 * respetando el scroll-padding-top del header sticky.
 * Si el usuario prefiere menos movimiento, se mantiene el scroll nativo.
 */
export default function SmoothScroll() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!reduce.matches);
    update();
    reduce.addEventListener("change", update);
    return () => reduce.removeEventListener("change", update);
  }, []);

  if (!enabled) return null;

  return <ReactLenis root options={{ lerp: 0.1, anchors: true }} />;
}
