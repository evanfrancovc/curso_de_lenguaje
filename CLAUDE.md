# Curso de Lenguaje: guía para agentes

Las reglas completas están en el `CLAUDE.md` del repositorio de la página principal (`<usuario>.github.io`, del mismo dueño que este). **Léelo antes de cambiar algo.** La hoja de ruta (`HOJA_DE_RUTA.md`) y el traspaso (`docs/TRASPASO.md`) están en ese mismo repositorio.

## Lo propio de este curso

- Contenido: `palabras.js` (tildes y letras difíciles), `preguntas.js` y `preguntas-mas.js` (opción múltiple), `lecciones.js` (forma de las lecciones y enlaces), `lecciones-5p.js`, `-6p`, `-1s` y `-2s` (una lección por tema) y `lecturas.js` (lecturas propias y hojas para escribir). `ejercicios.js` arma los ejercicios, `comun/v1/avance.js` de la página principal guarda el avance e `index.html` lo muestra e imprime.
- Los niveles van de 0 a 3: 5.º y 6.º de primaria, 1.º y 2.º de secundaria.
- En `TILDES`, el `*` marca la sílaba fuerte. La explicación se calcula sola: después de un cambio, comprueba que la tilde cumple las reglas. No uses palabras que sin tilde significan otra cosa (número/numero), porque salen sin frase.
- En las preguntas, la respuesta correcta va primero y solo una opción puede ser válida. Que no sea siempre la más larga: se adivina.
- `TEMAS.md` dice qué tema viene de qué plan. Bolivia es la base; un tema de Argentina lleva `"AR"` al final de la pregunta.
- La misma semilla debe dar la misma hoja. Si agregas o cambias preguntas, avisa que las hojas ya impresas con ese número pueden cambiar.
- El avance vive en `public.progress` con `course = "lenguaje"`, y en `localStorage` con el prefijo `lenguaje:`. Si agregas un dato, agrégalo también en `juntar` y `falta` de `comun/v1/avance.js`, y prueba los seis cursos que lo usan.
- Cada lección lleva explicación con ejemplos, ejercicios resueltos, errores comunes y enlaces. Si agregas una pregunta sobre una idea nueva, explícala también en la lección. Antes de agregar un enlace, ábrelo y léelo entero: gratis, en español y sin nada para adultos (se descartaron dos por palabrotas y por una foto).
- El repaso usa las 5 cajas de Inglés. La palabra es su nombre (`t:árbol`, `l:huevo`): si la corriges, empieza de cero.
- Una redacción no la corrige la computadora: la lee una persona.
- Las preguntas son públicas: sirven para practicar, no para certificados.
- Escribe lecturas propias, sin copiar libros y sin nombres de personas reales.
- `manual.html` es el manual para quien usa el curso (alumnos y papás); su estilo está en `comun/v1/manual.css` de la página principal. Si cambias un botón, una pantalla o una regla del curso, corrige también el manual. Cabe en dos hojas.

## Lo mínimo, si no puedes abrir las reglas completas

- Habla en español sencillo. "👨" marca lo que decide el papá.
- Este repositorio es público: sin claves secretas, contraseñas, nombres, correos ni datos de usuarios.
- Pregunta antes de cambiar la base de datos, borrar, instalar o publicar. Publica solo lo probado.
- Si aparece una herramienta nueva e importante, propone un material corto para `aprende/` en la página principal (máximo uno por fase).
