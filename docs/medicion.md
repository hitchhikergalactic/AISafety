# Medición con Umami

La web carga Umami en `src/layouts/Layout.astro`, y en ese mismo archivo hay un escuchador global que registra automáticamente, sin tocar cada componente, las acciones que interesan para los informes a financiadores (BlueDot Impact, Coefficient Giving). No se envía ningún dato personal, solo el tipo de acción, el destino y la página de origen.

## Eventos

| Evento | Cuándo se registra | Datos |
|---|---|---|
| `inscripcion-curso-agi` | Clic hacia el formulario de Jotform del curso | pagina, destino |
| `click-luma` | Clic hacia un evento de Luma | pagina, destino |
| `click-newsletter` | Clic hacia Substack (Semana iaS) | pagina, destino |
| `click-discord` | Clic hacia el Discord | pagina, destino |
| `click-bluedot` | Clic hacia bluedot.org | pagina, destino |
| `click-lecturas` | Clic hacia las lecturas de altruismoeficaz.net | pagina, destino |
| `click-youtube`, `click-linkedin`, `click-instagram` | Clic hacia esas redes | pagina, destino |
| `formulario-directorio` | Clic hacia el formulario de Airtable del directorio de la red | pagina, destino |
| `click-airtable` | Cualquier otro enlace a Airtable | pagina, destino |
| `abrir-formulario-alta` | Clic en un botón «¡Quiero formar parte!» (abre el formulario; el envío es `envio-formulario`) | pagina |
| `cargar-youtube`, `cargar-luma`, `cargar-airtable` | Clic para cargar un vídeo, el calendario de Luma o el directorio incrustados | pagina |
| `click-externo` | Cualquier otro enlace externo | pagina, destino |
| `contacto-email` | Clic en un enlace `mailto:` | pagina |
| `envio-formulario` | Envío de cualquier formulario de la web | tipo (`suscripcion`, `registro-evento`, `otro`), asunto, pagina |

También se registra el clic con la rueda del ratón (abrir en pestaña nueva). Lo que ocurre dentro de un vídeo, calendario o directorio ya cargado (reproducir, pausar, inscribirse en el calendario incrustado) no lo ve Umami.

Si un enlace ya lleva `data-umami-event`, el escuchador lo ignora y manda el evento propio de Umami.

Las inscripciones definitivas al curso se cuentan en Jotform; Umami mide cuánta gente llega al formulario y desde dónde.

## Convención de UTM

Todo enlace a aisafety.es que se difunda fuera de la web debe llevar estos parámetros, en minúsculas y con guiones:

| Parámetro | Uso | Ejemplos |
|---|---|---|
| `utm_source` | Dónde aparece el enlace | `linkedin`, `instagram`, `substack`, `luma`, `discord`, `bluedot`, `aisafety-mexico`, `w4ais` |
| `utm_medium` | Tipo de canal | `social`, `email`, `evento`, `socio`, `comunidad` |
| `utm_campaign` | Programa o convocatoria | `curso-agi-2027-01`, `seminario-bluedot`, `meetup-madrid-2026-12` |
| `utm_content` | Opcional, para distinguir piezas | `post-1`, `boton-cabecera`, `historia` |

Ejemplo: `https://aisafety.es/curso-estrategia-agi?utm_source=linkedin&utm_medium=social&utm_campaign=curso-agi-2027-01`

## Qué mirar para un informe

1. **Alcance**: visitantes únicos del periodo, países y fuentes de tráfico (Umami, panel del sitio).
2. **Embudo del curso**: visitantes de `/curso-estrategia-agi` (y `/en/...`) → evento `inscripcion-curso-agi` → inscripciones en Jotform.
3. **Canales**: informe de UTM en Umami, por `utm_source` y `utm_campaign`.
4. **Comunidad**: eventos `click-newsletter`, `click-discord`, `click-luma` y `envio-formulario`.
