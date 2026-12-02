# 🪩 VJSHOW - Generador de Visualizaciones Reactivas

Creada con pasión por **Mediaservi** para la comunidad de VJs, llega VJSHOW. Una herramienta simple, pero increíblemente potente, diseñada para que logres resultados espectaculares y ese "efecto wow" con total facilidad.

Visualiza la música y déjate envolver por un espectáculo de capas reactivas en tiempo real. Úsala desde el navegador de tu ordenador o descárgatela en él, y llévala a cualquier tele, proyector o pantalla LED por HDMI. Amplifica tus fiestas, eventos y que empiece el VJSHOW. Por fin visuales increíbles que se generan fácil junto con opciones de control y ajuste fino.

🔗 **Pruébala en vivo ahora mismo:**
- **[vjshow.mediaservi.com](https://vjshow.mediaservi.com)**

**Versión actual: v19.7**

🎮 **¿Buscas los juegos?** Ahora tienen su propia web: **[MSGAME · msgame.mediaservi.com](https://msgame.mediaservi.com)**.


## Icono

Icono de pestaña y de app: el isotipo original de la app, con su color. El icono en estilo de placa de noviembre de 2026 se retiró el 29-11-2026 por decisión de Josep.

## 🚀 Características Clave

- **Audio-Reactividad en Tiempo Real:** Analiza el audio de tu micrófono o sistema y genera visuales sincronizados sin latencia perceptible.
- **Sin Instalaciones (100% Web):** Funciona directamente en el navegador. No requiere licencias caras ni equipos dedicados.
- **Juegos con el móvil como mando:** están en MSGAME, su propia web. El botón «mediaservi GAME SYSTEM» del rack la abre.
- **Soporte Multipantalla y Edge Blending:** Herramientas avanzadas integradas para configurar setups de proyecciones complejas.
- **Fácil y Ajustable:** Una interfaz limpia para arrancar en segundos, pero con parámetros de ajuste fino para los más exigentes.
- **MilkDrop y Shaders ISF:** 100 presets clásicos de MilkDrop, 25 generadores y 74 efectos ISF de licencia libre, reactivos a la música, y tus propios shaders `.fs`.
- **El móvil como rack:** escaneas un QR y controlas el show desde el móvil, también en 4G.
- **Multiplataforma:** Úsala en tu PC/Mac o instálala como PWA; la tele, el proyector o la pantalla LED, conectados por HDMI.

## 🛠️ Cómo Funciona

VJSHOW utiliza la Web Audio API y renderizado Canvas/WebGL para procesar las frecuencias de sonido en tiempo real en el lado del cliente (tu navegador). Ningún dato de audio se envía a servidores externos; todo el procesamiento es local, garantizando privacidad y máximo rendimiento.

### Uso Básico:
1. Abre la aplicación en [vjshow.mediaservi.com](https://vjshow.mediaservi.com).
2. Otorga permisos de micrófono o selecciona la entrada de audio de tu sistema (si usas una tarjeta de sonido virtual o mesa de mezclas).
3. Selecciona tus estilos, capas y efectos.
4. Ajusta los controles reactivos y ¡disfruta del espectáculo a pantalla completa!

## Requisitos mínimos

- **Ordenador o portátil:** Windows 10/11, macOS o Linux con Chrome o Edge al día; 8 GB de RAM; gráfica con WebGL 2 (vale la integrada). Para salidas 4K o varias pantallas, procesador de 2019 o posterior (Intel Core i5 de 8.ª generación, AMD Ryzen 5 o Apple M1).
- **En una tele, un proyector o una pantalla LED:** conecta el ordenador por HDMI y úsala solo como pantalla. El navegador propio de las teles y proyectores (Google TV, Android TV, webOS, Tizen…) no tiene potencia para VJSHOW.

## Cambios de la v13.0
- **Requisitos mínimos** en la ayuda de la app (es/en/ca) y en este README.
- **Fuera las referencias a Smart TV, Google TV y webOS:** VJSHOW se usa desde un ordenador y la tele, el proyector o la pantalla LED van por HDMI. Las teclas del mando se explican sin atarlas a un sistema de tele.
- Caché nueva del modo feria (`vjshow-feria-v13.0`).

## Cambios de la v19.7 · Escenas sin textos cortados (solo beta)

- **SHOW › Control › Escenas:** los desplegables «Entrar en», «Transición» y «Duración» se cortaban en pantallas de 1366×768 («Compá…», «Fundid…»); ahora pasan a dos columnas cuando no caben y se leen enteros.
- Caché nueva del modo feria (`vjshow-feria-v19.7`).

## Cambios de la v19.6 · fase 3: capa SHADERS ISF (solo beta)

- **CAPAS·FX › Shaders**, pestaña nueva con **25 generadores ISF** oficiales (Ridgelines, Simplex Noise, Worley Cells, Truchet Tile, Spiral, Poly Star…) que se dibujan en la capa Estilo, como MilkDrop (encender uno apaga el otro). ◀ ▶, lista, 🎲 al azar, velocidad y RESTABLECER.
- **Al ritmo:** los graves, el pulso y el BPM mueven sus controles (tamaño, semilla, giro, posición, color) y su tiempo corre con el tempo. El tablero **«El ritmo en sus controles»** enseña en vivo qué mueve la música en cada control.
- **Cambia con el AUTO** y con los cambios de estilo, si se quiere.
- **📂 Cargar .fs:** cualquier shader ISF. Si es un generador entra en la lista (se guardan los 6 últimos en este navegador); si es un efecto se aplica a toda la imagen final, también con varias pasadas.
- Todo va en el repositorio y funciona sin internet: generadores en `isf/gen/` y la librería `lib/isf.min.js`.
- **Créditos y licencias:** generadores del repositorio oficial [Vidvox/ISF-Files](https://github.com/Vidvox/ISF-Files) (MIT) y librería [interactive-shader-format-js](https://github.com/msfeldstein/interactive-shader-format-js) de Michael Feldstein (MIT). Detalle en `lib/LICENCIAS.md`.
- Textos en es/en/ca. Caché nueva del modo feria (`vjshow-feria-v19.6`).

## Cambios de la v19.5 · fase 3: PREVIO y LIVE juntos, T-bar y audio de 4 bandas (solo beta)

- **Monitores PREVIO y LIVE juntos** en la columna derecha (ordenador y tele): arriba el PREVIO, debajo «▶ AL LIVE» y debajo el LIVE. El PREVIO está siempre a la vista: en Fondos, Media, Objetos y Directo enseña lo que eliges o lo siguiente que saldrá; en el resto explica cómo usarlo. «▶ AL LIVE» se ve apagado cuando no hay nada que lanzar.
- **MASTER con T-bar vertical**, como en una mesa de vídeo: tirador ancho, pista verde y marcas de escala. La banda del mezclador es algo más alta y el TAP no se corta.
- **MODO DE SHOW** pasa al mezclador, entre las capas y el MASTER (NORMAL, CHILL, HARD, MINIMALISTA, SORPRÉNDEME y el AUTO). En el móvil sigue en SHOW › Control.
- **Bloque de audio fijo** con LED grandes de **4 bandas** con su nombre (graves, medios-graves, medios y agudos) y picos; la aguja VU con el nivel general sigue en la columna izquierda.
- Textos en es/en/ca. Caché nueva del modo feria (`vjshow-feria-v19.5`).

## Cambios de la v19.4 · contador de visitas anónimo (solo beta)

- **Contador de visitas anónimo y sin cookies**, el mismo de la portada de AVHUB: al abrir VJSHOW en su dirección publicada manda al panel solo el sitio, la página, las etiquetas utm del enlace y el dominio de procedencia. Sin cookies, sin identificadores, sin guardar nada en el navegador; respeta «Do Not Track» y «Global Privacy Control»; no cuenta en beta, en local ni dentro de un marco. Va en `credito.js`, común a todas las apps.
- **Aviso legal y PRIVACY.md al día:** ya no dicen «sin analítica», sino que solo se cuentan las visitas de forma anónima (es/en/ca).
- Caché nueva del modo feria (`vjshow-feria-v19.4`).

## Cambios de la v19.3 · ayuda «?» en cada tarjeta (solo beta)

- Las tarjetas de ajustes (80 en total: audio, capas, MilkDrop, show, pantallas, cámara, MIDI, DMX, juegos…) llevan un botón **«?»** junto al título. Al tocarlo se despliega debajo una frase que explica para qué sirve la tarjeta; otro toque la cierra.
- Textos en español, inglés y catalán (los idiomas no nativos se traducen solos como el resto de la app). Botón redondo grabado, en ámbar cuando la ayuda está abierta.
- Caché nueva del modo feria (`vjshow-feria-v19.3`).

## Cambios de la v19.2 · asistente FIESTA: «¿Dónde se va a ver?» (solo beta)

- Si hay una tele o un proyector conectado como segunda pantalla (Chrome o Edge en ordenador), el asistente FIESTA añade un **paso 4 · Pantalla**: «📺 En la otra pantalla» (recomendado) o «💻 En esta pantalla».
- «En la otra pantalla» pide permiso para ver los monitores al entrar en el paso y, con EMPEZAR SHOW, abre la imagen en la tele (la misma en cada pantalla extra). En el ordenador se quedan los controles, sin pantalla completa. Un clic en la tele la pone a pantalla completa.
- Sin segunda pantalla, o en Safari y Firefox, el asistente sigue con sus 3 pasos de siempre. Si se niega el permiso, la imagen sale en esta pantalla.
- Textos en es/en/ca. Caché nueva del modo feria (`vjshow-feria-v19.2`).

## Cambios de la v19.1 · fase 6: MSGAME como capa JUEGOS (solo beta)

- **CAPAS·FX › Juegos:** «▶ Encender juegos» mete MSGAME dentro de VJSHOW, a pantalla completa encima de los visuales. Al encender se apagan las demás capas (las que llevan candado se quedan) y al apagar vuelven las que estaban; se pueden volver a encender a mano para mezclar.
- **Opacidad del juego** y **mezcla con los visuales** (Normal o Pantalla: el negro del juego deja ver los visuales), con RESTABLECER.
- **«◀ VJSHOW»** arriba a la izquierda para volver a los controles mientras se juega (las teclas van al juego).
- El asistente **Fiesta con juegos** ya enciende la capa (solo el juego, o el juego con los visuales detrás) en lugar de abrir otra pestaña.
- El juego se ve en esta pantalla y en el directo; las ventanas SCREEN y la grabación solo llevan los visuales.

## Cambios de la v19.0 · fase 4: asistentes

- **★ Más asistentes paso a paso** (INFO › Ayuda, y «Otros asistentes» en la tarjeta del asistente FIESTA): un lanzador con seis asistentes cortos, una pregunta por pantalla, la respuesta recomendada ya marcada (SIGUIENTE funciona sin tocar nada) y cada respuesta aplicada en el momento para verla en el monitor. Teclas 1–4 eligen respuesta; Esc cierra conservando lo hecho.
  - **Fiesta en casa:** abre el asistente FIESTA de siempre.
  - **DJ o evento:** cómo se reparten las pantallas (duplicar, lienzo único o solo esta), de dónde llega el audio (mesa, micro de sala, pestaña o sin audio, con el selector de entrada a mano) y quién lleva el show (a mano, AUTO ANIMADO o LOCO); termina yendo al directo.
  - **Pantallas y proyección:** cómo se reparte la imagen y detectar las pantallas; termina en IN·OUT › Pantallas.
  - **Mi texto y mi logo:** texto que sale ya en el monitor, subir logo o foto y su tamaño.
  - **Dejarlo solo:** música (micro o sin música), cuánto movimiento y bloqueo (modo instalación, operador o sin bloquear, con PIN).
  - **Fiesta con juegos:** explica cómo se juega y abre MSGAME (la capa JUEGOS llegará en la fase 6).
- **TERMINAR FIESTA pide confirmación** (STOP y «■ Terminar fiesta»), con el foco en «Seguir con la fiesta», para que un toque sin querer no corte la fiesta.

## Cambios de la v18.6

- **FULLTEST (es/ca/en, 6 formatos hasta 4K):** en 4K, el título «Trayectoria (X/Y %)» de Objetos y su botón RESTABLECER se cortaban; ahora el botón baja a otra línea cuando no cabe.

## Cambios de la v18.5

- **Iconos nuevos** de rueda de ajustes y candado (abierto y cerrado) en el rack del ordenador y en el del móvil, en lugar de los emojis; el candado cerrado se ve dorado.

## Cambios de la v18.4

- **Candado del MASTER:** junto a su botón de restablecer (ordenador) y en su casilla del móvil. Con candado nadie mueve el fader de MASTER (ni ratón, ni MIDI, ni móvil, ni escenas); BLACKOUT y FREEZE siguen funcionando porque son de emergencia.
- **Candado en el móvil:** el fader de una capa con candado queda bloqueado y atenuado, y al tocarlo (o su botón) el móvil avisa «Con candado: quítalo para cambiarlo».

## Cambios de la v18.3

- **Ajustes de MilkDrop** (CAPAS·FX › Estilo, debajo de MilkDrop), en cuatro tarjetas:
  - **Ritmo:** cambiar de preset con el estilo y cada 30 s, cada 4/8/16/32 compases, en cada drop o solo a mano; transición en corte o con fundido de 1, 2, 4 u 8 pulsos (al BPM); sensibilidad al audio del 25 al 300 %.
  - **Mezcla con las capas:** modo de mezcla de la capa ESTILO (normal, pantalla —el negro se vuelve transparente—, suma, superponer, multiplicar, diferencia) y su opacidad.
  - **Bancos de presets:** todos, favoritos, Martin, Flexi, Geiss u otros autores; marcar favorito, vetar el que no guste y recuperar los vetados.
  - **Velocidad e imagen:** velocidad 25–200 %, brillo 50–150 %, resolución interna (640 a 1920 px) y 30 o 60 FPS.
  - Botón RESTABLECER (conserva favoritos y vetados).

## Cambios de la v18.2

- **MASTER más grueso:** la pista del fader de MASTER y su tirador son el triple de gruesos, en el ordenador y en el rack del móvil.

## Cambios de la v18.1

- **El candado también te bloquea a ti:** con candado, la capa no se enciende, no se apaga y su fader no se mueve, ni con el ratón, ni con el teclado o el MIDI, ni desde el rack del móvil. Sale el aviso «Capa con candado: quítalo para cambiarla». Sigue frenando también al AUTO y a las escenas.

## Cambios de la v18.0

- **Rack del móvil, toques que no se pierden:** el móvil ya no rehace los botones cada medio segundo; solo los repinta cuando algo cambia y nunca con el dedo encima. Arregla el candado, que a menudo no respondía.

## Cambios de la v17.9

- **Rack del móvil a toda pantalla:** ocupa toda la altura (antes sobraba espacio abajo), con botones más grandes y más separados para no fallar el dedo.

## Cambios de la v17.8

- **Botón de fallos también en la ayuda:** debajo del aviso legal hay un botón «Avisar de un fallo» con la seta. En INFO siguen los de instalar y avisar de un fallo. El aviso indica dónde están.

## Cambios de la v17.7

- **Rack del móvil:** MASTER pasa a la rejilla de capas, bajo TEXTO, con el fader dorado como su rótulo. BLACKOUT y FREEZE tienen altura normal y, en horizontal, van en la columna izquierda: las capas ganan espacio para tocarlas con el dedo.
- **Rack del ordenador:** el fader de MASTER y su porcentaje, en dorado como su rótulo.

## Cambios de la v17.6

- **Idiomas sin mezclar:** al cambiar de idioma, los textos que la app reescribe sola (estado de la señal de audio, «Predeterminada» en la entrada…) vuelven al idioma nuevo en vez de quedarse en el anterior.

## Cambios de la v17.5

- **Aviso de destellos en idiomas no nativos (euskera, italiano…):** se traduce el primero, en cuanto abre la app, sin esperar a que se traduzca el resto de la interfaz; mientras tanto sale en inglés. La traducción queda guardada en el equipo.

## Cambios de la v17.4

- **Idiomas:** el aviso de destellos al abrir y el aviso legal salen en el idioma elegido, también en los no nativos (italiano, francés…), que se traducen como el resto de la app.
- **INFO:** los botones «Instalar la app» y «Avisar de un fallo» llevan su rótulo y se ven grandes.

## Cambios de la v17.3

- **Rack del móvil en horizontal:** las capas van en tres columnas y ya no se corta «FONDOS».

## Cambios de la v17.2

- **Rack del móvil con el logo oficial** de VJSHOW (isotipo y «vjshow») en vez del texto.

## Cambios de la v17.1

- **Aviso de fotosensibilidad al abrir la app** (es/en/ca): explica el riesgo de los destellos y qué hacer si alguien se marea, y se cierra con ENTENDIDO. Con la casilla «No volver a mostrar en este equipo» deja de salir. No aparece en el móvil que hace de rack o de cámara, ni en los modos instalación y operador.

## Cambios de la v17.0

- **Rack del móvil:** las teclas ⚙️ y 🔒 de cada capa son cuadradas, con el icono centrado.

## Cambios de la v16.9

- **Aviso legal propio de VJSHOW:** fuera los puntos de cálculos y medidas, que venían de las calculadoras. En su lugar, un aviso sobre destellos y fotosensibilidad y otro sobre los derechos de lo que se proyecta. El texto del botón rojo dice ya dónde está: en la pestaña INFO.
- **`DISCLAIMER.md` actualizado** con los mismos puntos.
- **Ayuda:** el crédito final ya no repite el enlace «Aviso legal», que ya está arriba como «Aviso legal completo».
- **README:** la cabecera de versión estaba desfasada y se añaden MilkDrop, los shaders ISF y el móvil como rack a las características.

## Cambios de la v16.8

- **Rueda ⚙️ y candado en cada capa del rack del móvil:**
  - el candado fija la capa para que el AUTO no la cambie;
  - la rueda abre una hoja con «Siguiente ▶» (otro estilo, fondo, vídeo o webcam), «Aleatorio» y el candado.
  
  Los ajustes finos siguen en el ordenador.

## Cambios de la v16.7

- **Rack del móvil:** «SORPRÉNDEME» cabe entera en su tecla (se cortaba por la derecha), y al pie sale el eslogan «VJSHOW vX.Y año es un proyecto hecho con 𑣲 by mediaservi.com».

## Cambios de la v16.6

- **El rack del móvil cabe entero en una pantalla, sin desplazar**, en vertical (incluso en un móvil de 360×640) y en horizontal:
  - arriba van AUTO (ámbar), TAP, estilo nuevo y mostrar u ocultar el panel;
  - debajo, los modos (azul), MilkDrop ◀ ▶ y las escenas;
  - las capas, en mosaico de dos columnas (cuatro en horizontal) con su fader;
  - al final, MASTER, BLACKOUT y FREEZE.

## Cambios de la v16.5

- **FREEZE congela de verdad:** la imagen se queda quieta, con MilkDrop, fondos, texto y efectos incluidos, y se pausan los vídeos de MEDIA y las webcams de DIRECTO. Al soltarlo, todo sigue. Antes solo paraba el tiempo de los estilos propios.

## Cambios de la v16.4

- **DIRECTO ya no abre la cámara al encenderlo:** salen las «Webcams del mundo» de la lista del repo, en orden aleatorio y sin repetir. Cambian cada 90 s, con cada cambio de estilo del AUTO, al acabar una emisión o si una no se puede ver. Se mezclan en modo pantalla con el fader de DIRECTO. La cámara, la pantalla y el móvil solo se abren al pedirlos en la pestaña Directo, y entonces sustituyen a las webcams.

## Cambios de la v16.3

- **El móvil como rack funciona aunque el móvil esté en 4G y el ordenador en otra red:** si el enlace directo no pasa o no llegan datos, el móvil cambia solo a un relevo por servidor (MQTT sobre WebSocket con brókers públicos y canal de nombre aleatorio; solo viajan las órdenes y el estado del rack). Pone «Conectado · por servidor».
- **El móvil solo dice «Conectado» cuando ya le llega el estado del ordenador.** Antes podía decirlo y quedarse en blanco.

## Cambios de la v16.2

- **Shaders ISF** (en CAPAS·FX › Color y FX): 74 efectos oficiales del formato abierto ISF de VIDVOX (repositorio vidvox/ISF-Files, licencia MIT, en `isf/` con su licencia) que se aplican a toda la imagen: distorsiones, glitch, caleidoscopios, semitonos, retro, mosaicos…
  - ◀ ▶ y «Al azar» para elegir efecto.
  - «Reaccionar a los graves» mueve el control principal de cada efecto con el bombo.
  - Con «Cambiar de efecto con el AUTO» salta a otro efecto en cada cambio de estilo.
  - Motor propio mínimo, sin librerías nuevas: una pasada por efecto, sobre la imagen compuesta.

## Cambios de la v16.1

- **Aviso de versión nueva:** si se publica otra versión con VJSHOW abierto, en un máximo de 2 minutos (o al volver a la pestaña) sale arriba el aviso «Versión nueva vX.Y · RECARGAR», y también en el LED. Nunca recarga sola, para no cortar un show; con ✕ se cierra el aviso.

## Cambios de la v16.0

- **Cambios de fondo fluidos.** En aleatorio, cada cambio usa al azar uno de estos tres fundidos:
  - **suave:** el fondo nuevo aparece poco a poco;
  - **aditivo:** con un destello de luz a mitad del cambio;
  - **orgánico:** el fondo nuevo crece desde un punto, con el borde difuso.
- **Arreglo:** al acabar el fundido, el fondo ya no vuelve un instante al anterior. El aleatorio por tiempo ya no corta en seco.

## Cambios de la v15.9

- **Mosaico grande «Fondos del show»:** en la pestaña Fondos ocupa el hueco libre de la derecha, con miniaturas grandes y una casilla ✓ en cada una.
- **Los fondos nuevos llegan a todos los navegadores:** la lista de fondos se pide primero al servidor y se borran las copias guardadas de versiones anteriores. Antes, en algunos navegadores seguían saliendo solo los 10 de serie.

## Cambios de la v15.8

- **Mosaico de FONDOS con casilla:** cada miniatura lleva una ✓ verde si sale en el show. Al tocarla se desactiva: queda en gris y con la casilla vacía. Se guarda en el navegador.

## Cambios de la v15.7

- **En CAPAS·FX › Fondos › Mis imágenes se ven en miniatura todos los fondos:** los de serie, los 8 nuevos y los tuyos. Tocando una miniatura se activa o se desactiva ese fondo. Solo se pueden borrar los tuyos.

## Cambios de la v15.6

- **«Cambiar al detectar nueva canción» activado al arrancar y siempre que se enciende AUTO.** Para que se aplique, el arranque se repite una vez en cada navegador.
- **Arreglo del aleatorio:** al pasar a ANIMADO, LOCO o DROP (o al apagar AUTO) se desactivaban el aleatorio de estilo y de fondos y el cambio por canción. Ahora se mantienen.

## Cambios de la v15.5

- **El rótulo del estilo en uso** (por ejemplo «MilkDrop · …») pasa al bloque MODO DE SHOW, entre las teclas azules y las ámbar. El bloque AUDIO queda abajo del todo en la columna derecha.

## Cambios de la v15.4

- **La tecla AUTO de la cabecera pasa junto a LIVE, a su izquierda:** las teclas cuadradas (idioma, candado, móvil, ayuda y pantalla completa) quedan agrupadas.

## Cambios de la v15.3

- **Teclas por familia:**
  - AUTO (SUAVE, ANIMADO, LOCO y DROP, y el AUTO de la cabecera) en ámbar;
  - MODO DE SHOW (NORMAL, CHILL, HARD, MINIMALISTA y SORPRÉNDEME) en azul.
  
  Desaparece el rótulo «AUTO» de la columna derecha.
- **Menús de la pantalla central sin aspecto de tecla:** opciones planas con borde fino. El aspecto de tecla queda solo para el rack.
- **Con MilkDrop encendido, ya no se marca ningún estilo de VJSHOW** en la lista.
- **Rótulo de estado en una sola línea:** ya no empuja el bloque de audio.
- **STOP más pequeño:** cabe entero junto a FIESTA en todos los tamaños.

## Cambios de la v15.2

- **Se ve el STOP rojo** junto a FIESTA: antes quedaba fuera de la columna.
- **Chapa con el logo y la versión a todo el ancho de la columna**, más grande.
- **El rótulo de estado dice el preset MilkDrop** que suena («MilkDrop · …»), en vez del estilo de VJSHOW.

## Cambios de la v15.1

- **Capas al arrancar:**
  - ESTILO con MilkDrop en aleatorio;
  - FONDOS en aleatorio;
  - MEDIA con la lista VJ LOOPS al 40 %;
  - TEXTO con las frases base y efectos aleatorios (tipo, movimiento y posición).
  
  Todo lo demás arranca apagado. Se aplica una vez en cada navegador; después se respeta lo que cambies.
- **AUTO ya no enciende ni apaga capas:** solo cambia estilos, presets y ajustes. Las capas se activan a mano.
- **MilkDrop cambia solo cada 30 s** si nada más cambia el estilo.

## Cambios de la v15.0

- **MilkDrop cambia solo de verdad:** cualquier cambio de estilo (AUTO SUAVE, ANIMADO, LOCO o DROP, los cambios por pulsos, la secuencia o el aleatorio) salta al preset MilkDrop siguiente, sin repetir. Antes solo lo hacían algunos.

## Cambios de la v14.9

- **FIESTA partido en dos:** a su lado, un botón STOP rojo y redondo para terminar la fiesta. Se ve apagado cuando no hay fiesta en marcha.
- **Versión grabada en la chapa:** vuelve la chapa con el logo y la versión grabados en la columna izquierda, encima del vúmetro. Se quita la versión del logo de color de la cabecera.
- **Instalar y avisar de un fallo pasan a INFO** («App y avisos»), y la cabecera gana espacio.
- **Icono del móvil más grande** dentro del mismo botón.

## Cambios de la v14.8

- **Icono propio para «Controlar con el móvil»:** ordenador y móvil enlazados (Material Symbols «devices 2», licencia Apache 2.0), en la cabecera y en INFO.

## Cambios de la v14.7

- **El móvil como rack conecta en más redes:** se añaden servidores de relevo (STUN y TURN) para cuando la red no deja hablar directamente al móvil con el ordenador. El móvil reintenta tres veces y, si no lo consigue, dice el motivo.

## Cambios de la v14.6

- **Versión grabada en la chapa:** bajo el logo de la cabecera se lee la versión (por ejemplo «v14.6»), siempre visible en todos los formatos.

## Cambios de la v14.5

- **Columna izquierda sin desbordes:** con TERMINAR FIESTA, los botones de paso se encogen un poco. La aguja VU mantiene su tamaño y los testigos ya no salen del hueco.
- **Vúmetro más realista:**
  - esfera retroiluminada con luz cálida de lámpara y viñeta de profundidad;
  - sombra interior del bisel, y sombra de la aguja sobre la esfera;
  - punta roja en la aguja;
  - cristal con reflejo diagonal;
  - marco metálico en relieve.

## Cambios de la v14.4

- **FIGURAS dentro de OBJETOS:** una sola tira y una sola pestaña. El botón enciende o apaga las dos capas y el fader mueve las dos.
- **DIRECTO en el rack de capas:** su tira se ve siempre.
- **Columna izquierda:** la aguja VU y las teclas SONIDO ON/OFF y MIC ON/OFF pasan a la columna izquierda, encima de los testigos. El bloque AUDIO de la derecha queda para los LED a todo el ancho, el BPM y el TAP. En el móvil, MIC sigue en la cabecera.

## Cambios de la v14.3

- **8 fondos nuevos de Josep** (`fondos/fondo10` a `fondo17`): ciudades cyberpunk, espacio, Barcelona de noche y túnel neón. En WebP, ligeros y mezclados con los de serie.

## Cambios de la v14.2

- **Pasos reagrupados en orden lógico:** 1 IN·OUT (audio, pantallas, mezcla, corrección, mapeo y entradas), 2 CAPAS·FX (las capas y Color y FX), 3 SHOW (control, sala y luces) y 4 INFO.
- **Pestaña INFO:** reúne las otras apps de mediaservi (salen de la columna izquierda), el asistente de fiesta, «Controlar con el móvil», la ayuda y la versión.

## Cambios de la v14.1

- **Una sola interfaz:** desaparece el interruptor SIMPLE/PRO. Todo funciona como en PRO, pero lo experto queda recogido tras el botón «Avanzado ▸» al final de cada pestaña. La tira DIRECTO del mezclador solo aparece cuando esa capa está encendida.

## Cambios de la v14.0

- **Mezclador:** el candado baja a la línea del fader. Arriba quedan el nombre de la capa y la rueda ⚙️, y el nombre ya cabe entero. El recorrido del fader sigue siendo mayor que en la v13.4: 96 px a 1366×768 y 140 px a 1920×1080.

## Cambios de la v13.9

- **El móvil como rack:** el botón 📱 de la cabecera saca un código QR. Al escanearlo, el móvil se convierte en el rack de control y la pantalla queda solo con el show. Desde el móvil se manejan AUTO, TAP, estilo nuevo, los modos CHILL, NORMAL, HARD y SORPRÉNDEME, MilkDrop, cada capa con su fader, el MASTER, BLACKOUT, FREEZE y las escenas. Si el móvil se desconecta, el panel vuelve a la pantalla.

## Cambios de la v13.8

- **MilkDrop en la capa ESTILO:** 100 presets clásicos de MilkDrop (Butterchurn, licencia MIT) que reaccionan a la música. Se encienden en Estilo › MilkDrop, con ◀ ▶ para cambiar de preset. Con AUTO o los cambios por pulsos saltan solos, sin repetir. Se cargan solo al encenderlos y funcionan sin internet.

## Cambios de la v13.7

- **Bloque de audio nuevo:** una sola aguja VU con el nivel general y, a su lado, un medidor de LED grandes de 16 bandas con picos. Se quitan la segunda aguja y las barras de colores repetidas de la pestaña de audio.
- **Columna derecha sin cortes en pantallas bajas:** a 1366×768 y 1280×720 ya se ve entero el botón TAP.

## Cambios de la v13.6

- **Mezclador:** el botón de ajustes de cada capa pasa a ser una rueda ⚙️, y la rueda y el candado son ahora teclas cuadradas.

## Cambios de la v13.5

- **BPM fiable:** el tempo se calcula por autocorrelación de los ataques (de 70 a 180 BPM), con suavizado y comprobación de medio y doble tempo. En las pruebas acierta con un margen de ±1 BPM.
- **Arranque listo para la fiesta:** la primera vez que se abre, se encienden ESTILO aleatorio, FONDOS aleatorios, MEDIA con la lista VJ LOOPS (aleatoria y sin repetir) y TEXTO con cinco frases de fiesta en orden aleatorio. Lo que cambies después se respeta.
- **Frases en orden aleatorio:** opción nueva en la capa TEXTO.
- **Mezclador con más recorrido:** en ordenador y TV, cada fader ocupa todo el ancho de su tira y los botones pasan arriba (de 74 a 127 px a 1366×768, de 113 a 181 px a 1920×1080).

## Cambios de la v13.4
- **Las formas vuelven a moverse con la música de una pestaña (Spotify, YouTube…).** Con música muy comprimida y a todo volumen digital, el analizador se quedaba clavado arriba y efectos como el vinilo tenían todos los radios iguales y quietos.
  - Ahora el analizador tiene margen hasta -10 dB.
  - Con el autonivel puesto, cada banda se mide contra su propio suelo y su propio pico recientes, así que lo que mueve las formas es lo que cambia: bombo, caja y voces.
  - En una prueba con un tema muy comprimido, los graves estaban al máximo el 77 % del tiempo; ahora, el 11 %, y se mueven de 0 a 1.

## Cambios de la v13.3
- **Icono de la app instalada:** ficha oscura a sangre con el isotipo todo lo grande que cabe sin que el móvil lo recorte (del 80 al 85 % del lado; en la versión recortable de Android, lo que cabe en su círculo seguro).

## Cambios de la v13.2
- **Icono de pestaña:** el isotipo solo, sin placa de fondo, con su color y ocupando toda la extensión (un píxel de margen a 32 px).

## Cambios de la v13.1
- **Icono de pestaña y de app:** vuelve el isotipo original con su color. Se retira el icono en estilo de placa de noviembre.

## Cambios de la v12.9
- **Accesos directos** al final de la ventana de ayuda e información: la dirección de VJSHOW (`vjshow.mediaservi.com`) con su nombre (se abre al tocarlo), la dirección escrita entera y un botón **Copiar**. En español, inglés y catalán.
- Caché nueva del modo feria (`vjshow-feria-v12.9`).

## Cambios de la v12.8

Pensada para todos los niveles: quien monta una fiesta en casa debe poder usarla sin aprender nada, y un VJ profesional debe tener a mano el tempo, las escenas y el MIDI. No se ha quitado ninguna función de la v12.7.

**Arreglos**
- **Efectos de cámara** (Contenido › Directo): «ASCII y espejo geométrico», «Esqueleto de partículas neón (manos)» y «Pincel de mirada (rostro)» ya se dibujan en la salida. Antes se elegían pero no se veían.
- **Grabación**: graba lo mismo que ve el público: el vídeo local de Media, el color global, el logo, la viñeta, el MASTER y el BLACKOUT. Con la salida avanzada graba la salida completa. Los vídeos en línea de Media no se pueden grabar (el navegador no lo permite) y la app avisa.
- **Color global con la salida avanzada**: también llega a las SCREEN abiertas en otras ventanas.
- **TAP tempo exacto**: cuenta la hora real de cada toque (ratón, dedo, tecla T o nota MIDI), usa hasta 8 toques y se reinicia tras 2 s sin tocar. Tocar a 128 BPM da 128. El primer toque marca el «1» del compás.
- **Un solo AUTO**: el antiguo MODO AUTO y el AUTOBOT ya no funcionan a la vez (ver AUTO de 3 niveles).
- **Textos enteros**: las ayudas largas ya no se cortan con «…», los rótulos nunca parten una palabra y los desplegables muestran su opción entera.

**Salidas y pantallas**
- **Duplicar de serie**: con 2 o más pantallas en «Mezcla», cada una recibe la imagen entera (en SIMPLE siempre; en PRO es el comportamiento de serie y se puede elegir Lienzo único, Clonado parcial o Individual). El lienzo sigue al nº de pantallas y al comportamiento.
- **Ajuste por pantalla**: en Salida › Mapeo la máscara, el recorte y la corrección se aplican solo a la pantalla elegida («Ajuste individual» de serie), con un aviso de a qué se aplica. Una máscara de imagen sin imagen ya no deja una pantalla en negro.
- **Pantallas en «Capas»**: ofrecen también **Media** y **Logo**, y obedecen **BLACKOUT** y **MASTER** como las demás.
- **Todo vuelve tras una recarga o un corte**: la salida avanzada (warping, máscara PNG, edge blending, corrección), los vídeos de «Mis vídeos» (se guardan en el equipo) y las ventanas SCREEN que siguen abiertas, que se vuelven a enganchar solas.
- **SIMPLE**: tocar una SCREEN del mapa abre su ventana a la primera.

**Tempo y audio**
- **TEMPO siempre a mano** (panel AUDIO; en el móvil, en Show › Control): TAP, 4 testigos de compás y, en PRO, «1» (resync), nudge − / +, ×2 y ÷2.
- **Reloj MIDI de verdad**: BPM con decimales, fase bloqueada a los ticks (24 por pulso), START pone el «1», STOP y CONTINUE, y un hueco del reloj no inventa un BPM. Con reloj manda el reloj: el BPM del audio y el TAP no le pelean la fase.
- **AUTO, drops y cue list anclados al compás**: las frases del AUTO caen cada 16 pulsos (8 en LOCO), el drop fija el «1» y la cue list en compases ya no deriva; su GO entra en el siguiente compás.
- **Drops**: el detector separa el BREAK del BUILD-UP, compara con el nivel del groove (sin el autonivel) y espera a que vuelvan los graves con continuidad, así que un riser o un redoble ya no disparan un drop falso. Botón **DROP** (PRO, Modo de SHOW), tecla D y destino MIDI para dispararlo a mano.
- **Entrada y reactividad** (Efectos › Audio): entrada elegible, testigo de señal, autonivel y Reactividad. Un silencio entre canciones se muestra como «Esperando música…», sin alarma; «sin señal» solo si no ha sonado nada en un rato.
- Si el micrófono estaba encendido y el permiso ya está concedido, vuelve solo al abrir la app.
- Las **bandas de audio** (graves, medios, agudos, energia, golpe) sirven como origen en las Reglas de modulación, y los **LFO** pueden ir en pulsos. Destinos nuevos: tono del color, glitch, Reactividad y opacidad del logo.

**Automático, capas y escenas**
- **AUTO de 3 niveles**: SUAVE, ANIMADO y LOCO. **No viene encendido** al abrir por primera vez. Lanzar una escena lo pone en pausa (lo dice el rótulo).
- **Candado por capa** (🔒 en cada tira del mezclador). Un **texto propio** queda encendido y con candado al escribirlo: ni el AUTO ni los modos lo apagan.
- **Capa LOGO** (Contenido › Logo, tecla F8): PNG o SVG, siempre delante, 9 posiciones, tamaño, opacidad, margen y latido. Si cae sobre la franja del texto, se aparta para no taparlo.
- **8 pads de escena** con nombre (también en SIMPLE) y miniatura. Toca para lanzar; mantén pulsado para guardar (se confirma con un destello). Con un nombre escrito, Intro renombra la escena activa. En PRO: **ENTRAR EN**, **transición** y **duración en pulsos**.
- **Las escenas guardan también el texto y el clip de Media** que sonaba, y eligen qué más guardan (audio y salida solo si se marcan).
- **Cue list**: nombres de escena, orden (▲), duración en segundos o compases, fundido cruzado sin pasar por negro y opción de avanzar en cada drop (al corte).
- **Deshacer y Rehacer** (↶ o Ctrl+Z; Ctrl+Y o Ctrl+Mayús+Z): cada cambio a mano también es un paso, así que deshacer no se come los ajustes manuales.
- **Secuencia de 16 pasos** (PRO, Show › Control).
- **Mis vídeos**: el clip que suena queda marcado y se puede **repetir el vídeo** en bucle.

**MIDI**
- **MIDI LEARN** (PRO, Show › Entradas; en SIMPLE, Show › Sala › Controlador MIDI): faders, ON de capa, MASTER, BLACKOUT, FREEZE, pads, TAP, «1», GO, niveles del AUTO y ahora también modos, SORPRÉNDEME, REC, DROP, nudge, ×2 ÷2, Deshacer, Tono del color, Entrar en, Transición y Duración.
- Lo aprendido guarda el **canal**; las notas disparan con **cualquier velocidad** y BLACKOUT o FREEZE se encienden y apagan con la misma nota. Los faders tienen **recogida suave** (no saltan hasta cruzar el valor de la app).
- **Sin reglas de fábrica**: las Reglas de modulación vienen vacías y las notas 36-41 ya no tocan capas si no se asignan.
- **LED de vuelta** para todo lo asignado a notas (escenas, capas, BLACKOUT, FREEZE, AUTO, REC), en su canal. Aviso al conectar y al desconectar el controlador, con su nombre.
- El rack **no se oculta** mientras se usa el controlador, durante MIDI LEARN o grabando, y al volver sigue en la pestaña donde estaba. La placa de MIDI LEARN va abajo para no tapar la cabecera.

**Fiesta, operador e instalación**
- **Asistente FIESTA** (★ FIESTA; en el móvil la app abre en Show › Control, con el asistente a la vista): ① de dónde suena la música, con palabras de casa y la opción elegida marcada; ② **foto o logo** con tamaño Pequeña · Mediana · Grande y el texto en pantalla; ③ SUAVE · ANIMADO · LOCO (ANIMADO de serie), «sin vídeos de internet» (pueden traer anuncios: el AUTO no los enciende en la fiesta) y bloquear con PIN. **EMPEZAR SHOW** pone la pantalla completa de verdad y explica cómo volver al menú.
- **■ TERMINAR FIESTA** (columna del flujo y Show › Control): apaga el AUTO y el micro y deja la pantalla en negro con un fundido.
- **Un solo «FIESTA»**: el nivel del medio del AUTO se llama ANIMADO.
- **Modo OPERADOR e INSTALACIÓN**: el **PIN es obligatorio** al entrar a mano (se crea en el momento), se guarda cifrado y **no viaja** en el archivo de show; 5 intentos fallidos imponen una espera creciente. Sin PIN, Esc ya no saca del modo: hay que mantener 3 s la esquina. El modo **sobrevive a una recarga**. La barra del operador se recoge sola a los 6 s y deja la imagen libre; un punto discreto indica el estado del audio.
- **Luces DMX**: siguen al BLACKOUT y al MASTER de la imagen.
- **Máscara desde imagen** (PRO, Salida › Mapeo), con invertir y difuminado.
- **Show › Sala**: operador e instalación, grabación y menú, rendimiento, archivo de show, mis archivos y controlador MIDI (SIMPLE).

**Interfaz**: todo lo nuevo en español, inglés y catalán, con RESTABLECER donde hay ajustes, estados ON/OFF inequívocos y la estética del rack. Sin scroll en escritorio ni TV y sin textos ni desplegables cortados (comprobado a 1920×1080, 1536×856, 1280×800, 960×540, 390×844 y 844×390, en SIMPLE y PRO).

**Siguiente fase** (no incluido en esta versión)
- Varias superficies por salida y editor de esquinas sobre la propia imagen; resolución propia por salida y malla de más puntos.
- Platinas A/B en Media con crossfader, una segunda capa de vídeo propio y rejilla de clips en bancos con disparo por nota MIDI; clips con entrada y salida y lanzamiento a compás.
- Luces que siguen el vídeo (pixel mapping) y escenas de luces dentro de las escenas.
- **Plantilla Boda** en el asistente (nombres y fecha, fotos, escenas ENTRADA · BAILE · FIESTA y operador) y **pase de fotos** a pantalla completa para entradas y discursos.
- Operador «camarero» con menos teclas y panel de sala en el móvil por QR; programación por horario.
- Mando de emergencia en el móvil horizontal (BLACKOUT y 8 pads sin desplazar) y cabecera de SIMPLE con palabras.
- Grabación con resolución propia (1080p o vertical) y contador.
- Sincronía de tempo por red, plantillas de controlador y exportar el mapa MIDI.
- Cámara como sensor, feedback de imagen y paletas reactivas; efectos de manos y rostro sin conexión.

### v12.7

- **Luces DMX (beta), fase 1** · pestaña nueva en **Show › Luces**: VJSHOW controla focos DMX desde el propio navegador, sin instalar nada.
  - **Salida DMX por USB** con interfaces tipo DMX USB Pro y compatibles u Open DMX (Chrome o Edge en un ordenador; usa la Web Serial API). Un universo de 512 canales, unos 30 envíos por segundo. Al desconectar, las luces se apagan.
  - **Patch guiado en tres pasos** (conecta la interfaz, añade tus aparatos, pruébalos), con ayuda paso a paso para quien empieza: tipos de foco genéricos (RGB, RGBW, con regulador, con estrobo, RGBWA + UV, regulador, estrobo, máquina de humo y canales sueltos), direcciones que se reparten solas y aviso si dos aparatos comparten canales.
  - **Prueba de cada aparato**: color, regulador, canal a canal, IDENTIFICAR (parpadea), APAGÓN y TODO A TOPE para comprobar el cableado.
  - **Importa de QLC+** (qlcplus.org, Apache 2.0): definiciones de aparatos (.qxf, con sus modos) y el patch del primer universo de un proyecto (.qxw).
  - Interfaz en español, inglés y catalán; RESTABLECER en cada tarjeta. La salida se ha comprobado con una interfaz simulada: falta probarla con interfaces reales, por eso lleva la etiqueta BETA.
  - Próximas fases: escenas y luces que siguen la música, movimientos y matrices, consola de botones, línea de tiempo, MIDI y OSC, Art-Net y sACN.

### v12.6
- **Sin caché** (pedido por Josep, 18-11-2026): las páginas llevan las etiquetas equivalentes a `Cache-Control: no-cache, no-store, must-revalidate` y el service worker pide siempre al servidor lo de la propia app, revalidando, sin pasar por la copia del navegador. Sin conexión sigue funcionando con la copia guardada.

### v12.5

Repaso completo en el móvil en vertical (360, 390 y 412 px de ancho; español, inglés y catalán):

- **Idioma:** el menú de idiomas cabe entero en la pantalla del móvil (antes se salía por la izquierda y en móviles pequeños no se podía elegir).
- **Mezclador:** en el móvil, las capas van en dos columnas con su nombre entero (también «BACKGROUNDS» u «OBJECTES»), y el fader de MASTER tiene todo el ancho. Si un rótulo no cabe, la letra se reduce, sin cortarse.
- **Botones más fáciles de tocar:** RESTABLECER, subpestañas, botones de capa, 🎛, ↺ y ▲ ▼ miden al menos unos 32 px en las pantallas táctiles.
- **Letra legible:** «EN USO», los contadores de las listas, los rótulos de ORDEN y los nombres de las tipografías ya no bajan de 10 px.
- **Flechas del pie:** se llaman «Paso anterior» y «Paso siguiente», y se apagan al principio y al final.
- **SIMPLE y PRO:** también se cambia el modo tocando las palabras, no solo el interruptor.
- **Estilo activo:** siempre marcado, también cuando lo cambia el modo automático.
- **Lo oculto, oculto:** el botón AÑADIR de OBJETOS y la lista cerrada de tipografías ya no se ven cuando no tocan. Los apartados que se despliegan («Trayectoria (X/Y %)»…) llevan su flecha.
- **Avisos que faltaban:**
  - QR de DIRECTO sin conexión;
  - la página del móvil que envía la cámara: ya no se queda en «Conectando…» y explica si no hay cámara o permiso;
  - red (WebSocket) que no conecta;
  - WHEP sin dirección;
  - audio por URL que no carga (ya no pone «EN VIVO» si no suena nada).
- **Mensajes para el móvil:** en las pantallas táctiles ya no se habla de teclas. Por ejemplo, «Toca el botón naranja para ir al directo» o «Toca la pantalla para volver al rack».
- **Modo feria:** el botón dice «✓ Listo para usar sin internet» al acabar, porque la ventana de ayuda tapaba el visor.
- **Traducciones:** las reglas de modulación («Aprender», «Velocidad»), «Sin cámara conectada» y el aviso de la ventana de salida ya salen en inglés y en catalán. Textos de ayuda de los campos más cortos, para que se lean enteros.
- **Listas:** al renombrar se pregunta por el «nuevo nombre», y el nombre no pasa de 40 caracteres.
- **Sin errores en la consola:**
  - `media-manifest.json` ya lista las imágenes de `fondos/`, `gente/` y `objetos/`, así que no se prueban decenas de nombres que no existen. Al añadir imágenes hay que apuntarlas también ahí; se hace en cada REFRESH.
  - VJSHOW ya no pide los sonidos de los juegos, que viven en MSGAME.

### v12.4

- **Móvil en vertical, sin nada a medias.** La pantalla de ajustes (SALIDA, CONTENIDO, EFECTOS y SHOW) ya no se queda en una rendija cuando en PRO se juntan la cabecera, las subpestañas y el mezclador de siete capas. Ahora tiene un alto mínimo cómodo, más o menos la mitad de la pantalla, y si con todo no cabe, el rack se recorre hacia abajo hasta el mezclador. Por ejemplo, en CONTENIDO → MEDIA se ve entera la fila «Nombre de la nueva lista · CREAR».
- Mientras queda contenido por debajo, la pantalla de ajustes se difumina abajo: así se ve que sigue y no parece cortada.
- El contador de pasos se lee entero («2/4 · Contenido»): en el móvil el paginador, que no se usa, ya no le quita sitio.
- En móviles estrechos, BLACKOUT y FREEZE bajan a su propia fila y el fader de MASTER recupera su recorrido.

### v12.3

- **Línea de crédito nueva**, la misma que en SCREENS, SYSTEMS y ADPOSTER: «VJSHOW v12.3 2026 forma parte del proyecto AVHUB ideado por el fundador de mediaservi.com», en español, inglés y catalán. Si el navegador o el panel guardaban la frase anterior, se cambia sola por la nueva; la dirección «…/#aviso» abre el aviso legal.

### v12.2

- Logo nuevo de MSGAME: «MS» en dos fichas moradas con la misma letra que GAME y sombra verde, en el botón que abre MSGAME y en la familia de apps.

### v12.1

- Logo de MSGAME con la calavera nueva (el ojo derecho es una cruceta de mando, como si guiñara) en el botón que abre MSGAME y en la familia de apps.

### v12.0

- **VJSHOW y MSGAME son ya dos apps independientes.** Cada una tiene su código fuente en su repositorio y su propia numeración; el `index.html` de MSGAME deja de generarse a partir de este.
- **Los juegos viven solo en MSGAME.** De este repositorio salen las carpetas `juegos/`, `borradores/` y `packs/`, y la música de los juegos (`sonidos/ingame_*` y `menu_gamesystem`): la descarga pasa de unos 46 MB a unos 8,5 MB. Del código salen el videoclub en 3D (la home de MSGAME) y la página del móvil como mando.
- Los enlaces de mando, de reto y de cartucho (`?pad=`, `?reto=`, `?juego=`) que lleguen a VJSHOW se abren en MSGAME, igual que el botón «mediaservi GAME SYSTEM» del rack.
- En VJSHOW no cambia nada a la vista: los cuatro pasos, la sala inmersiva, las capas, el modo feria y la copia sin conexión siguen igual.
- **Pendiente (segunda fase):** el motor de los juegos sigue dentro de `index.html`, sin uso, porque comparte con VJSHOW los sonidos de la interfaz y sus ajustes. Se retirará cuando ese módulo de sonido esté separado.

### v11.8 (última versión con el código compartido con MSGAME)

- **KRAZYGOLF · modo KRAZY en 3D**, a la altura del clásico: cada hoyo es un rincón de casa modelado entero. La encimera (mantel de cuadros, terrones de azúcar, tostadora con sus tostadas, harina derramada, taza, aceitera, frutero, salero), el despacho (vade, libros, teclado con teclas, ventilador de sobremesa que gira, monitor, flexo, lápices) y el salón (alfombra con flecos, piezas de construcción, puf, robot aspirador, sofá, lámpara y planta). Las pelotas absurdas también son 3D: huevo, cubito de hielo translúcido, albóndiga, saltarina que bota y pelota de playa.
- **KRAZYGOLF · modo nuevo SIMULATOR**: simulador de golf como los de sala, visto desde detrás de la bola. Campo propio e inventado, **AVHUB Golf Links & Park**, de 9 hoyos con trazado de ida y vuelta: sale de la casa club por el parque (arbolado, lagos, un río con puente), llega a la costa (dunas, búnkeres de olla, hierba alta, viento, faro y mar) y vuelve a la casa club. Recorrido corto de 3 hoyos o completo de 9 (par 36).
  - Terreno con relieve, calles segadas a franjas, greens, antegreens, rough, arena y agua; cada suelo frena y penaliza distinto. Nueve palos (del driver al putter) con recomendación automática, viento, efecto, bote y rodadura, agua y fuera de límites con penalización, putt dado a menos de un metro.
  - Pantalla de simulador: panel de datos (distancia al hoyo, palo, alcance, lie, viento), plano del hoyo, marca de caída, traza del vuelo y datos del golpe (vuelo, total, velocidad de bola, altura, desvío).
  - **Logo de AVHUB** en la casa club, las banderas, las vallas de detrás de cada green, el cartel de cada salida, la caseta y el faro.
- **WONDERWALK en 3D**: el paseo ya no es un dibujo plano. Sendero con relieve, árboles, flores, farolas, río con puente de madera y castillo; luz que pasa del atardecer a la noche con estrellas, luna y la punta de la varita iluminando; bosque con niebla; sombras. Piedras, arbustos, troncos, zarzas, ladrones y caminantes son modelos 3D. La lista, la mochila y las fichas siguen encima, más grandes en móvil vertical.
- **Funciones de móvil en los dos juegos**: ya son juegos de MSGAME como los demás (turnos, marcador final y récords).
  - WONDERWALK: el móvil es la varita; se apunta y se pulsa «Tocar».
  - KRAZYGOLF (KRAZY y CLÁSICO): se mantiene el botón, se apunta hacia donde se quiere tirar (más lejos, más fuerte) y se suelta.
  - SIMULATOR: el móvil es el palo. Se apunta, se mantiene el botón, se balancea y se suelta; el giro de muñeca da efecto y ◀ ▶ cambian de palo. Sin móvil: mantener pulsado y soltar en la marca, o deslizar hacia arriba.
- Dejan de llevar el rótulo de «borrador».

### v11.7

- **Continuidad del equipo**: el menú del juego ya no usa una tele, una consola y un cartucho dibujados. Se muestra sobre **los mismos de la sala 3D** (la cámara solo se acerca), con la lámpara de lava, la caja del juego en la mesa y el cartucho metido en la consola. En móvil se ve la tele en primer plano para que la letra no quede pequeña.
- **Menú nuevo dentro de la pantalla**: la carátula original a la izquierda; a la derecha el logo de MSGAME y las opciones en lista; y al pie **dos filas fijas de botones de servicio**: JUGAR, EXPULSAR, RESTABLECER, VOLVER / JUGADORES, RÉCORDS, MÚSICA, SONIDOS (los dos últimos con piloto de encendido).
- **La caja se abre en primer plano**: Mevi la sostiene delante, centrada y de frente, con una mano a cada lado, simétricas; la abre como un libro y saca el cartucho. Manos, caja y cartucho se pintan en una capa por delante de la sala, así que los brazos no pueden mezclarse con la tele ni con nada de la mesa. El cartucho se mete en la consola en un plano de frente.
- **La caja queda en la mesa de una forma distinta cada vez** (cerrada, entreabierta, de par en par, de lado…), siempre en el hueco libre.
- **Al expulsar, el cartucho y la caja se evaporan en píxeles** con los colores de su carátula, de arriba abajo.
- **SHATEKI con premios de verdad**, como LA FORTUNA: en la ficha del juego se escriben los premios y cuántos hay de cada uno (0 = sin límite); cada unidad sale en las gradas como una **caja dorada con lazo** y quien la tira del estante se la lleva (se descuenta de las existencias y queda apuntado a su nombre). En pantalla: lista de premios, entregados y QR para unirse con el móvil. Varios jugadores juegan por turnos de 7 corchos.
  - Las cajas de los productos de AVHUB van todas en **gris antracita**; los dulces de colores, las latas y los gatos son relleno.
  - Miras a tamaño real: alza con muesca y punto de mira en cuña del mismo metal.
- Si el aparato va lento y se salta planos de la secuencia, el final es siempre el mismo: cartucho en la ranura y caja en la mesa.
- El logo de MSGAME se pide con una dirección nueva para que nadie siga viendo el antiguo desde la copia guardada.

### v11.6

- **Juego nuevo: SHATEKI · galería de tiro de Osaka**, con su cartucho y su carátula. Caseta de feria japonesa en 3D: gradas rojas llenas de premios (cajas con las marcas de mediaservi, dulces, latas, gatos de la suerte y los tres dorados del altarcillo), rótulos de caligrafía y bombillas.
  - Se dispara con un **rifle de corchos visto por sus miras, sin cruceta**: el alza es una pletina con muesca y el punto de mira se ve dentro. El pulso tiembla un poco y, si el punto de mira se va a un lado de la muesca, el corcho se va hacia ese lado.
  - **7 corchos por ronda. El premio solo cuenta si cae del estante**: las cajas pequeñas vuelcan con un corcho bien dado arriba; las grandes, las latas y los gatos hay que empujarlos a base de impactos hasta el borde. El corcho cae un poco por el camino.
  - Se juega con el **móvil como rifle** (igual que PUNTERÍA), con el ratón, o con el dedo (un toque apunta y otro dispara). `?juego=shateki` lo abre directamente.

### v11.5

- **Dos cartuchos nuevos en la estantería, con su carátula**: **WONDERWALK** (el camino al castillo) y **KRAZYGOLF** (minigolf gamberro). Siguen en desarrollo: se abren a pantalla completa desde su cartucho y se juegan con el dedo o el ratón; aún no usan el móvil como mando. `?juego=wonderwalk` y `?juego=krazygolf` los abren directamente.
- **WONDERWALK**: el camino ya no es recto, serpentea por prado, bosque y colinas con río y puente; los objetos de la lista están escondidos detrás de piedras, arbustos y troncos (hay que tocar el escondite para mirar), hay zarzas que cortan el paso y ladrones que te roban un objeto si no los espantas.
- **KRAZYGOLF**: la línea de apuntado es gruesa, a rayas en movimiento y acaba en punta de flecha hacia donde saldrá la bola; el modo CLÁSICO se juega en un campo de minigolf en 3D con su jardín (pinos, setos, estanque, valla, farolas y molino).

### v11.4

- **La caja del juego, de pie y con dos manos**: una mano la sujeta y la otra abre la carátula como un libro y saca el cartucho. La caja queda de pie en la mesa, entreabierta y con la carátula a la vista, sin tocar el teléfono ni la consola.
- **Logo nuevo a color** en la consola (sala y menú) y en la etiqueta del cartucho, donde antes iba grabado a una tinta y no se reconocía.
- **ZOMBIELAND**: vuelve a sonar su música de siempre (la del paquete nuevo se ha quitado), los gruñidos suenan solo de vez en cuando y el fondo lleva bancos de humo verde y lila a la deriva.

### v11.3

- **Continuidad de marca**: la cabecera del menú de cada juego lleva el mismo rótulo que su carátula (misma letra, mismos colores, título y variante), en grande, en lugar del texto genérico.
- **Borradores de los juegos nuevos** en `borradores/`: WONDERWALK (paseo hasta el castillo con la lista de objetos) y KRAZYGOLF (tres hoyos, modos KRAZY y CLÁSICO, narrador). Se juegan con el ratón o con el dedo; aún no usan el móvil como mando ni están en la consola.
- `?juego=<variante>` abre directamente cualquier cartucho (zombieland, halloween, fortuna, basket…).
- **Continuidad de la sala**: el fondo de la pantalla del cartucho es una foto de la propia sala tomada en ese momento, con la misma mesa y lo que hay encima (casete, mando, lata, teléfono, caja del juego), en lugar de una imagen aparte.
- **La tapa de la caja** queda levantada al abrirla (antes se tumbaba y se metía en la consola y en la tele).
- **Un cartucho, una variante**: al abrir un cartucho la pantalla ya no ofrece las demás variantes del juego, se abra como se abra.
- ZOMBIELAND alterna su música nueva con la de siempre, una partida con cada una.

### v11.1

- **PUNTERÍA · ZOMBIELAND con recursos propios (piloto)**: los emojis dejan paso a personajes dibujados y animados (dos zombis, hombre lobo, esqueleto, murciélago, rata y un pastor alemán al que no hay que disparar); disparos, recarga, gruñidos y muertes grabados, con varias tomas al azar; y banda sonora propia que entra con su introducción, enlaza con el bucle y cierra con un final (o con el tema de récord). Todo en `packs/zombieland/` (2,2 MB), con sus autores en `CREDITOS.md`. Si un archivo falta, el juego usa lo de antes.
- **Enlace directo**: `?juego=zombieland` carga ese cartucho al abrir.

### v11.0

- **Logo definitivo de MSGAME**: la calavera-cartucho magenta de siempre; «MS» dibujada a mano, angulosa y en 3D, con degradado morado y filete verde; y «GAME» con cada letra calada en su ficha magenta con proporción de carátula, inclinada, con filete verde debajo y la «A» y la «E» un poco más altas. La «S» pisa ligeramente la ficha de la «G». Sustituye al anterior en cabecera, sala, monitor, consola, carátulas y móvil.

### v10.9

- **Logo nuevo de MSGAME**: el cartucho-calavera sigue en magenta y la palabra «msgame» pasa a leerse como una sola, con un degradado vertical de magenta (arriba) a azul (abajo). Aplicado en todos los sitios donde sale el logo: cabecera, sala, consola, carátulas y móvil.

### v10.8

- **MSGAME · carátula de LA FORTUNA**: rótulo en rojo terciopelo (canto granate con filete dorado fino) para que las bombillas amarillas contrasten y se vean mejor.

### v10.7

- **MSGAME · carátula de LA FORTUNA**: las bombillas del rótulo, más marcadas y con más brillo amarillo, de feria (casquillo oscuro, resplandor y filamento claro), sin tapar el rojo de la letra.

### v10.6

- Carátulas definitivas de los cartuchos de la sala de MSGAME y continuidad de su consola. En VJSHOW no cambia nada a la vista.

### Sigue de la v10.5

- Esta versión cambia las carátulas de los cartuchos de la sala de MSGAME (títulos, variantes y fondos nuevos). En VJSHOW no cambia nada a la vista.

### Sigue de la v10.4

- **Espadas, sables y bates más finos (PALOTERAPIA).** La hoja sigue al móvil con menos de la mitad de retraso y responde igual en una tele lenta que en un ordenador rápido. Ahora cuenta la velocidad de la hoja y no solo la del puño: un giro de muñeca también corta (antes no cortaba nada). El barrido entre una imagen y la siguiente ya no se salta objetos, y el margen de corte es algo más generoso. Quieto, sigue sin cortar.
- **Sin latigazos al girar la muñeca.** Si el móvil se tumbaba más de 90°, la espada saltaba de golpe al lado contrario; ahora se queda tumbada de ese lado.
- El resto de cambios de esta versión son de la sala de MSGAME (teléfono rojo en la mesa, brazo y moqueta en la secuencia del cartucho); en VJSHOW no cambia nada más.

### Sigue de la v10.3

- **Calibrar el mando, sin pulsar nada.** Se apunta el borde superior del móvil al centro de la pantalla; sale una cuenta atrás de 3 segundos y el mando se calibra solo en cuanto el móvil está quieto. Después, la bola verde sigue al móvil unos segundos para comprobar que ha quedado bien. Antes había que pulsar un botón, y al pulsarlo (y al mirar el móvil para encontrarlo) se movía justo lo que se estaba midiendo; además, durante el calibrado se veía una bola con el ajuste anterior, que despistaba.
- **El calibrado sale solo** cada vez que un móvil se conecta, si no hay una partida en marcha. Durante el juego, ⊙ Centrar corrige el centro al momento.
- **El mando del móvil, en una pantalla fija.** Ya no se desplaza: arriba, el estado; en el centro, solo los botones del momento; abajo, tres páginas (MANDO, JUEGOS y AJUSTES). Cabe en cualquier móvil, de pie o tumbado, y ningún texto se corta.
- **Cruceta con OK.** Sin partida, el móvil es el mando a distancia de la pantalla: las flechas mueven la selección y OK la pulsa (cartuchos, menús, las iniciales del récord). Con partida, solo salen los mandos de ese juego, más Pausa, Centrar y Salir.
- **Teclas con relieve y clic.** Los botones del móvil se hunden al tocarlos y suenan en el propio móvil (se puede quitar en AJUSTES).
- **Corregido:** al calibrar ya no se hereda un eje invertido de un calibrado fino anterior.

### Sigue de la v10.2

- **Botón «Instalar».** En la cabecera, junto al aviso de fallos, hay un botón nuevo para instalar VJSHOW en el dispositivo como una aplicación más: se abre en su propia ventana, con su icono, y funciona sin conexión con lo que ya se haya usado. Es el mismo botón en toda la familia AVHUB. Donde el navegador no ofrece la instalación directa, el botón explica cómo hacerlo a mano («Añadir a pantalla de inicio»).
- **«Guardar todo para usarla sin internet»**, en esa misma ventana: guarda de una vez toda la app (es el «modo feria» de siempre, ahora más a mano). Y desde la primera visita se guarda ya todo lo que se ha cargado.
- La ventana de instalar se maneja también con el teclado y con el mando de la tele (flechas, OK y atrás), sin que se muevan los controles de debajo.
- La copia sin conexión es la de siempre (el «modo feria»): la app, las imágenes, los tipos y las librerías. Los vídeos en línea, los efectos de cámara y el enlace del mando siguen necesitando internet.
- No cambia nada más del aspecto ni del funcionamiento.

### Sigue de la v10.1

- **Calibrar el mando, en un solo paso:** se apunta al centro de la pantalla y se pulsa Calibrar. Vale igual para un portátil que para una pantalla gigante. El calibrado fino de tres pasos (centro y dos esquinas) sigue disponible con Mayús+C en el teclado de la pantalla.
- **Corregido:** la segunda pulsación seguida de un mismo botón del mando (Calibrar, Centrar, Play, Stop) se descartaba como repetida. Era la causa de que calibrar pareciera errático.

### Sigue de la v10.0

- **Los tipos del módulo de textos, también en casa.** Las 37 familias libres que usa la capa Texto se sirven desde `fuentes/txt/` (unos 660 KB en total, licencia OFL). VJSHOW ya no pide nada a Google Fonts en ningún momento.
- Solo quedan fuera, y solo cuando se usan: los efectos de cámara (MediaPipe) y el enlace del mando.

### Sigue de la v9.9

- **Librerías y tipos de letra en casa.** three.js, PeerJS, QRCode.js y Butterchurn se sirven desde `lib/`, y los tipos de letra fijos de la interfaz y de los juegos desde `fuentes/` (todos con licencia libre: ver `lib/LICENCIAS.md` y `fuentes/LICENCIAS.md`). Al abrir la app ya no se pide nada a Google Fonts, unpkg ni cdnjs.
- No cambia nada del aspecto ni del funcionamiento.

### Sigue de la v9.8

- **Aviso legal:** se añade que es un proyecto personal del autor, ajeno a su empleador, que no lo encarga, financia ni respalda.

Sigue de la v9.7:

- **Solo cambia MSGAME, que comparte código:** logo propio por juego, cartucho con la forma del isotipo y nota de edad recomendada. En VJSHOW no cambia nada.

Sigue de la v9.6:

- **PALOTERAPIA** es el nombre definitivo del juego de cortar y golpear al ritmo (antes HIT HERO).

Sigue de la v9.5:

- **Nombres propios para tres juegos:** **PALOTERAPIA** (antes HIT HERO), **PUNTERÍA** (antes SHOOT HERO) y **GRAFFER** (antes GRAFFITI). Cambian en las cajas, los cartuchos, el menú, el mando y los textos; los juegos son los mismos.

Sigue de la v9.4:

- **Sin nombres ni marcas de otros.** La descripción del juego de cortar al ritmo ya no menciona otro juego; el mensaje de compartir de LA FORTUNA habla de «prize wheel» en inglés; el efecto de texto de VJSHOW se llama «Créditos en perspectiva».
- **Rótulo SONIA con letra propia** (palo seco en cursiva, muy espaciada), grabado y hundido en el plástico del monitor.
- **Tipografía:** los títulos usan solo Audiowide, de licencia libre.
- **Música y efectos:** proceden de Pixabay, bajo su licencia de contenido.

Sigue de la v9.3:

- **Documentación legal completa:** `LEGAL.md`, `DISCLAIMER.md`, `PRIVACY.md` y `COOKIES.md` en el repositorio, enlazados desde el «Aviso legal» de la app. El aviso de la app añade que no es un proyecto técnico ni asesoramiento profesional, que la limitación de responsabilidad no alcanza a lo que la ley no permite excluir, y un apartado de privacidad y contacto.

Sigue de la v9.2:

- **Aviso legal.** Al final de la ventana de ayuda, y enlazado detrás de la línea de crédito, hay un aviso en lenguaje llano (es/en/ca): software gratuito hecho por afición, sin garantías y de uso bajo la responsabilidad de cada cual.

Sigue de la v9.1:

- **Seta roja de aviso de fallos** en la barra de botones: al pasar el cursor explica para qué es; al pulsarla puedes contarnos el fallo y adjuntar capturas.
- **MSGAME (código compartido):** menú del cartucho sin botones en pantalla, variante elegida en la cabecera, monitor sin deformar en móvil vertical, mesa en caoba oscuro y mejoras del mando (calibrado para cualquier tamaño de pantalla, sin música en el móvil).

Sigue de la v9.0:

- **Línea de crédito común** a todas las apps de la familia, con su icono; el texto se cambia desde el panel de administración.
- **ADPOSTER sustituye a NEWS** en el selector de la familia y en el letrero.
- **Mando de MSGAME (código compartido):** si la wifi no deja que el móvil y la pantalla se vean (hoteles, redes de invitados), el mando pasa solo a un enlace de reserva por internet.

Sigue de la v8.9:

- **Solo cambia MSGAME, que comparte código:** la mano coge cada cosa con el brazo saliendo siempre del mismo hombro, y ya no choca con la lámpara. En VJSHOW no cambia nada.

Sigue de la v8.8:

- **Solo cambia MSGAME, que comparte código:** el fondo pasa a ser la foto real del videoclub, difuminada. En VJSHOW no cambia nada.

Sigue de la v8.7:

- **Solo cambia MSGAME, que comparte código:** fondo nuevo, una cafetería de los 50 con suelo de damero y una gramola, difuminada. En VJSHOW no cambia nada.

Sigue de la v8.6:

- **Solo cambia MSGAME, que comparte código:** lámpara de lava luminiscente que pasa por los colores corporativos, walkman tumbado, cubo de Rubik revuelto y lata «6GO». En VJSHOW no cambia nada.

Sigue de la v8.5:

- **Solo cambió MSGAME:** suelo de damero terracota y blanco con la alfombra arcade, todos los juegos a la vista en las baldas de arriba y las cajas tapadas convertidas en decoración que no se puede elegir.

Sigue de la v8.4:

- **El rótulo LED, en reposo,** alterna la firma del pie con una invitación a las otras apps de AVHUB («Prueba también MSGAME: …») y su resumen. Los avisos y la ayuda de cada momento siguen teniendo prioridad.
- **MSGAME, que comparte código, estrena escena:** un solo fondo, estanterías a sangre llenas de juegos, el mismo monitor y la misma consola antes y después de meter el cartucho, el logo oficial grabado, y una lámpara de lava, un walkman y un cubo de Rubik sobre la mesa. En VJSHOW no cambia nada más.

Sigue de la v8.3:

- **Teclas de las otras apps, con más aire.** Hay más separación entre ellas y con el panel de testigos de debajo, y sus logos quedan alineados entre sí por la izquierda, en el centro de cada tecla.
- **El logo oficial, grabado en el chasis.** La placa del frontal lleva ahora el logo oficial de VJSHOW grabado a láser: sin tinta, solo el relieve hundido.

Sigue de la v8.2:

- **Las otras apps de AVHUB, a mano.** En la columna de pasos, debajo de «Show», aparecen en teclas algo más estrechas que los pasos, más bajas y en un gris más oscuro, con un testigo del color de cada app, los logos de SCREENS, SYSTEMS, NEWS y MSGAME, cada uno enlazado a su web. Van en tinta mate, como grabados en el frontal, y recuperan su color al pasar el cursor. Sustituyen al botón de mediaservi GAME SYSTEM: Al pulsar una tecla se enciende su testigo y, a los tres segundos, se abre esa app. MSGAME se abre desde su tecla, igual que antes. En móvil van en una línea bajo los pasos.

Sigue de la v7.9:

- **VJSHOW estrena logo:** el isotipo de la «sala inmersiva» (tres paredes en perspectiva con las barras del ritmo en la del fondo, que siguen moviéndose) en verde, y el nombre en la letra común de la familia AVHUB, con «vj» en verde. Va en la cabecera y en el icono de la app y de la pestaña.
- MSGAME, que comparte código, estrena también el suyo (el cartucho con dos estrellas, en magenta).

Sigue de la v7.8:

- **Nada cambia en VJSHOW.** Esta versión presenta a Mevi, la mascota que guía al jugador, en la home en 3D de MSGAME (msgame.mediaservi.com): un videoclub dibujado como un cómic de los 80 donde se elige el juego cogiendo su caja de la estantería. VJSHOW y MSGAME comparten el mismo código, por eso las dos webs suben de versión a la vez.

## 🤝 Contribuciones y Feedback

¡El feedback es bienvenido! Si tienes ideas para mejorar la herramienta, has encontrado un bug, o quieres añadir nuevas capas de visualización, siéntete libre de abrir un *Issue* o enviar un *Pull Request* en este repositorio.

## 📄 Licencia

Este proyecto es de código abierto y se distribuye bajo la licencia **GNU GPL v3 (General Public License version 3)**.

Esto significa que eres libre de usar, modificar y distribuir VJSHOW (incluso en eventos comerciales), siempre y cuando cualquier versión modificada que distribuyas mantenga el código abierto bajo esta misma licencia.

---
*VJSHOW v13.0 2026 es un proyecto hecho con ⚙ by [mediaservi.com](https://mediaservi.com)*

## Aviso

Software gratuito y de código abierto, hecho con pasión por un aficionado en su tiempo libre. No es un producto profesional. Se ofrece «tal cual», sin garantías de ningún tipo; los resultados son orientativos y hay que comprobarlos siempre; se usa bajo la responsabilidad de cada cual, hasta donde lo permita la ley aplicable. El aviso completo (es/en/ca) está en la propia app, en el enlace «Aviso legal» que acompaña a la línea de crédito. Licencia GPL-3.0.

Documentos legales del repositorio: [`LEGAL.md`](LEGAL.md) (aviso legal), [`DISCLAIMER.md`](DISCLAIMER.md) (garantías y responsabilidad), [`PRIVACY.md`](PRIVACY.md) (privacidad), [`COOKIES.md`](COOKIES.md) (cookies y almacenamiento local) y [`LICENSE`](LICENSE) (GPL-3.0). Sin publicidad, afiliación ni ingresos de ningún tipo.
