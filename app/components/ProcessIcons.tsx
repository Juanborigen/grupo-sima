/* eslint-disable @next/next/no-img-element */
// Íconos animados del proceso, montados capa por capa como en Figma.
// Las animaciones replican las del prototipo (bucle de 2s, ease-in-out).
import type { CSSProperties } from "react";
import styles from "./ProcessIcons.module.css";

type LayerProps = {
  src: string;
  /** Posición de la capa dentro del ícono */
  box: CSSProperties;
  /** Margen negativo del SVG (grosor del trazo que sobresale), como `inset` */
  bleed?: string;
  className?: string;
};

function Layer({ src, box, bleed, className }: LayerProps) {
  return (
    <span className={`${styles.layer} ${className ?? ""}`} style={box}>
      {bleed ? (
        <span className={styles.layer} style={{ inset: bleed }}>
          <img src={src} alt="" className={styles.img} />
        </span>
      ) : (
        <img src={src} alt="" className={styles.img} />
      )}
    </span>
  );
}

export function IconEscucha() {
  return (
    <span className={styles.icon} style={{ width: 36, height: 36 }}>
      <Layer src="/icons/escucha-dialogo.svg" box={{ left: 3, top: 5, width: 30, height: 28 }} bleed="-2.68% -2.5%" />
      <Layer src="/icons/escucha-pulso-1.svg" box={{ left: 12, top: 14, width: 0, height: 5 }} bleed="-15% -0.75px" className={styles.pulseA} />
      <Layer src="/icons/escucha-pulso-2.svg" box={{ left: 18, top: 11, width: 0, height: 11 }} bleed="-6.82% -0.75px" className={styles.pulseB} />
      <Layer src="/icons/escucha-pulso-3.svg" box={{ left: 24, top: 14, width: 0, height: 5 }} bleed="-15% -0.75px" className={styles.pulseA} />
    </span>
  );
}

export function IconPlanificacion() {
  return (
    <span className={`${styles.icon} ${styles.blinkPlan}`} style={{ width: 41, height: 41 }}>
      <Layer src="/icons/planificacion.svg" box={{ inset: 0 }} />
    </span>
  );
}

export function IconRetro() {
  return (
    <span className={styles.icon} style={{ width: 40, height: 40 }}>
      <Layer src="/icons/retro-base.svg" box={{ inset: 0 }} />
      <span className={`${styles.layer} ${styles.arm}`} style={{ inset: 0 }}>
        <Layer src="/icons/retro-brazo-1.svg" box={{ inset: "17.79% 25% 23.75% 18.75%" }} bleed="-3.21% -3.33%" />
        <Layer src="/icons/retro-brazo-2.svg" box={{ inset: "70.75% 72% 20.75% 19.5%" }} bleed="-22.06%" />
        <Layer src="/icons/retro-brazo-3.svg" box={{ inset: "24% 51.5% 69% 41.5%" }} bleed="-26.79%" />
        <Layer src="/icons/retro-cucharon.svg" box={{ inset: 0 }} className={styles.bucket} />
      </span>
    </span>
  );
}

export function IconCara() {
  return (
    <span className={`${styles.icon} ${styles.blinkFace}`} style={{ width: 35, height: 35 }}>
      <Layer src="/icons/cara-contorno.svg" box={{ inset: "12.5%" }} bleed="-3.33%" />
      <Layer src="/icons/cara-sonrisa.svg" box={{ inset: "52.86% 31.25% 33% 31.25%" }} bleed="-17.68% -6.67%" className={styles.smile} />
      <Layer src="/icons/cara-ojo-izq.svg" box={{ left: 10.75, top: 12.5, width: 4, height: 2 }} bleed="-43.75% -21.88%" className={styles.eye} />
      <Layer src="/icons/cara-ojo-der.svg" box={{ left: 20.25, top: 12.5, width: 4, height: 2 }} bleed="-43.75% -21.88%" className={styles.eye} />
    </span>
  );
}
