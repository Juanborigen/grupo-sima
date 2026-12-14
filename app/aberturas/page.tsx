import type { Metadata } from "next";
import Image from "next/image";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { LEGACY_SITE } from "../links";
import styles from "./aberturas.module.css";

export const metadata: Metadata = {
  title: "Aberturas | Grupo SIMA",
  description:
    "Especialistas en aberturas y cerramientos de aluminio. Ventanas, puertas, vidrios y sistemas Hydro y MDT en Salta.",
};

const IMG = "/aberturas";

const PRODUCTS = [
  { title: "Ventanas", image: `${IMG}/producto-ventanas.webp`, href: `${LEGACY_SITE}/ventanas` },
  { title: "Puertas", image: `${IMG}/producto-puertas.webp`, href: `${LEGACY_SITE}/puertas` },
  { title: "Otros Productos", image: `${IMG}/producto-otros.webp`, href: `${LEGACY_SITE}/otros-productos` },
  { title: "Vidrios", image: `${IMG}/producto-vidrios.webp`, href: `${LEGACY_SITE}/vidrios` },
];

const PROJECTS = [
  {
    title: "Proyectos Residenciales",
    image: `${IMG}/proyecto-residencial.png`,
    icon: `${IMG}/icons/residencial.svg`,
    href: `${LEGACY_SITE}/proyectos-residenciales`,
  },
  {
    title: "Proyectos Comerciales",
    image: `${IMG}/proyecto-comercial.webp`,
    icon: `${IMG}/icons/comercial.svg`,
    href: `${LEGACY_SITE}/proyectos-comerciales`,
  },
  {
    title: "Proyectos de Gran Envergadura",
    image: `${IMG}/proyecto-gran-envergadura.webp`,
    icon: `${IMG}/icons/gran-envergadura.svg`,
    href: `${LEGACY_SITE}/proyectos-de-gran-envergadura`,
  },
];

const STEPS = [
  { number: "01", icon: "paso-contacto.svg", w: 75, h: 73, text: <>Contacto con el cliente</> },
  { number: "02", icon: "paso-medidas.svg", w: 62, h: 61, text: <>Toma de medidas y asesoramiento de nuestros profesionales</> },
  { number: "03", icon: "paso-presupuesto.svg", w: 57, h: 58, text: <>Presupuesto</> },
  {
    number: "04",
    icon: "paso-instalacion.svg",
    w: 69,
    h: 51,
    text: (
      <>
        Entrega e Instalación <strong>+ Garantía postventa</strong>
      </>
    ),
  },
];

const BRANDS = ["mdt", "hydro", "roto", "giesse", "monpat", "blindex", "inomax"];
const BRAND_NAMES: Record<string, string> = {
  mdt: "MDT",
  hydro: "Hydro",
  roto: "Roto",
  giesse: "Giesse",
  monpat: "Monpat",
  blindex: "Blindex",
  inomax: "Inomax",
};

const FEATURES = ["Entrega asegurada", "Stock real", "Garantía", "Servicio posventa"];

