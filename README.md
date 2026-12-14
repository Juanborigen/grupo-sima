# Grupo SIMA – nueva web

Home de la nueva web de Grupo SIMA, construida con Next.js (App Router), TypeScript y CSS Modules
a partir del diseño de Figma (frame "home").

## Primeros pasos

```bash
npm install
npm run assets   # descarga imágenes de Figma (caducan a los 7 días) y de la web anterior a /public
npm run dev      # http://localhost:3000
```

## Estructura

- `app/page.tsx`: arma la home con las secciones.
- `app/aberturas/`: página /aberturas, réplica de la home de la web anterior (sin header, formulario ni footer viejos).
- `app/components/`: Header, Hero, About (Sobre Grupo SIMA), Projects (El Cerval), Process, Contact y Footer.
- `app/globals.css`: colores, tipografía (Montserrat) y botones compartidos.
- `app/links.ts`: WhatsApp y enlaces externos.

## Pendiente

- URLs reales de redes sociales (Footer).
- El formulario de contacto abre WhatsApp con el mensaje armado; falta definir si se envía por email.
