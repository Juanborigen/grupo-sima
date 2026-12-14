export const WHATSAPP_NUMBER = "543875664151";

export const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
  "Buenas! Vengo desde el sitio web de SIMA",
)}`;

export const ABERTURAS_URL = "/aberturas";
export const CONSTRUCCIONES_URL = "/construcciones";

/** Web anterior (WordPress): todavía aloja las páginas de productos, sistemas y proyectos. */
export const LEGACY_SITE = "https://grupo-sima.com.ar";

export const EL_CERVAL_URL =
  "https://drive.google.com/drive/folders/1kBNEw_RJfws_CM_-mqcDXFYy4qbV_6xF";

export const NAV_LINKS = [
  { label: "Construcciones", href: CONSTRUCCIONES_URL },
  { label: "Aberturas", href: ABERTURAS_URL },
  { label: "Desarrollos", href: "/#desarrollos" },
  { label: "Nosotros", href: "/#nosotros" },
];
