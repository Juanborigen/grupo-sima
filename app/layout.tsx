import type { Metadata } from "next";
import { Exo, Montserrat, Poppins } from "next/font/google";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

const exo = Exo({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-exo",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Grupo SIMA | Construcciones, aberturas y desarrollos",
  description:
    "Construimos confianza, entregamos soluciones. Desarrollos inmobiliarios, construcción y aberturas en Salta.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${montserrat.variable} ${poppins.variable} ${exo.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
