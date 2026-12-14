import type { CSSProperties, ElementType, ReactNode } from "react";
import InView from "./InView";
import styles from "./FadeIn.module.css";

type FadeInProps = {
  as?: ElementType;
  className?: string;
  /** Retraso en segundos */
  delay?: number;
  /** "up": fade in up · "fade": solo opacidad */
  variant?: "up" | "fade";
  children: ReactNode;
};

/** Fade in (up) simple la primera vez que el elemento entra en pantalla. */
export default function FadeIn({ as, className, delay = 0, variant = "up", children }: FadeInProps) {
  return (
    <InView
      as={as}
      className={`${styles.fade} ${variant === "up" ? styles.up : ""} ${className ?? ""}`}
      style={{ "--fade-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </InView>
  );
}
