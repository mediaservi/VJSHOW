# Librerías de terceros alojadas en este repositorio

Se sirven desde aquí para que la app no dependa de redes de distribución externas. Son los archivos publicados por sus autores, sin cambios.

| Archivo | Librería | Versión | Licencia |
|---|---|---|---|
| `three.min.js` | three.js (Three.js Authors) | 0.149.0 | MIT |
| `peerjs.min.js` | PeerJS (Michelle Bu, Eric Zhang y colaboradores) | 1.5.4 | MIT |
| `qrcode.min.js` | QRCode.js (davidshimjs) | 1.0.0 | MIT |
| `butterchurn.min.js` | Butterchurn, visuales MilkDrop en WebGL (Jordan Berg) | 2.6.7 | MIT |
| `butterchurnPresets.min.js` | Butterchurn Presets: 100 presets MilkDrop de la comunidad, convertidos (Jordan Berg) | 2.4.7 | MIT |
| `isf.min.js` | interactive-shader-format-js, motor ISF para WebGL (Michael Feldstein; incluye mathjs-expression-parser, MIT) | 2.8.1 | MIT |

Texto de la licencia MIT: https://opensource.org/license/mit

## Material Symbols (Google) · Apache-2.0
Iconos de rueda de ajustes, candado y candado abierto de los racks (v18.5), incrustados como SVG en index.html. https://fonts.google.com/icons

## Shaders ISF (VIDVOX) · MIT
- **Efectos** (v16.2): 74 archivos `.fs` en `isf/`.
- **Generadores** (v19.6): 25 archivos `.fs` en `isf/gen/`: Ridgelines, Simplex Noise, Worley Cells, Truchet Tile, Spiral, Random Shape, Random Lines, Random Checkerboard, Random Stripes, Grid Warp, Poly Star, Star, Sine Warp Gradient, Radial Gradient, Linear Gradient, Noise, Lines, Checkerboard, Stripes, Heart, VU Meter, Basic Shape, Corner Colors, Brick Pattern, Digital Clock.

Proceden del repositorio oficial https://github.com/Vidvox/ISF-Files (licencia MIT, copia en `isf/LICENSE-ISF-Files.txt` y `isf/gen/LICENSE-ISF-Files.txt`), sin cambios. Los generadores los dibuja la librería `isf.min.js` (https://github.com/msfeldstein/interactive-shader-format-js, licencia MIT; el paquete npm 2.8.1 declara ISC, también libre). Formato ISF: https://isf.video
