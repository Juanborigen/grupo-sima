import Image from "next/image";
import { ABERTURAS_URL, CONSTRUCCIONES_URL } from "../links";
import Reveal from "./motion/Reveal";
import { AfterTypewriter, TypewriterGroup, TypewriterTitle } from "./motion/Typewriter";
import styles from "./About.module.css";

const AREAS = [
  {
    id: "construcciones",
    number: "01",
    title: "Construcciones",
    text: "Obras pensadas para responder a cada necesidad con planificación, coordinación y criterio técnico en cada etapa.",
    image: "/images/card-construcciones.png",
    link: { label: "Conocé construcciones", href: CONSTRUCCIONES_URL },
    tone: "toneDark",
  },
  {
    id: "aberturas",
    number: "02",
    title: "Aberturas",
    text: "Fabricación e instalación de aberturas y cerramientos de aluminio, combinando diseño, prestaciones y asesoramiento especializado.",
    image: "/images/card-aberturas.png",
    link: { label: "Conocé aberturas", href: ABERTURAS_URL },
    tone: "toneBlue",
  },
  {
    id: "desarrollos",
    number: "03",
    title: "Desarrollos",
    text: "Proyectos inmobiliarios concebidos desde una mirada integral donde cada decisión forma parte de una mirada a largo plazo.",
    image: "/images/card-desarrollos.png",
    link: { label: "Conocé desarrollos", href: "#proyectos" },
    tone: "toneGray",
  },
];

export default function About() {
  return (
    <section id="nosotros" className={styles.section}>
      <div className="container">
        <TypewriterGroup>
          <div className={styles.intro}>
            <div>
              <p className="eyebrow">Sobre Grupo SIMA</p>
              <TypewriterTitle
                className="section-title"
                lead="Una misma identidad, "
                strong="distintas capacidades."
                startOnView
              />
            </div>
            <AfterTypewriter as="p" className={styles.lead}>
              Grupo SIMA reúne distintas capacidades bajo una misma identidad.
            </AfterTypewriter>
            <AfterTypewriter as="p" delay={0.2} className={`${styles.lead} ${styles.leadStrong}`}>
              Planificación, experiencia y compromiso en cada proyecto.
            </AfterTypewriter>
          </div>
        </TypewriterGroup>

        <Reveal as="ul" className={styles.cards}>
          {AREAS.map((area) => (
            <li key={area.id} id={area.id} className={`${styles.card} ${styles[area.tone]}`}>
              <div className={styles.media}>
                <Image src={area.image} alt="" fill sizes="(max-width: 900px) 100vw, 409px" />
              </div>
              <div className={styles.body}>
                <span className={styles.number}>{area.number}</span>
                <h3 className={styles.title}>{area.title}</h3>
                <p className={styles.text}>{area.text}</p>
              </div>
              {/* El ::after del link cubre toda la card, así la card entera es clickeable */}
              <a href={area.link.href} className={styles.link}>
                <span className={styles.linkLabel}>{area.link.label}</span>
                <Image src="/icons/chevron-dark.svg" alt="" width={24} height={24} />
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
