import Image from "next/image";
import { EL_CERVAL_URL } from "../links";
import CountUp from "./motion/CountUp";
import { AfterTypewriter, TypewriterGroup, TypewriterTitle } from "./motion/Typewriter";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="proyectos" className={styles.section}>
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p className="eyebrow">Nuestro trabajo</p>
          <TypewriterGroup>
            <TypewriterTitle className="section-title" lead="Proyectos que " strong="echan raíces." startOnView />

            <AfterTypewriter className={styles.text}>
              <p>
                <span className={styles.em}>El Cerval</span> nace como una nueva urbanización abierta en Salta
                Capital, pensada para integrarse naturalmente a la ciudad.
              </p>
              <p>
                Con 135 lotes de aproximadamente 250 m², propone una escala residencial cuidada donde las calles,
                el verde y los distintos sectores construyen una identidad de barrio clara.
              </p>
              <p>
                Ubicado en zona sur, a 200 metros de Av. Paraguay. Cuenta con conexión directa a servicios,
                comercios, transporte y puntos estratégicos como Paseo Salta, Jockey Club y Rotonda de Limache.
              </p>
            </AfterTypewriter>

            {/* Los números entran y empiezan a contar recién cuando termina el título */}
            <AfterTypewriter as="dl" delay={0.2} className={styles.stats}>
              <div className={styles.stat}>
                <dt className="sr-only">Superficie de los lotes</dt>
                <dd>
                  <span className={styles.value}>
                    <CountUp to={250} /> m<sup>2</sup>
                  </span>
                </dd>
              </div>
              <div className={styles.stat}>
                <dt className="sr-only">Cantidad de lotes</dt>
                <dd>
                  <span className={styles.value}>
                    <CountUp to={135} />
                  </span>
                  <span className={styles.unitLarge}>lotes</span>
                </dd>
              </div>
              <div className={styles.stat}>
                <dt className="sr-only">Distancia</dt>
                <dd>
                  <span className={styles.value}>
                    <CountUp to={200} /> m
                  </span>
                  <span className={styles.unit}>de Av. Paraguay</span>
                </dd>
              </div>
            </AfterTypewriter>
          </TypewriterGroup>

          <a href={EL_CERVAL_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-outline-wine ${styles.cta}`}>
            Ver desarrollo
          </a>
        </div>

        <figure className={styles.media}>
          <Image src="/images/el-cerval.png" alt="Calle arbolada del barrio El Cerval" fill sizes="(max-width: 900px) 100vw, 56vw" />
          <figcaption className={styles.caption}>
            <Image src="/images/el-cerval-logo.png" alt="El Cerval" width={137} height={48} className={styles.logo} />
            <div className={styles.captionRow}>
              <a href="#desarrollos" className={styles.captionLink}>
                Desarrollos
                <Image src="/icons/chevron-white.svg" alt="" width={24} height={24} />
              </a>
              <span className={styles.captionTag}>urbanización abierta</span>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