export default function AberturasPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className={styles.hero}>
          <Image src={`${IMG}/hero.webp`} alt="" fill priority sizes="100vw" className={styles.cover} />
          <h1 className={styles.heroTitle}>
            Construimos confianza, <strong>entregamos soluciones</strong>
          </h1>
        </section>

        {/* Productos */}
        <section className={styles.products}>
          <div className="container">
            <h2 className={styles.lead}>
              Especialistas en <strong>aberturas y cerramientos de aluminio.</strong>
            </h2>
            <ul className={styles.productGrid}>
              {PRODUCTS.map((p) => (
                <li key={p.title}>
                  <a href={p.href} className={styles.productCard}>
                    <Image src={p.image} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" className={styles.cover} />
                    <span className={styles.productOverlay} aria-hidden />
                    <span className={styles.productLabel}>
                      {p.title}
                      <span className={styles.productMore}>Ver +</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Proyectos */}
        <section className={styles.projects}>
          <div className="container">
            <h2 className={styles.blueTitle}>
              Brindamos soluciones <strong>a medida.</strong>
            </h2>
            <ul className={styles.projectGrid}>
              {PROJECTS.map((p) => (
                <li key={p.title} className={styles.projectCard}>
                  <a href={p.href} className={styles.projectMedia} tabIndex={-1} aria-hidden>
                    <Image src={p.image} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" className={styles.cover} />
                  </a>
                  <div className={styles.projectBar}>
                    <a href={p.href} className={styles.projectLink}>
                      {p.title}
                    </a>
                    <Image src={p.icon} alt="" width={22} height={22} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Sistemas */}
        <section className={styles.systems}>
          <h2 className={styles.systemsBar}>
            Sistemas de <strong>aluminio</strong> para todo tipo de proyectos
          </h2>
          <div className={styles.systemsGrid}>
            <div className={styles.systemsMedia}>
              <Image src={`${IMG}/sistemas.webp`} alt="Ventanal de aluminio frente al mar" fill sizes="(max-width: 900px) 100vw, 50vw" className={styles.cover} />
            </div>
            <div className={styles.systemsCopy}>
              <p>
                Cada proyecto es único y las carpinterías, fachadas y complementos son parte del desafío. Ofrecemos
                máximas prestaciones combinadas con un diseño de vanguardia.
              </p>
              <p>Contamos con dos sistemas que se adaptan a todos los requerimientos según el proyecto</p>
              <div className={styles.systemButtons}>
                <a href={`${LEGACY_SITE}/sistema-hydro`} className={styles.systemButton}>
                  HYDRO
                </a>
                <a href={`${LEGACY_SITE}/sistema-mdt`} className={styles.systemButton}>
                  MDT
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Texturas */}
        <section className={styles.textures}>
          <div className="container">
            <h2 className={styles.greyTitle}>
              <strong>Texturas y colores</strong> de Perfiles
            </h2>
            <Image
              src={`${IMG}/texturas.png`}
              alt="Colores de perfiles: blanco brilloso, blanco semimate, negro semimate, negro micro texturado, bronce colonial y natural"
              width={800}
              height={250}
              className={styles.texturesImg}
            />
          </div>
        </section>

        {/* Cómo trabajamos */}
        <section className={styles.steps}>
          <div className="container">
            <h2 className={styles.greyTitle}>
              Cómo <strong>trabajamos</strong>
            </h2>
            <ol className={styles.stepGrid}>
              {STEPS.map((s) => (
                <li key={s.number} className={styles.step}>
                  <div className={styles.stepShape}>
                    <Image src={`${IMG}/icons/${s.icon}`} alt="" width={s.w} height={s.h} className={styles.stepIcon} />
                    <span className={styles.stepNumber}>{s.number}</span>
                  </div>
                  <p className={styles.stepText}>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Marcas */}
        <section className={styles.brands}>
          <div className="container">
            <h2 className={styles.blueTitle}>
              Nos acompañan <strong>marcas de primera línea</strong>
            </h2>
            <ul className={styles.brandRow}>
              {BRANDS.map((b) => (
                <li key={b}>
                  <Image src={`${IMG}/marcas/${b}.png`} alt={BRAND_NAMES[b]} width={122} height={130} className={styles.brandLogo} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Nosotros */}
        <section className={styles.about}>
          <Image src={`${IMG}/nosotros-fondo.webp`} alt="" fill sizes="100vw" className={styles.cover} />
          <div className={`container ${styles.aboutInner}`}>
            <Image src={`${IMG}/logo-sima-blanco.png`} alt="SIMA, sistemas de aberturas" width={200} height={64} className={styles.aboutLogo} />
            <h2 className={styles.aboutTitle}>Nosotros</h2>
            <div className={styles.aboutCols}>
              <div>
                <p>
                  Sima es una <strong>Fábrica de aberturas de aluminio</strong> que busca la conformidad de nuestros
                  clientes utilizando la mejora continua como herramienta de Evolución constante.
                </p>
                <p>
                  Crecimos y evolucionamos incorporando nuevos materiales y tecnología aplicados a la fabricación e
                  instalación de aberturas y cerramientos de aluminio.
                </p>
              </div>
              <div>
                <p>
                  Nos enfocamos en <strong>el trato personalizado, asesoramiento confiable en diseño</strong>, y calidad
                  en todos nuestros productos.
                </p>
                <p>
                  Atendemos a empresas, arquitectos y particulares, ofreciendo a cada cliente el mejor servicio para
                  cumplir al máximo con sus necesidades y expectativas.
                </p>
              </div>
            </div>
            <div className={styles.featuresFrame}>
              {/* Marco de líneas: abierto abajo, las diagonales llegan hasta el borde de la sección */}
              <svg className={styles.frameLines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                <path d="M44.8 100 L0 27 L0 0 L79.7 0 L100 33.2 L100 100" vectorEffect="non-scaling-stroke" />
              </svg>
              <ul className={styles.features}>
                {FEATURES.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
