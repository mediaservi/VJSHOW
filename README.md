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

## Cambios de la versión actual (v19.7) · Escenas sin textos cortados

- **SHOW › Control › Escenas:** los desplegables «Entrar en», «Transición» y «Duración» se cortaban en pantallas de 1366×768 («Compá…», «Fundid…»); ahora pasan a dos columnas cuando no caben y se leen enteros.
- Caché nueva del modo feria (`vjshow-feria-v19.7`).

## Historial de cambios
Las versiones anteriores, con todos sus cambios, están en [`CHANGELOG.md`](CHANGELOG.md).

## 🤝 Contribuciones y Feedback

¡El feedback es bienvenido! Si tienes ideas para mejorar la herramienta, has encontrado un bug, o quieres añadir nuevas capas de visualización, siéntete libre de abrir un *Issue* o enviar un *Pull Request* en este repositorio.

## 📄 Licencia

Este proyecto es de código abierto y se distribuye bajo la licencia **GNU GPL v3 (General Public License version 3)**.

Esto significa que eres libre de usar, modificar y distribuir VJSHOW (incluso en eventos comerciales), siempre y cuando cualquier versión modificada que distribuyas mantenga el código abierto bajo esta misma licencia.

Las librerías y recursos de terceros (MilkDrop/Butterchurn, ISF, tipografías…) y sus licencias están en [`lib/LICENCIAS.md`](lib/LICENCIAS.md).

---
*VJSHOW v19.7 2026 es un proyecto hecho con ⚙ by [mediaservi.com](https://mediaservi.com)*

## Aviso

Software gratuito y de código abierto, hecho con pasión por un aficionado en su tiempo libre. No es un producto profesional. Se ofrece «tal cual», sin garantías de ningún tipo; los resultados son orientativos y hay que comprobarlos siempre; se usa bajo la responsabilidad de cada cual, hasta donde lo permita la ley aplicable. El aviso completo (es/en/ca) está en la propia app, en el enlace «Aviso legal» que acompaña a la línea de crédito. Licencia GPL-3.0.

Documentos legales del repositorio: [`LEGAL.md`](LEGAL.md) (aviso legal), [`DISCLAIMER.md`](DISCLAIMER.md) (garantías y responsabilidad), [`PRIVACY.md`](PRIVACY.md) (privacidad), [`COOKIES.md`](COOKIES.md) (cookies y almacenamiento local) y [`LICENSE`](LICENSE) (GPL-3.0). Sin publicidad, afiliación ni ingresos de ningún tipo.
