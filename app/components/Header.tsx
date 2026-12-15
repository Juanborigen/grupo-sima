"use client";

import { useLenis } from "lenis/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV_LINKS, WHATSAPP_URL } from "../links";
import styles from "./Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);

  // Header compacto apenas se scrollea hacia abajo
  useEffect(() => {
    // Umbrales distintos para compactar y expandir: evita que parpadee cerca del borde
    const onScroll = () => setScrolled((was) => (was ? window.scrollY > 8 : window.scrollY > 40));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Con el menú abierto: bloquea el scroll de la página, cierra con Escape
  // y se cierra solo si la ventana pasa a tamaño desktop
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 901px)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open, lenis]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      {/* El <header> conserva siempre su alto en el flujo; solo la barra se achica, así la página no salta */}
      <div className={styles.headerBar}>
        <div className={`container ${styles.inner}`}>
          <a href="/" className={styles.logo} aria-label="Grupo SIMA, inicio">
            <Image src="/images/logo-sima-horizontal.png" alt="Grupo SIMA" width={202} height={72} priority />
          </a>

          <button
            type="button"
            className={`${styles.toggle} ${open ? styles.toggleOpen : ""}`}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>

          <nav id="main-nav" className={`${styles.nav} ${open ? styles.navOpen : ""}`} data-lenis-prevent>
            <ul className={styles.links}>
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => {
                      // Reactivar Lenis antes de que procese el ancla; detenido ignoraría el scroll
                      lenis?.start();
                      setOpen(false);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-primary ${styles.cta}`}
              onClick={() => setOpen(false)}
            >
              Contacto
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
