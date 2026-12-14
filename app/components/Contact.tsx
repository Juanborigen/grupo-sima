"use client";

import type { FormEvent } from "react";
import { WHATSAPP_NUMBER } from "../links";
import styles from "./Contact.module.css";

const TOPICS = ["Construcciones", "Aberturas", "Desarrollos", "Otro"];

export default function Contact() {
  // Sin backend todavía: el formulario arma un mensaje y lo abre en WhatsApp.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      "Hola! Les escribo desde el sitio web de Grupo SIMA.",
      `Consulta: ${data.get("tema")}`,
      `Nombre: ${data.get("nombre")}`,
      `Email: ${data.get("email")}`,
      data.get("telefono") ? `Teléfono: ${data.get("telefono")}` : "",
      "",
      String(data.get("mensaje") ?? ""),
    ].filter((line, i, arr) => line !== "" || i === arr.length - 2);
    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contacto" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="eyebrow">Contacto</p>
          <h2 className="section-title">
            Hablemos de tu <strong>próximo proyecto.</strong>
          </h2>
          <p className={styles.text}>
            ¿Tenés una obra en mente? ¿Buscás una solución en aberturas? ¿Querés conocer nuestros desarrollos?
            Contanos qué necesitás y encontramos juntos la mejor manera de llevarlo adelante.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span className={styles.label}>¿En qué podemos ayudarte?</span>
            <span className={styles.selectWrap}>
              <select name="tema" className={styles.input} defaultValue="Construcciones">
                {TOPICS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/chevron-select.svg" alt="" width={24} height={24} className={styles.chevron} />
            </span>
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Nombre completo</span>
            <input name="nombre" required autoComplete="name" className={styles.input} />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Email</span>
            <input name="email" type="email" required autoComplete="email" className={styles.input} />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Teléfono</span>
            <input name="telefono" type="tel" autoComplete="tel" className={styles.input} />
          </label>

          <label className={styles.field}>
            <span className={styles.label}>Mensaje</span>
            <textarea name="mensaje" rows={2} required className={`${styles.input} ${styles.textarea}`} />
          </label>

          <button type="submit" className={`btn btn-primary ${styles.submit}`}>
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  );
}
