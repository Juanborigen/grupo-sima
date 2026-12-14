"use client";

import type { ElementType, ReactNode } from "react";
import styles from "./Reveal.module.css";
import { useInView } from "./useInView";

type RevealProps = {
  /** Etiqueta contenedora (ul, ol, div…) */
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/**
 * Contenedor que anima la entrada de sus hijos directos en stagger
 * (fade in up) la primera vez que entra en el viewport.
 */
export default function Reveal({ as: Tag = "div", className, children }: RevealProps) {
  const [ref, visible] = useInView<HTMLElement>();

  return (
    <Tag ref={ref} className={`${styles.reveal} ${className ?? ""}`} data-visible={visible}>
      {children}
    </Tag>
  );
}
