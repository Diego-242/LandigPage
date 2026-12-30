# Análisis complejo, desde cero

Curso interactivo en español de variable compleja, hecho a partir de las diapositivas «4. Funciones Analíticas Complejas» (297 diapositivas).

Abre `index.html` en el navegador. No necesita instalación ni internet: las fuentes y KaTeX van incluidos.

## Contenido

- 28 capítulos: números complejos, Cauchy-Riemann, exponencial y logaritmo, integrales de línea, Cauchy, series, Taylor, Laurent, residuos, integrales reales, Laplace inversa, mapeo conforme, Möbius, electrostática, Poisson y los cuadernos de Julia.
- Laboratorios donde se arrastran puntos y se escribe cualquier función.
- Ejemplos de las diapositivas paso a paso, preguntas «¿qué pasa si…?», práctica con números al azar y examen.
- Formulario, lista de erratas del PDF y laboratorio libre.

## Los cuadernos de Julia

Los capítulos 23 a 28 explican línea por línea cómo grafican los siete cuadernos de Pluto del profesor: el taller de mapeo conforme, los cuatro ejemplos de campos electrostáticos y los dos de mapeo conforme. `julia/mapeo-conforme-resuelto.jl` es el taller de introducción completo; se abre desde Pluto.

Para usar Julia y Pluto sin instalar nada, abre el repositorio en GitHub Codespaces: la carpeta `.devcontainer` instala todo y arranca Pluto en el puerto 1234.

## Página de integrales

`integrales.html` es una página aparte, sólo de integrales: 17 lecciones, un resolvedor que redacta la solución paso a paso, 60 ejercicios resueltos, asistente para elegir método, formulario y examen. Usa el mismo motor (`core.js`, `app.js` y los laboratorios) más los archivos de `js/int/` y `css/integrales.css`.

## Archivos

- `js/core.js`: aritmética compleja, lector de fórmulas, integración numérica y gráficas.
- `js/app.js`: navegación, ejemplos, preguntas, práctica y laboratorios.
- `js/labs1.js` a `labs4.js`: cada laboratorio.
- `js/cap01.js` a `cap28.js`: el texto de cada capítulo.
- `js/repaso.js`: formulario y laboratorio libre.

El progreso se guarda sólo en el navegador donde se usa.
