#!/usr/bin/env bash
# Descarga las imágenes e íconos del diseño de Figma (home de Grupo SIMA) a /public.
# Los enlaces de Figma caducan unos 7 días después de generarse (generados el 7/12/2026).
# Si caducaron, hay que volver a exportar los assets desde Figma.
set -euo pipefail
cd "$(dirname "$0")/.."
P="https://www.figma.com/api/mcp/asset/8be791da-5044-47dc-b2c2-4c688f8a7499"
get() { curl -fsSL -o "$2" "$P/$1" && echo "ok  $2"; }
mkdir -p public/images public/icons

# Imágenes
get 0e372.png public/images/logo-sima-horizontal.png
get 7cabc.png public/images/hero.png
get d7a20.png public/images/card-construcciones.png
get 8cba7.png public/images/card-aberturas.png
get 1ebf8.png public/images/card-desarrollos.png
get a708c.png public/images/el-cerval.png
get be76c.png public/images/el-cerval-logo.png
get 19c55.png public/images/logo-sima-vertical.png
get f6097.png public/images/mapa.png

# Íconos generales
get 2a462.svg public/icons/chevron-dark.svg
get 7bac4.svg public/icons/chevron-white.svg
get 6019d.svg public/icons/chevron-select.svg
get 2ba19.svg public/icons/location.svg
get 6eaf2.svg public/icons/instagram.svg

# Íconos animados del proceso
get b95d8.svg public/icons/escucha-dialogo.svg
get 415ed.svg public/icons/escucha-pulso-1.svg
get eb8a7.svg public/icons/escucha-pulso-2.svg
get 50f82.svg public/icons/escucha-pulso-3.svg
get f6fae.svg public/icons/planificacion.svg
get a6ff1.svg public/icons/retro-base.svg
get a0868.svg public/icons/retro-brazo-1.svg
get 3c682.svg public/icons/retro-brazo-2.svg
get ce9b4.svg public/icons/retro-brazo-3.svg
get 9ff34.svg public/icons/retro-cucharon.svg
get 4f8bf.svg public/icons/cara-contorno.svg
get cf579.svg public/icons/cara-sonrisa.svg
get a8603.svg public/icons/cara-ojo-izq.svg
get 19c1b.svg public/icons/cara-ojo-der.svg
echo "Listo."
