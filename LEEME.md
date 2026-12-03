# Sitio de Eventos Amy — catálogo multipágina

## Estructura del proyecto

```text
catalogo-multipagina/
├── inicio.html                 # Bienvenida de Eventos Amy con imagen y música
├── index.html                  # Portada, menú, contactos y catálogo
├── recuerdos.html              # Historial de celebraciones por fecha
├── bodas.html                  # Galería de bodas
├── bautizos.html               # Galería de bautizos
├── cumpleanos.html             # Galería de cumpleaños
├── promociones.html            # Galería de fiestas de promoción
├── baby-shower.html            # Galería de baby shower
├── revelacion-genero.html      # Galería de revelación de género
├── otros-eventos.html          # Galería de otros eventos
├── styles.css                  # Estilos, diseño adaptable y colores
├── galeria.js                  # Interacción de fotos y videos en galerías
├── ui-sounds.js                # Sonido breve y suave de clic para controles
├── images/                     # Portadas, logo y fotos
│   └── recuerdos/              # Fotos de eventos realizados
├── videos/
│   └── recuerdos/              # Videos de eventos realizados
├── audio/                      # Música para bienvenida y página principal
├── FUENTES-MEDIOS.md           # Créditos/licencias de medios de muestra
└── LEEME.md                    # Esta guía
```

## Cómo abrirlo en Visual Studio Code

1. Descomprime el ZIP y abre la carpeta `catalogo-multipagina` en VS Code.
2. Abre `inicio.html` en el navegador. «Conoce nuestras celebraciones» lleva al catálogo.
3. La bienvenida y la página principal tienen música separada. Los navegadores pueden bloquear la reproducción automática con sonido; si pasa, toca el control de música.
4. Los botones, filtros y enlaces principales emiten un breve sonido tipo campanita. Se genera en el navegador con `ui-sounds.js`, así que no hay que instalar ni subir un archivo de efecto.
5. El botón de tres líneas abre el menú con el historial, catálogo y ubicación. El botón «Ver ubicación» abre Google Maps.

## Dónde cambiar la presentación

- **Nombre del negocio:** ya está como **Eventos Amy**. Si después quieres modificarlo, busca `Eventos Amy` en los archivos HTML.
- **Textos de bienvenida y portada:** edita las frases de `inicio.html` y `index.html`.
- **Textos de cada categoría:** abre el HTML correspondiente y cambia `descripcion` dentro de `window.EVENTO`.
- **Logo:** reemplaza `images/logo-muestra.svg` o cambia su ruta en `inicio.html`, `index.html` y `recuerdos.html`.
- **Fondo de bienvenida:** reemplaza `images/fondo-inicio.jpg` por la foto que quieras para `inicio.html`; conserva exactamente el nombre.
- **Fondo principal:** reemplaza `images/fondo-principal.jpg` por otra foto para `index.html` y el encabezado del historial; conserva exactamente el nombre. Es un archivo distinto al de bienvenida.
- Después de cambiar una foto, guarda y recarga el navegador con **Ctrl+F5**. Los comentarios `GUÍA VERDE` de `inicio.html` y `styles.css` señalan cada fondo.
- **Música:** reemplaza `audio/musica-inicio.mp3` o `audio/musica-principal.mp3`, conservando el nombre correspondiente.
- **Sonido de clic:** `ui-sounds.js` controla el tono y volumen del efecto; la función solo suena después de una acción del visitante.
- **Contactos:** WhatsApp, TikTok y Google Maps ya están configurados. Instagram y Facebook aún tienen ejemplos (`TU_USUARIO` y `TU_PAGINA`); cámbialos por las cuentas reales.
- **Fotos del catálogo:** cambia las rutas `images/demo-*.jpg` en `index.html` y en las páginas de eventos.

## Cómo agregar recuerdos de eventos realizados

El sitio es HTML estático y no tiene un panel para subir archivos directamente desde la página. Para agregar recuerdos:

1. Copia las fotos propias a `images/recuerdos/` y los videos MP4 a `videos/recuerdos/`.
2. En `recuerdos.html`, busca «PLANTILLA PARA COPIAR Y COMPLETAR». Copia la plantilla, pégala dentro de `<section class="memory-grid">` y quita los comentarios que la rodean.
3. Cambia fecha, título, descripción y nombres/rutas de los archivos. Borra el aviso vacío cuando publiques el primer recuerdo.
4. Guarda los cambios y abre/actualiza `recuerdos.html` para revisar el resultado.

Los comentarios que empiezan con «GUÍA VERDE» están en el código; VS Code normalmente los resalta en verde. Usa Ctrl+F y busca `GUÍA VERDE` para encontrarlos.

## Publicación y QR

La carpeta se puede revisar localmente en tu computadora, pero todavía no tiene una dirección pública. Para compartirla con clientes hay que publicarla en un servicio de alojamiento web y generar el QR con la URL pública; no uses una ruta `file://`. Antes de publicar, cambia los medios de muestra por fotos/videos propios o autorizados. Revisa `FUENTES-MEDIOS.md` para los créditos de las muestras actuales.
