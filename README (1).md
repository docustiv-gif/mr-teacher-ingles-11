# Mr. Teacher · Motor de práctica de inglés para grado 11

Módulo independiente de la aplicación. Tiene un banco original de 24 ejercicios y genera cuestionarios de ocho preguntas: dos por área (avisos, interacciones breves, comprensión lectora y uso del inglés), una por nivel de práctica. Cambian las preguntas seleccionadas, su orden y el de las opciones.

## Probarlo

1. Descarga el ZIP y descomprímelo. Abre `Practica_Ingles_11.html` en un navegador. No hace falta instalar nada, iniciar sesión ni conectarse a internet. En Android abre el archivo descargado desde el navegador, no desde la vista previa de Drive.
2. Prueba con `11A-07` y luego con `11A-08`. Un mismo código reproduce exactamente la misma versión con el mismo banco y motor; «Versión al azar» crea un código nuevo. No uses nombres de estudiantes ni documentos como códigos.
3. Responde las ocho preguntas y pulsa «Calificar». Verás la nota y una explicación por ejercicio.

La práctica no envía ni guarda información del estudiante. No es un examen vigilado: distintas versiones pueden compartir algunas preguntas, y el contenido y las claves son legibles dentro del HTML local. La asignación individual ayuda a reducir la copia; no la impide ni reemplaza una evaluación supervisada.

## Código

- `banco.js`: contenido original editable, con cuatro opciones por pregunta y una justificación.
- `motor.js`: valida el banco, arma una versión reproducible y califica. Funciona en navegador y en Node.js sin dependencias.
- `interfaz.html`: plantilla de la demostración local.
- `compilar.js`: ensambla el HTML autónomo.
- `pruebas.js` y `prueba-interfaz.js`: seis pruebas del motor y recorrido simulado por la interfaz.

```sh
node compilar.js
node --test pruebas.js
node prueba-interfaz.js
```

Para integrarlo en una aplicación, usa `MotorEN11.makeForm(banco, codigo)` y presenta `form.questions`. La clave se entrega por separado en `form.key`; úsala solo al calificar mediante `MotorEN11.grade(form, respuestas)`. Los índices de opciones empiezan en cero. Una evaluación de alto impacto debería guardar y aplicar las claves en un servidor, no en el navegador.

El formato de práctica toma como referencia la [guía de orientación Saber 11 del Icfes, sección Inglés](https://www.icfes.gov.co/wp-content/uploads/2026/03/17-marzo-guia-de-orientacion-saber-11-2026-2.pdf#page=63). Los ejercicios son inéditos; no cubren las siete partes de la prueba, no producen un puntaje oficial y no tienen aval del Icfes.

## Alcance y licencia

Versión inicial del módulo educativo bajo [licencia MIT](LICENSE). Solo incluye el generador, ejercicios originales, demo y pruebas. No distribuye la aplicación principal, personajes, videos, credenciales ni datos de estudiantes.

Para aportar, abre una incidencia con el identificador del ejercicio o propone una mejora con una prueba reproducible. No incluyas datos de estudiantes. No contamos aún con adopción documentada.
