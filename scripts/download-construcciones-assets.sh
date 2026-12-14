#!/usr/bin/env bash
# Descarga imágenes e íconos del frame "construcciones" de Figma a public/construcciones.
# Los enlaces de Figma caducan unos 7 días después de generarse (generados el 11/12/2026).
set -euo pipefail
cd "$(dirname "$0")/.."
F="https://www.figma.com/api/mcp/asset"
P="$F/bbb64cc2-8831-4486-b31f-811f4a50a50c"
P2="$F/9d2fec34-8876-4786-8cc1-11521670eab6"
P3="$F/2e5d17be-e35a-4894-807d-ecf6061cc78c"
D="public/construcciones"
get() { curl -fsSL -o "$D/$2" "$1" && echo "ok  $D/$2"; }
mkdir -p "$D/icons"

# Fotos (exportadas ya recortadas como en el diseño)
get "$F/81b13377-def1-4509-874e-1d492bb0e49f.jpeg" hero.jpg
get "$F/0377a6b5-084d-400e-9176-b33e0778a9c1.jpeg" cliente-particulares.jpg
get "$F/79ba37cb-442c-46bd-ab02-a80b050b15ef.jpeg" cliente-comercios.jpg
get "$F/6cb6f90f-9b15-40dc-aaad-a170f8f42c3f.jpeg" cliente-industrias.jpg
get "$F/2a41c874-ac87-461e-a7e4-e123ac183b18.jpeg" cliente-loteadores.jpg
get "$F/3873c375-8787-4167-935e-265a9b736990.jpeg" cliente-arquitectos.jpg

# Fotos originales
get "$P/b59a8e34e28519d9.png" obra-1.png
get "$P3/b35e63af572a93ed.png" obra-2.png
get "$P/9a0f1ac774fd06f5.png" continuidad.png

# Íconos
get "$P/a5b7b03f804d190a.svg" icons/contacto.svg
get "$P/3c4b3de8ffcc2dd2.svg" icons/planificacion.svg
get "$P/4da8a4878279ba3a.svg" icons/ejecucion.svg
get "$P/b15fba7b0ed33f66.svg" icons/entrega.svg
get "$P/f1fde0e04f79f986.svg" icons/hito.svg
get "$P2/a4962fe29fde1b4a.svg" icons/chevron-right.svg
echo "Listo."
