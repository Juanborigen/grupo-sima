import Image from "next/image";
import { WHATSAPP_URL } from "../links";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <Image src="/images/hero.png" alt="" fill priority sizes="100vw" className={styles.bg} />
      <div className={styles.overlay} aria-hidden />
      <div className={`container ${styles.content}`}>
        <h1 className={styles.title}>
          Construimos confianza,
          <strong>entregamos soluciones.</strong>
        </h1>
        <p className={styles.subtitle}>Desarrollos inmobiliarios, construcción y aberturas.</p>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-outline-light ${styles.cta}`}>
          Hablemos de tu proyecto
        </a>
      </div>
    </section>
  );
}
