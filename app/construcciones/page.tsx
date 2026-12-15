import type { Metadata } from "next";
import Image from "next/image";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Header from "../components/Header";
import FadeIn from "../components/motion/FadeIn";
import InView from "../components/motion/InView";
import { AfterTypewriter, TypewriterGroup, TypewriterTitle } from "../components/motion/Typewriter";
import { WHATSAPP_URL } from "../links";
import ServicesShowcase, { type Service } from "./ServicesShowcase";
import styles from "./construcciones.module.css";

export const metadata: Metadata = {
  title: "Construcciones | Grupo SIMA",
  description:
    "Construimos desde la planificación: obras comerciales y residenciales, naves industriales, movimiento de suelo e infraestructura para loteos en Salta.",
};

const IMG = "/construcciones";

const SERVICES: Service[] = [
  {
    title: "Obras comerciales y residenciales",
    text: "Locales, oficinas y viviendas, con planificación y coordinación desde el primer día hasta la entrega.",
    image: `${IMG}/hacemos-1.webp`,
    alt: "Obra comercial y residencial de Grupo SIMA",
  },
  {
    title: "Naves industriales y galpones",
    text: "Construcción para industrias y empresas que necesitan una nave o un galpón.",
    image: `${IMG}/hacemos-2.webp`,
    alt: "Nave industrial con estructura metálica",
  },
  {
    title: "Movimiento de suelo y alquiler de maquinaria",
    text: "Trabajo de suelo y maquinaria para tu terreno, con criterio técnico.",
    image: `${IMG}/hacemos-3.webp`,
    alt: "Movimiento de suelo con maquinaria",
  },
  {
    title: "Infraestructura para loteos",
    text: "Infraestructura y movimiento de suelo para loteos y desarrollos.",
    image: `${IMG}/hacemos-4.webp`,
    alt: "Infraestructura para un loteo",
  },
];

const CLIENTS = [
  {
    title: "Particulares",
    text: "Quienes van a construir o ampliar su vivienda, o necesitan movimiento de suelo o alquiler de maquinaria para su terreno.",
    image: "cliente-particulares.jpg",
  },
  { title: "Comercios y empresas", text: "Locales, oficinas y obras comerciales.", image: "cliente-comercios.jpg" },
  { title: "Industrias", text: "Quienes necesitan una nave o un galpón.", image: "cliente-industrias.jpg" },
  {
    title: "Loteadores y desarrolladores",
    text: "Infraestructura para loteos y movimiento de suelo.",
    image: "cliente-loteadores.jpg",
  },
  {
    title: "Arquitectos y profesionales",
    text: "Proyectistas que buscan quien ejecute la obra con criterio técnico.",
    image: "cliente-arquitectos.jpg",
  },
];

const STAGES = [
  {
    icon: "contacto.svg",
    title: "Contacto y análisis",
    text: "Escuchamos y analizamos tu necesidad para proponer la mejor solución.",
  },
  {
    icon: "planificacion.svg",
    title: "Planificación y presupuesto",
    text: "Definimos recursos, tiempos y presupuesto para garantizar un desarrollo eficiente.",
  },
  {
    icon: "ejecucion.svg",
    title: "Ejecución",
    text: "Ejecutamos con equipos especializados y un control permanente de calidad.",
  },
  {
    icon: "entrega.svg",
    title: "Entrega",
    text: "Cerramos cada obra con el compromiso de siempre: la satisfacción de nuestros clientes.",
  },
];

