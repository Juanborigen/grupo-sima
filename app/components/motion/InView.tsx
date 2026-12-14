"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "./useInView";

type InViewProps = {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * Marca el elemento con data-visible="true" cuando entra en pantalla,
 * para que el CSS de cada sección defina su propia animación.
 */
export default function InView({ as: Tag = "div", className, style, children }: InViewProps) {
  const [ref, visible] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={className} style={style} data-visible={visible}>
      {children}
    </Tag>
  );
}
