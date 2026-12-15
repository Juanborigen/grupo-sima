import Image from "next/image";
import { WHATSAPP_URL } from "../links";
import { AfterTypewriter, TypewriterGroup, TypewriterTitle } from "./motion/Typewriter";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <Image src="/images/hero.png" alt="" fill priority sizes="100vw" className={styles.bg} />
      <div className={styles.overlay} aria-hidden />
      <div className={`container ${styles.content}`}>
        <TypewriterGroup>
          <TypewriterTitle as="h1" className={styles.title} lead="Construimos confianza," strong="entregamos soluciones." />
          <AfterTypewriter as="p" variant="up" className={styles.subtitle}>
            Desarrollos inmobiliarios, construcción y aberturas.
          </AfterTypewriter>
          <AfterTypewriter variant="up" delay={0.15}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-outline-light ${styles.cta}`}>
              Hablemos de tu proyecto
            </a>
          </AfterTypewriter>
        </TypewriterGroup>
      </div>
    </section>
  );
}
