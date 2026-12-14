import type { ReactNode } from "react";
import { IconCara, IconEscucha, IconPlanificacion, IconRetro } from "./ProcessIcons";
import Reveal from "./motion/Reveal";
import styles from "./Process.module.css";

const STEPS: { number: string; title: string; text: string; icon: ReactNode }[] = [
  {
    number: "01",
    title: "Entendemos",
    text: "Escuchamos y analizamos cada necesidad para proponer la mejor solución.",
    icon: <IconEscucha />,
  },
  {
    number: "02",
    title: "Planificamos",
    text: "Definimos recursos, tiempos y procesos para garantizar un desarrollo eficiente.",
    icon: <IconPlanificacion />,
  },
  {
    number: "03",
    title: "Desarrollamos",
    text: "Ejecutamos con equipos especializados y un control permanente de calidad.",
    icon: <IconRetro />,
  },
  {
    number: "04",
    title: "Entregamos",
    text: "Cerramos cada proyecto con el compromiso de siempre: la satisfacción de nuestros clientes.",
    icon: <IconCara />,
  },
];

export default function Process() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.intro}>
          <div>
            <p className={`eyebrow ${styles.eyebrow}`}>Del terreno a la obra terminada</p>
            <h2 className={`section-title ${styles.title}`}>
              Un proceso claro, <strong>para grandes resultados.</strong>
            </h2>
          </div>
          <div className={styles.text}>
            <p>
              Nos organizamos en cada etapa para que cada proyecto avance con{" "}
              <strong>planificación, eficiencia y la calidad que nos define.</strong>
            </p>
            <p className={styles.textLight}>
              Una obra no empieza con el primer movimiento de tierra. Empieza cuando alguien imagina lo que todavía
              no existe y decide hacerlo posible.
            </p>
          </div>
        </div>

        <Reveal as="ol" className={styles.steps}>
          {STEPS.map((step) => (
            <li key={step.number} className={styles.step} data-icon-trigger>
              <div className={styles.stepBody}>
                <span className={styles.number}>{step.number}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </div>
              <span className={styles.icon} aria-hidden>
                {step.icon}
              </span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
