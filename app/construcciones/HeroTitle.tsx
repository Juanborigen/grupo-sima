"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./construcciones.module.css";

type HeroTitleProps = {
  /** Primera parte del título (peso normal) */
  lead: string;
  /** Segunda parte del título (en negrita) */
  strong: string;
  /** Contenido que aparece con un fade cuando termina de escribirse el título */
  children: ReactNode;
};

const CHAR_MS = 45;
const START_DELAY_MS = 300;

/** Título que se escribe caracter por caracter; al terminar muestra `children` con un fade. */
export default function HeroTitle({ lead, strong, children }: HeroTitleProps) {
  const total = lead.length + strong.length;
  const [count, setCount] = useState(0);
  const done = count >= total;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(total);
      return;
    }
    let interval = 0;
    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((c) => {
          if (c + 1 >= total) window.clearInterval(interval);
          return Math.min(c + 1, total);
        });
      }, CHAR_MS);
    }, START_DELAY_MS);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [total]);

  // El texto que falta escribir ocupa su lugar pero transparente, así el layout no salta
  const typedLead = Math.min(count, lead.length);
  const typedStrong = Math.max(count - lead.length, 0);
  const caret = !done && <span className={styles.caret} aria-hidden />;

  return (
    <>
      <h1 className={styles.heroTitle} aria-label={`${lead}${strong}`}>
        <span aria-hidden>
          {lead.slice(0, typedLead)}
          {count <= lead.length && caret}
          <span className={styles.pending}>{lead.slice(typedLead)}</span>
          <strong>
            {strong.slice(0, typedStrong)}
            {count > lead.length && caret}
            <span className={styles.pending}>{strong.slice(typedStrong)}</span>
          </strong>
        </span>
      </h1>
      <div className={styles.heroAfter} data-visible={done}>
        {children}
      </div>
    </>
  );
}
