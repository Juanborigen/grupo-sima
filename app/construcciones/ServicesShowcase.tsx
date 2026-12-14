"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./construcciones.module.css";

export type Service = {
  title: string;
  text: string;
  /** Foto del slider asociada al servicio */
  image: string;
  alt: string;
};

const AUTOPLAY_MS = 5000;

/**
 * Slider + lista "Qué hacemos" sincronizados: el slider avanza solo y marca
 * en gris el servicio activo; al hacer hover en un servicio se muestra su foto
 * y el autoplay se pausa hasta que el cursor sale.
 */
export default function ServicesShowcase({ services }: { services: Service[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Se reinicia en cada cambio de slide, así un cambio manual siempre dura el intervalo completo
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % services.length), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, services.length]);

  return (
    <>
      <div className={styles.slider}>
        {services.map((s, i) => (
          <Image
            key={s.image}
            src={s.image}
            alt={s.alt}
            fill
            sizes="(max-width: 900px) 100vw, 521px"
            className={`${styles.slide} ${i === index ? styles.slideActive : ""}`}
            aria-hidden={i !== index}
          />
        ))}
        <div className={styles.dots}>
          {services.map((s, i) => (
            <button
              key={s.image}
              type="button"
              className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Ver foto de ${s.title.toLowerCase()}`}
              aria-current={i === index}
            />
          ))}
        </div>
      </div>

      <div className={styles.services}>
        <p className={styles.kickerDark}>Qué hacemos</p>
        <ol className={styles.serviceList} onMouseLeave={() => setPaused(false)}>
          {services.map((s, i) => (
            <li
              key={s.title}
              className={`${styles.service} ${i === index ? styles.serviceActive : ""}`}
              onMouseEnter={() => {
                setPaused(true);
                setIndex(i);
              }}
            >
              <span className={styles.serviceNumber}>{String(i + 1).padStart(2, "0")}</span>
              <div className={styles.serviceBody}>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceText}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
