# Animaciones de carga de Racafé

Cada enlace abre el recurso en su tamaño original. Los WebP conservan la transparencia y los GIF se componen sobre blanco para mantener el suavizado del sello. Las 15 animaciones duran 3 segundos y se repiten indefinidamente.

| ID | Uso | Clave en Shiny | WebP (px) | GIF (px) |
|---|---|---|---|---|
| 01 | Carga inicial | `inicio` | [128](128/loading_initial.webp) · [256](256/loading_initial.webp) · [512](512/loading_initial.webp) | [128](128/loading_initial.gif) · [256](256/loading_initial.gif) · [512](512/loading_initial.gif) |
| 02 | Carga general | `general` | [128](128/loading_general.webp) · [256](256/loading_general.webp) · [512](512/loading_general.webp) | [128](128/loading_general.gif) · [256](256/loading_general.gif) · [512](512/loading_general.gif) |
| 03 | Carga de módulo | `modulo` | [128](128/loading_module.webp) · [256](256/loading_module.webp) · [512](512/loading_module.webp) | [128](128/loading_module.gif) · [256](256/loading_module.gif) · [512](512/loading_module.gif) |
| 04 | Consultando información | `consultar` | [128](128/querying_data.webp) · [256](256/querying_data.webp) · [512](512/querying_data.webp) | [128](128/querying_data.gif) · [256](256/querying_data.gif) · [512](512/querying_data.gif) |
| 05 | Actualizando información | `actualizar` | [128](128/updating_data.webp) · [256](256/updating_data.webp) · [512](512/updating_data.webp) | [128](128/updating_data.gif) · [256](256/updating_data.gif) · [512](512/updating_data.gif) |
| 06 | Procesando información | `procesar` | [128](128/processing_data.webp) · [256](256/processing_data.webp) · [512](512/processing_data.webp) | [128](128/processing_data.gif) · [256](256/processing_data.gif) · [512](512/processing_data.gif) |
| 07 | Realizando cálculos | `calculando` | [128](128/calculating.webp) · [256](256/calculating.webp) · [512](512/calculating.webp) | [128](128/calculating.gif) · [256](256/calculating.gif) · [512](512/calculating.gif) |
| 08 | Validando información | `validar` | [128](128/validating_data.webp) · [256](256/validating_data.webp) · [512](512/validating_data.webp) | [128](128/validating_data.gif) · [256](256/validating_data.gif) · [512](512/validating_data.gif) |
| 09 | Guardando información | `guardar` | [128](128/saving_data.webp) · [256](256/saving_data.webp) · [512](512/saving_data.webp) | [128](128/saving_data.gif) · [256](256/saving_data.gif) · [512](512/saving_data.gif) |
| 10 | Cargando archivo | `cargar` | [128](128/uploading_file.webp) · [256](256/uploading_file.webp) · [512](512/uploading_file.webp) | [128](128/uploading_file.gif) · [256](256/uploading_file.gif) · [512](512/uploading_file.gif) |
| 11 | Descargando archivo | `descargar` | [128](128/downloading_file.webp) · [256](256/downloading_file.webp) · [512](512/downloading_file.webp) | [128](128/downloading_file.gif) · [256](256/downloading_file.gif) · [512](512/downloading_file.gif) |
| 12 | Generando documento | `generar` | [128](128/generating_document.webp) · [256](256/generating_document.webp) · [512](512/generating_document.webp) | [128](128/generating_document.gif) · [256](256/generating_document.gif) · [512](512/generating_document.gif) |
| 13 | Enviando correo electrónico | `enviar` | [128](128/sending_email.webp) · [256](256/sending_email.webp) · [512](512/sending_email.webp) | [128](128/sending_email.gif) · [256](256/sending_email.gif) · [512](512/sending_email.gif) |
| 14 | Ejecutando inteligencia artificial | `ia` | [128](128/executing_ai.webp) · [256](256/executing_ai.webp) · [512](512/executing_ai.webp) | [128](128/executing_ai.gif) · [256](256/executing_ai.gif) · [512](512/executing_ai.gif) |
| 15 | Sincronizando información | `sincronizar` | [128](128/synchronizing_data.webp) · [256](256/synchronizing_data.webp) · [512](512/synchronizing_data.webp) | [128](128/synchronizing_data.gif) · [256](256/synchronizing_data.gif) · [512](512/synchronizing_data.gif) |

## Uso en una aplicación

Copia el recurso a la carpeta `www` de Shiny o utiliza una URL de contenido sin procesar de GitHub. Para una versión estable, fija el identificador del commit. Ejemplo con el archivo de 128 px en `www`.

```r
shiny::tags$img(src = "synchronizing_data.webp", width = 96, height = 96, alt = "Sincronizando información")
```
