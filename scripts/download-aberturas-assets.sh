#!/usr/bin/env bash
# Descarga las imágenes de la home de la web anterior (WordPress) para la página /aberturas.
set -euo pipefail
cd "$(dirname "$0")/.."
U="https://grupo-sima.com.ar/wp-content/uploads"
D="public/aberturas"
get() { curl -fsSL -o "$D/$2" "$U/$1" && echo "ok  $D/$2"; }
mkdir -p "$D/marcas"

get 2025/04/3d635c8593ecdc1b6376783c14de785e9d123d0f-scaled.webp hero.webp
get 2025/04/214db8fdd2944658c820062e4a1faf8c98cd0c1a.webp producto-ventanas.webp
get 2025/04/43fc174fdafd3242a8f5745dfe63b4c471a1b133.webp producto-puertas.webp
get 2025/04/dc321ccde39dffd68bc292d099c1c65011b2637d.webp producto-otros.webp
get 2025/04/6701e54efaf5b2ebfffbbceae7aed2950f468f67-1-scaled.webp producto-vidrios.webp
get 2025/05/Vector-5-1.png hexagono.png
get 2025/05/c813d9302261fb1448397149458cfa4bd69c94f4.png proyecto-residencial.png
get 2025/05/00b87a3e4e462429791c3eaefd84ac175de4f982-2048x1365.webp proyecto-comercial.webp
get 2025/05/ab7086605321fd06bb3b273132bc03e67c2664e1-2048x1365.webp proyecto-gran-envergadura.webp
get 2025/05/61c7234f3598de970c5b62f6d22051c264a93bb8-scaled.webp sistemas.webp
get 2025/05/Group-155.png texturas.png
get 2025/05/21efef818299299d27e59f84a1ca0d1d748403c7.png marcas/mdt.png
get 2025/05/379ba61c6dc498c44bddda800ddfd2ccee3bc0bf.png marcas/hydro.png
get 2025/05/90ccb3d280d4223284d9b9a2a050ebe0be013009.png marcas/roto.png
get 2025/05/dde62380b5ea64f3dbe279e87c22d31c6c865f02.png marcas/giesse.png
get 2025/05/eda694277dae43bb08d147d70362bb2e8bfc6888.png marcas/monpat.png
get 2025/05/361c93c26b849ee320092f5c17fc8f7a6d84687c.png marcas/blindex.png
get 2025/05/138f04b6c5214c4022b1986927d683fca8ad731a.png marcas/inomax.png
get 2025/05/0a22df991ebe10a040e4ecaa7cd94d3e44e73e31-scaled.webp nosotros-fondo.webp
get 2025/05/6bfe310dbe8793a26c5cd13c207fb048635bee7a-1.png logo-sima-blanco.png
echo "Listo."
