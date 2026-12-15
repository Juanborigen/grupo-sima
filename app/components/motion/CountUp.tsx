"use client";

import { useEffect, useRef, useState } from "react";
import { useTypewriterDone } from "./Typewriter";

type CountUpProps = {
  /** Valor final */
  to: number;
  /** Duración en ms */
  duration?: number;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Cuenta de 0 hasta `to` la primera vez que el número entra en pantalla.
 * Dentro de un <TypewriterGroup> espera a que termine de escribirse el título.
 */
export default function CountUp({ to, duration = 1600 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const ready = useTypewriterDone();

  useEffect(() => {
    const el = ref.current;
    if (!el || !ready) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setValue(Math.round(easeOutCubic(progress) * to));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration, ready]);

  // El valor final invisible reserva el ancho para que el layout no salte mientras cuenta
  return (
    <span ref={ref} style={{ display: "inline-grid", fontVariantNumeric: "tabular-nums", textAlign: "right" }}>
      <span style={{ gridArea: "1 / 1", visibility: "hidden" }} aria-hidden>
        {to}
      </span>
      <span style={{ gridArea: "1 / 1" }} aria-hidden>
        {value}
      </span>
      <span className="sr-only">{to}</span>
    </span>
  );
}
