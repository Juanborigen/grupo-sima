"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import styles from "./Typewriter.module.css";
import { useInView } from "./useInView";

/** Separación entre la entrada de una palabra y la siguiente */
const WORD_MS = 180;
const WORD_DURATION_MS = 200;
const START_DELAY_MS = 300;

const TypewriterContext = createContext<{ done: boolean; setDone: (v: boolean) => void } | null>(null);

/**
 * Coordina un <TypewriterTitle> con los <AfterTypewriter> que tienen que
 * entrar cuando el título termina de escribirse. No agrega elementos al DOM,
 * así título y textos pueden estar en distintos lugares de la grilla.
 */
export function TypewriterGroup({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  return <TypewriterContext.Provider value={{ done, setDone }}>{children}</TypewriterContext.Provider>;
}

/** `true` cuando terminó el título del grupo (o si no hay grupo). */
export function useTypewriterDone() {
  return useContext(TypewriterContext)?.done ?? true;
}

type TitleProps = {
  as?: ElementType;
  className?: string;
  /** Primera parte del título */
  lead: string;
  /** Segunda parte, en <strong> */
  strong: string;
  /** Empezar al entrar en pantalla (por defecto empieza al montar, para el hero) */
  startOnView?: boolean;
};

/**
 * Título que aparece palabra por palabra: cada palabra entra con opacidad
 * y subiendo sutilmente, una detrás de otra.
 */
export function TypewriterTitle({ as: Tag = "h2", className, lead, strong, startOnView = false }: TitleProps) {
  const group = useContext(TypewriterContext);
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.5 });
  const [started, setStarted] = useState(false);
  const shouldStart = !startOnView || inView;
  const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;
  const total = countWords(lead) + countWords(strong);

  useEffect(() => {
    if (!shouldStart) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startDelay = reduce ? 0 : START_DELAY_MS;
    const duration = reduce ? 0 : (total - 1) * WORD_MS + WORD_DURATION_MS;
    const start = window.setTimeout(() => setStarted(true), startDelay);
    // Los textos siguientes entran un poco antes de que termine la última palabra
    const end = window.setTimeout(() => group?.setDone(true), startDelay + duration * 0.85);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(end);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldStart, total]);

  // Cada palabra es un inline-block (para poder desplazarla); los espacios quedan como texto
  let index = 0;
  const renderWords = (text: string) =>
    text.split(/(\s+)/).map((part, w) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) return part;
      return (
        <span key={w} className={styles.word} style={{ animationDelay: `${index++ * WORD_MS}ms` }}>
          {part}
        </span>
      );
    });

  return (
    <Tag ref={ref} className={className} aria-label={`${lead}${strong}`} data-started={started}>
      <span aria-hidden>
        {renderWords(lead)}
        <strong>{renderWords(strong)}</strong>
      </span>
    </Tag>
  );
}

type AfterProps<T extends ElementType> = {
  as?: T;
  /** "fade": solo opacidad · "up": fade in up */
  variant?: "fade" | "up";
  /** Retraso extra en segundos, para escalonar varios elementos */
  delay?: number;
} & ComponentPropsWithoutRef<T>;

/** Elemento que aparece cuando el título de su <TypewriterGroup> termina de escribirse. */
export function AfterTypewriter<T extends ElementType = "div">({
  as,
  variant = "fade",
  delay = 0,
  className,
  style,
  ...rest
}: AfterProps<T>) {
  const done = useTypewriterDone();
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      {...rest}
      className={`${styles.after} ${variant === "up" ? styles.up : ""} ${className ?? ""}`}
      style={{ ...style, "--after-delay": `${delay}s` } as CSSProperties}
      data-visible={done}
    />
  );
}