export default function ConstruccionesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Presentación */}
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Grupo SIMA · Construcciones</p>
            <TypewriterGroup>
              <TypewriterTitle as="h1" className={styles.heroTitle} lead="Construimos desde " strong="la planificación." />
              <AfterTypewriter as="p" className={styles.heroText}>
                Planificamos y ejecutamos obras desde la base hasta la entrega con un proceso claro.
              </AfterTypewriter>
              <AfterTypewriter delay={0.15}>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.heroCta}>
                  Pedí tu presupuesto ahora
                </a>
              </AfterTypewriter>
            </TypewriterGroup>
          </div>
          <div className={styles.heroMedia}>
            <Image
              src={`${IMG}/hero.jpg`}
              alt="Pala de retroexcavadora moviendo tierra"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.cover}
            />
          </div>
        </section>

        {/* Sobre construcciones + Qué hacemos */}
        <section className={styles.about}>
          <div className={`container ${styles.aboutGrid}`}>
            <FadeIn>
              <p className={styles.kickerDark}>Sobre construcciones</p>
              <h2 className={styles.title}>
                Crecer con estructura <strong>y una visión compartida.</strong>
              </h2>
            </FadeIn>
            <FadeIn className={styles.aboutText} delay={0.3}>
              <p>
                La experiencia acumulada se aplica a obras y desafíos de distinta escala, con planificación,
                coordinación y criterio técnico.
              </p>
              <p>
                Grupo SIMA planifica y ejecuta, desde la base hasta la entrega, con un proceso claro: contacto y
                análisis, planificación y presupuesto, ejecución.
              </p>
            </FadeIn>

            <ServicesShowcase services={SERVICES} />
          </div>
        </section>

        {/* Continuidad */}
        <section className={styles.continuity}>
          <Image src={`${IMG}/continuidad.png`} alt="" fill sizes="100vw" className={styles.cover} />
          <div className={styles.continuityShade} aria-hidden />
          <div className={styles.continuityInner}>
            <p className={styles.kicker}>Continuidad</p>
            <h2 className={styles.continuityTitle}>
              Construir bien también implica <strong>pensar en lo que permanece.</strong>
            </h2>
            <a href="#contacto" className={`btn btn-primary ${styles.continuityCta}`}>
              Consultar por una obra
            </a>
          </div>
        </section>

        {/* Para quién trabajamos */}
        <section className={styles.clientsSection}>
          <div className={styles.clientsPanel}>
            <FadeIn>
              <p className={styles.kickerDark}>Para quién trabajamos</p>
              <h2 className={styles.title}>
                Obras pensadas <strong>para cada necesidad.</strong>
              </h2>
            </FadeIn>
            <FadeIn as="ul" className={styles.clients}>
              {CLIENTS.map((c) => (
                <li key={c.title} className={styles.client}>
                  <div className={styles.clientMedia}>
                    <Image src={`${IMG}/${c.image}`} alt="" fill sizes="(max-width: 700px) 100vw, 221px" className={styles.cover} />
                  </div>
                  <div className={styles.clientBody}>
                    <h3 className={styles.clientTitle}>{c.title}</h3>
                    <p className={styles.clientText}>{c.text}</p>
                    {/* TODO: enlazar a la galería de obras cuando exista */}
                    <span className={styles.clientMore}>
                      Ver galería
                      <Image src={`${IMG}/icons/chevron-right.svg`} alt="" width={12} height={12} />
                    </span>
                  </div>
                </li>
              ))}
            </FadeIn>
          </div>
        </section>

        {/* Cómo trabajamos */}
        <section className={styles.process}>
          <div className="container">
            <div className={styles.processHead}>
              <div>
                <p className={styles.kicker}>Cómo trabajamos</p>
                <h2 className={styles.titleLight}>
                  De la base <strong>hasta la entrega.</strong>
                </h2>
              </div>
              <p className={styles.processIntro}>
                Nos organizamos en cada etapa para que cada obra avance con planificación, eficiencia y la calidad
                que nos define.
              </p>
            </div>
            {/* La línea azul se dibuja de izquierda a derecha y va revelando cada etapa */}
            <InView as="ol" className={styles.stages}>
              {STAGES.map((s, i) => (
                <li key={s.title} className={styles.stage}>
                  <Image src={`${IMG}/icons/hito.svg`} alt="" width={11} height={11} className={styles.milestone} />
                  <Image src={`${IMG}/icons/${s.icon}`} alt="" width={29} height={29} />
                  <span className={styles.stageNumber}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={styles.stageTitle}>{s.title}</h3>
                  <p className={styles.stageText}>{s.text}</p>
                </li>
              ))}
            </InView>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
