# Test de Python

Generador de preguntas tipo test para repasar las bases de Python.

**[Abrir la web](https://andreszambranalinares-stack.github.io/dam-test-python/)**

| Bloque | Contenido |
| --- | --- |
| 01 Pensar en Python | Tipos, conversiones, condiciones, bucles, validación y errores |
| 02 Colecciones y referencias | Listas, tuplas, conjuntos, diccionarios, `==` e `is`, copias |
| 03 Funciones y módulos | Parámetros, `return`, valores por defecto, ámbito, `import` y pruebas |

- **Aprende:** 19 lecciones muy simples con ejemplos y su equivalencia en Java, buscador de conceptos y lista de trampas.
- **Infinito:** preguntas sin fin por bloque o apartado, con 3 o 4 respuestas y explicación.
- **Examen:** simulacro con el mismo número de preguntas de cada bloque y nota final.
- **Fallos:** repite lo que has fallado hasta acertarlo.
- **Progreso:** aciertos por apartado. Se guarda solo en tu navegador.

El temario sigue las unidades 1 a 3 del [Aula Python](https://aula-python-poo.ketalsoft.chatgpt.site/).

## Cómo está hecho

Un único `index.html` sin dependencias, que se construye a partir de `fuente/`:

```
node fuente/construir.mjs index.html
```

Las preguntas de código salen de 109 generadores. Sus respuestas y los ejemplos de teoría se comprueban ejecutándolas en Python:

```
node fuente/construir.mjs --muestra qs.json 60
python fuente/comprobar.py qs.json
```
