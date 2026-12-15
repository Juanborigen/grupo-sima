import Image from "next/image";
import Link from "next/link";
import { ABERTURAS_URL, CONSTRUCCIONES_URL, WHATSAPP_NUMBER, WHATSAPP_URL } from "../links";
import styles from "./Footer.module.css";

const LINKS = [
  { label: "Construcciones", href: CONSTRUCCIONES_URL },
  { label: "Desarrollos", href: "/#desarrollos" },
  { label: "Aberturas", href: ABERTURAS_URL },
  { label: "Nosotros", href: "/#nosotros" },
];

const SOCIAL = {
  facebook: "https://www.facebook.com/gruposima.salta/",
  instagram: "https://www.instagram.com/gruposima.salta/",
  linkedin: "https://www.linkedin.com/company/gruposima/",
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Image src="/images/logo-sima-vertical.png" alt="Grupo SIMA" width={269} height={178} className={styles.logo} />
          <Image src="/images/mapa.png" alt="Mapa de la oficina en Francia 489, Salta" width={259} height={181} className={styles.map} />
        </div>

        <div className={styles.main}>
          <nav aria-label="Pie de página">
            <ul className={styles.links}>
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.contact}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={styles.item}>
              <span className={styles.circle}>
                <svg viewBox="0 0 512 512" width="18" height="18" aria-hidden>
                  <path
                    fill="#1961a9"
                    d="M497.4 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.7 370.7 0 0 1 130.6 204.1l60.6-49.6a23.9 23.9 0 0 0 6.9-28l-48-112A24.2 24.2 0 0 0 122.6.6l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.3 24.3 0 0 0-14-27.6z"
                  />
                </svg>
              </span>
              +{WHATSAPP_NUMBER}
            </a>
            <span className={styles.item}>
              <span className={styles.circle}>
                <Image src="/icons/location.svg" alt="" width={18} height={22} className={styles.pin} />
              </span>
              Francia 489, Salta
            </span>
            <div className={styles.social}>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 448 512" width="16" height="18" aria-hidden>
                  <path
                    fill="currentColor"
                    d="M400 32H48A48 48 0 0 0 0 80v352a48 48 0 0 0 48 48h137.3V327.7h-63V256h63v-54.6c0-62.2 37-96.5 93.7-96.5 27.1 0 55.5 4.8 55.5 4.8v61h-31.3c-30.8 0-40.4 19.1-40.4 38.7V256h68.8l-11 71.7h-57.8V480H400a48 48 0 0 0 48-48V80a48 48 0 0 0-48-48z"
                  />
                </svg>
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Image src="/icons/instagram.svg" alt="" width={16} height={16} />
              </a>
              <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 448 512" width="16" height="18" aria-hidden>
                  <path
                    fill="currentColor"
                    d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <p className={`container ${styles.credit}`}>
        <Link href="https://thehipposoft.com" target="_blank" rel="noopener noreferrer" className={styles.creditLink}>
          Created by <strong>Hippo</strong> | All Right Reserved
        </Link>
      </p>
    </footer>
  );
}
