/* TEORÍA FÁCIL. E("apartado", idea en una frase, [[qué es, explicación, código?, resultado?]], [trampas])
   El resultado de cada código se comprueba con Python real. */
const EXPL={};
const E=(t,idea,cosas,ojo)=>EXPL[t]={idea,cosas,ojo};

E("11","Programar es decirle al ordenador, paso a paso, qué hacer con unos datos para sacar un resultado.",[
["Entrada, proceso y salida","Entrada: los datos que recibes. Proceso: lo que haces con ellos. Salida: lo que muestras. Piensa en las tres antes de escribir nada."],
["Variable","Un nombre para guardar un dato y usarlo después.","edad = 20\nprint(edad)","20"],
["`print`","Muestra algo en la pantalla.","print(\"Hola\")","Hola"],
["Contador","Una variable que empieza en 0 y suma 1 cada vez que pasa algo. `x += 1` significa «súmale 1 a x».","notas = [4, 5, 8]\naprobados = 0\nfor nota in notas:\n    if nota >= 5:\n        aprobados += 1\nprint(aprobados)","2"],
["Caso límite","Probar con lo raro: la lista vacía, el valor justo en el borde (el 5), el más grande. Ahí se esconden los fallos."],
["Error de sintaxis","Está mal escrito y Python ni siquiera puede empezar. Ejemplo: olvidar los dos puntos del `if`."],
["Error de ejecución","Está bien escrito, pero al hacerlo no se puede. Ejemplo: dividir entre cero.","print(10 / 0)","ZeroDivisionError"],
["Error lógico","El programa termina sin quejarse, pero el resultado está mal. Es el más traicionero porque nadie te avisa. Ejemplo: poner `> 5` y dejar fuera a quien sacó un 5."],
["Depurador","Herramienta para ejecutar el programa línea a línea y ver cuánto vale cada variable."]
],["El contador se pone a 0 **antes** del bucle. Si lo pones dentro, se borra en cada vuelta.","Sin los dos puntos es error de **sintaxis**. Dividir entre cero es de **ejecución**. Resultado incorrecto sin avisos es **lógico**."]);

E("12","Lo que necesitas para escribir y ejecutar Python en tu ordenador.",[
["Archivo `.py`","Un archivo de texto con código Python. Se ejecuta entero, de arriba abajo."],
["Terminal","La ventana donde escribes comandos y donde aparece lo que muestra `print`."],
["`python --version`","Comprueba que Python está instalado y qué versión es. El curso pide la 3.10 o posterior."],
["Entorno virtual `.venv`","Una carpeta que guarda los paquetes de **un solo proyecto**, para que no se mezclen con los de otros. Se crea con `python -m venv .venv`."],
["Intérprete","El programa que lee y ejecuta tu código. En VS Code lo eliges con «Python: Select Interpreter»."],
["Biblioteca estándar","Las herramientas que ya vienen con Python. No hay que instalarlas."],
["Punto de interrupción","Una marca en una línea. El programa se para **justo antes** de ejecutarla y puedes mirar las variables."],
["README","Archivo de texto que explica cómo ejecutar el proyecto."],
["Expresión suelta","En un archivo, una cuenta escrita sola no muestra nada. Hace falta `print`.","plazas = 8\nplazas + 2\nprint(plazas)","8"]
],["No llames a tus archivos `random.py`, `json.py` o `unittest.py`: Python podría coger el tuyo en vez del suyo.","La carpeta `.venv` **no se entrega**, porque se puede volver a crear."]);

E("13","Los datos tienen tipo, y según se cumplan condiciones el programa hace una cosa u otra.",[
["`int`","Número entero, sin decimales: `20`.","print(type(20).__name__)","int"],
["`float`","Número con decimales: `4.5`. También `7.0`, aunque el decimal sea cero."],
["`str`","Texto. Va entre comillas. `\"20\"` es texto, aunque parezca un número."],
["`bool`","Solo dos valores: `True` (verdadero) o `False` (falso)."],
["`input`","Pregunta algo a quien usa el programa. **Siempre** devuelve texto, aunque escriba un número."],
["`int(...)`","Convierte a entero. Así puedes hacer cuentas con lo que escribió el usuario.","texto = \"20\"\nprint(int(texto) + 1)","21"],
["Indentación","Los 4 espacios al principio de la línea. Dicen qué líneas están **dentro** de un `if`, un `for` o una función. En Java lo hacen las llaves."],
["`=` y `==`","`=` guarda un valor. `==` pregunta si dos cosas son iguales."],
["`if`, `elif`, `else`","Si pasa esto, haz A. Si no, pero pasa esto otro, haz B. Y si no, haz C.","plazas = 0\nif plazas == 0:\n    print(\"Completo\")\nelse:\n    print(\"Disponible\")","Completo"],
["`and`, `or`, `not`","`and`: se tienen que cumplir las dos. `or`: basta con una. `not`: le da la vuelta.","print(True and False)\nprint(True or False)\nprint(not True)","False\nTrue\nFalse"],
["`for` con `range`","Repite. `range(1, 4)` da 1, 2 y 3: el último número **no entra**.","for n in range(1, 4):\n    print(n)","1\n2\n3"],
["Iterable","Algo que se puede recorrer de uno en uno, como una lista o un `range`."],
["`strip()` y `lower()`","`strip()` quita los espacios de los lados. `lower()` pasa a minúsculas. Sirven para limpiar lo que escribe la gente.","print(\" SÍ \".strip().lower())","sí"]
],["`bool(\"False\")` es `True`: es un texto con letras. Solo el texto **vacío** es falso.","`range(5)` da 0, 1, 2, 3, 4. Nunca el 5.","Sumar texto y número (`\"4\" + 2`) da **TypeError**."]);

E("14","Hacer cuentas, juntar textos y convertir un tipo en otro.",[
["`/`","Divide. El resultado **siempre** lleva decimales.","print(6 / 2)","3.0"],
["`//`","Divide y se queda con la parte entera, redondeando hacia **abajo**.","print(7 // 2)\nprint(-7 // 2)","3\n-4"],
["`%`","El resto, lo que sobra de la división. No es un porcentaje.","print(7 % 2)","1"],
["Unir textos con `+`","Con textos, `+` los pega. Con números, suma.","print(\"4\" + \"6\")\nprint(4 + 6)","46\n10"],
["f-string","Un texto con una `f` delante. Lo que pongas entre llaves se cambia por su valor.","nombre = \"Ana\"\nprint(f\"Hola, {nombre}\")","Hola, Ana"],
["`:.2f`","Dentro de una f-string, muestra el número con 2 decimales. Solo cambia cómo se **ve**, no la variable.","x = 3.14159\nprint(f\"{x:.2f}\")\nprint(x)","3.14\n3.14159"],
["`int(3.9)`","De un número con decimales, `int` corta los decimales sin redondear.","print(int(3.9))\nprint(int(-3.5))","3\n-3"],
["`str(...)`","Convierte algo en texto.","print(\"Tengo \" + str(20))","Tengo 20"],
["Precisión de los `float`","El ordenador guarda los decimales de forma aproximada. Para dinero exacto, trabaja con céntimos enteros.","print(0.1 + 0.2 == 0.3)","False"]
],["`int(\"3.5\")` da **ValueError** (es texto), pero `int(3.5)` da 3 (es un número).","`-7 // 2` da **-4** (baja), pero `int(-3.5)` da **-3** (va hacia cero).","El decimal va con **punto**: `float(\"4,5\")` da ValueError."]);

E("15","Elegir qué camino seguir y repetir cosas sin pasarse ni quedarse corto.",[
["Solo entra uno","En un `if / elif / else` se ejecuta el **primero** que se cumple y los demás se saltan.","nota = 9\nif nota >= 5:\n    print(\"Aprobado\")\nelif nota >= 9:\n    print(\"Sobresaliente\")","Aprobado"],
["`0 <= nota <= 10`","Pregunta si la nota está entre 0 y 10, con los dos incluidos.","nota = 10\nprint(0 <= nota <= 10)","True"],
["`for`","Para recorrer una lista o repetir un número de veces que ya sabes."],
["`while`","Repite **mientras** se cumpla algo. Para cuando no sabes cuántas veces será.","n = 0\nwhile n < 3:\n    n += 1\nprint(n)","3"],
["`break`","Sal del bucle ya.","for n in [1, 2, 3]:\n    if n == 2:\n        break\n    print(n)","1"],
["`continue`","Sáltate esta vuelta y sigue con la siguiente.","for n in [1, 2, 3]:\n    if n == 2:\n        continue\n    print(n)","1\n3"],
["Acumulador","Una variable que va **sumando valores**. El contador cuenta veces; el acumulador suma cantidades.","total = 0\nfor n in [2, 7, 5]:\n    total += n\nprint(total)","14"],
["Media","La suma dividida entre cuántos hay. `len` dice cuántos elementos hay.","notas = [2, 7, 5]\nprint(sum(notas) / len(notas) > 4)\nprint(len(notas))","True\n3"],
["`max(...)`","El valor más grande.","print(max([4, 9, 6]))","9"],
["Bucle infinito","Un `while` que no para nunca porque la condición siempre se cumple y no hay `break`."]
],["Pon primero la condición **más exigente**: antes `>= 9` que `>= 5`.","Una línea dentro del bucle se repite. La misma línea sin sangría se ejecuta una sola vez, al final.","Calcular la media de una lista vacía falla: se divide entre cero."]);

E("16","La gente escribe cosas raras: comprueba los datos antes de usarlos.",[
["Validar","Comprobar que un dato vale antes de usarlo. Son dos pasos: ¿es un número? ¿está en el rango?"],
["Excepción","El aviso de error que lanza Python cuando algo no se puede hacer. Si nadie la atiende, el programa se para."],
["`try` y `except`","«Intenta esto y, si falla, haz esto otro», en vez de que el programa se rompa.","try:\n    nota = int(\"hola\")\nexcept ValueError:\n    print(\"Escribe un número\")","Escribe un número"],
["`ValueError`","El tipo vale, pero el contenido no. `int(\"hola\")`: es texto, pero no es un número."],
["Comprobar el rango","`-1` sí es un número, así que `int` no falla. Hay que rechazarlo con un `if`.","nota = int(\"-1\")\nif not 0 <= nota <= 10:\n    print(\"Fuera de rango\")","Fuera de rango"],
["Volver a pedir","Se mete en un `while`. Si el dato está mal, `continue` vuelve a preguntar. Si está bien, se guarda."],
["`append`","Añade un dato al final de una lista. Aquí se usa solo cuando la nota ya es válida."]
],["El orden es **primero convertir y después mirar el rango**.","Un intento incorrecto **no cuenta** como nota.","`except ValueError` no atrapa un nombre mal escrito. Eso es NameError y se arregla corrigiendo el código."]);

E("17","Cuando algo falla, Python te dice qué ha pasado y dónde. Hay que saber leerlo.",[
["Traceback","El texto que sale cuando el programa se rompe. Empieza a leer por la **última línea**: ahí está el tipo de error."],
["`NameError`","Usas un nombre que no existe. Casi siempre es una errata.","total = 5\nprint(totla)","NameError"],
["`TypeError`","Mezclas tipos que no pueden ir juntos.","print(\"5\" + 1)","TypeError"],
["`ValueError`","El contenido no sirve.","print(int(\"hola\"))","ValueError"],
["`ZeroDivisionError`","Has dividido entre cero.","print(5 / 0)","ZeroDivisionError"],
["`assert`","«Esto tiene que ser verdad». Si lo es, no pasa nada y sigue. Si no, lanza AssertionError.","assert 2 + 2 == 4\nprint(\"Bien\")\nassert 2 + 2 == 5","Bien\nAssertionError"],
["Comprobar un arreglo","Repite la prueba que fallaba **y** otra que ya funcionaba, por si has roto algo."]
],["Un error **lógico** no enseña traceback.","`assert` sirve para probar mientras programas, no para validar lo que escribe el usuario: se puede desactivar.","Tipos que no encajan: **TypeError**. Contenido que no vale: **ValueError**."]);

E("21","Una colección guarda muchos datos juntos. Hay cuatro, y cada una sirve para algo.",[
["Lista `[ ]`","Como la lista de la compra: tiene orden, puede repetir y la puedes cambiar.","codigos = [\"PC01\", \"PC02\"]\ncodigos.append(\"PC03\")\nprint(codigos)","['PC01', 'PC02', 'PC03']"],
["Índice","El número de posición. Se empieza a contar desde **0**.","codigos = [\"PC01\", \"PC02\"]\nprint(codigos[0])","PC01"],
["Tupla `( )`","Como una lista, pero cerrada con candado: no puedes cambiar sus posiciones.","ficha = (\"PC01\", 8)\nprint(ficha[1])\nficha[1] = 16","8\nTypeError"],
["Conjunto `{ }`","Una bolsa sin repetidos y sin orden. No tiene posiciones.","codigos = {\"PC01\", \"PC02\", \"PC01\"}\nprint(len(codigos))","2"],
["Diccionario `{clave: valor}`","Como una agenda: buscas por el nombre (clave) y te da el teléfono (valor).","equipos = {\"PC01\": 8, \"PC02\": 16}\nprint(equipos[\"PC02\"])","16"],
["Mutable e inmutable","Mutable: se puede cambiar (lista, conjunto, diccionario). Inmutable: no se puede (tupla, texto, número)."],
["Cambiar o añadir en un diccionario","Si la clave existe, cambia su valor. Si no existe, la añade.","equipos = {\"PC01\": 8}\nequipos[\"PC01\"] = 12\nequipos[\"PC02\"] = 4\nprint(equipos)","{'PC01': 12, 'PC02': 4}"],
["`.items()`","Recorre el diccionario dándote la clave y el valor a la vez.","equipos = {\"PC01\": 8}\nfor codigo, ram in equipos.items():\n    print(codigo, ram)","PC01 8"],
["`len` e `in`","`len` cuenta cuántos hay. `in` pregunta si algo está dentro.","codigos = {\"PC01\", \"PC02\"}\nprint(\"PC01\" in codigos)","True"]
],["`{}` es un **diccionario** vacío. El conjunto vacío es `set()`.","Recorrer un diccionario sin más (`for x in equipos`) da solo las **claves**.","¿Sin repetidos? Conjunto. ¿Buscar por código? Diccionario. ¿Orden y cambios? Lista. ¿Agrupar sin cambiar? Tupla."]);

E("22","Poner otro nombre a una lista no crea otra lista. Es la trampa favorita de los test.",[
["Referencia","La relación entre un nombre y su dato. Imagina una caja con una etiqueta pegada."],
["`b = a`","**No copia.** Es la misma caja con dos etiquetas: lo que cambies desde una se ve en la otra.","a = [1]\nb = a\nb.append(2)\nprint(a)","[1, 2]"],
["`b = a.copy()`","Ahora sí hay dos cajas. Añadir en una no cambia la otra.","a = [1]\nb = a.copy()\nb.append(2)\nprint(a)","[1]"],
["`==`","¿Tienen **lo mismo** dentro?","a = [1]\nb = a.copy()\nprint(a == b)","True"],
["`is`","¿Son **la misma caja**? Como dos gemelos: iguales, pero no la misma persona.","a = [1]\nb = a.copy()\nprint(a is b)","False"],
["Lista dentro de lista","`original[0]` es la lista de dentro. `original[0][0]` es el dato.","original = [[\"PC01\"]]\nprint(original[0])\nprint(original[0][0])","['PC01']\nPC01"],
["Copia superficial","`copy()` copia solo la caja de fuera. Las de dentro se siguen compartiendo.","original = [[\"PC01\"]]\ncopia = original.copy()\ncopia[0].append(\"PC02\")\nprint(original)","[['PC01', 'PC02']]"]
],["`==` mira el contenido; `is` mira si es el mismo objeto.","Para comparar textos y números usa `==`. `is` se usa con None: `x is None`.","Antes de responder, pregúntate: ¿cuántas listas hay de verdad?"]);

E("23","Coger trozos de una lista, añadir, ordenar y recorrer.",[
["Último elemento `[-1]`","-1 es el último.","codigos = [\"A\", \"B\", \"C\"]\nprint(codigos[-1])","C"],
["Corte `[1:3]`","Un trozo: empieza en el 1 y para **antes** del 3.","codigos = [\"A\", \"B\", \"C\", \"D\"]\nprint(codigos[1:3])","['B', 'C']"],
["`IndexError`","Pides una posición que no existe.","codigos = [\"A\", \"B\"]\nprint(codigos[5])","IndexError"],
["`append` y `extend`","`append` mete **una cosa**, aunque sea una lista entera. `extend` mete los elementos **uno a uno**.","a = [1, 2]\na.append([3, 4])\nprint(a)\nb = [1, 2]\nb.extend([3, 4])\nprint(b)","[1, 2, [3, 4]]\n[1, 2, 3, 4]"],
["`None`","Significa «nada». Es lo que devuelven `append` y `sort`, porque cambian la lista pero no te dan nada a cambio."],
["`sorted(lista)`","Te da una lista **nueva** ordenada. La original queda igual.","ram = [16, 4, 8]\nprint(sorted(ram))\nprint(ram)","[4, 8, 16]\n[16, 4, 8]"],
["`lista.sort()`","Ordena **la propia** lista y devuelve None.","ram = [16, 4, 8]\nram.sort()\nprint(ram)","[4, 8, 16]"],
["`enumerate`","Te da la posición y el elemento a la vez.","for posicion, codigo in enumerate([\"A\", \"B\"]):\n    print(posicion, codigo)","0 A\n1 B"],
["`remove(valor)`","Borra la **primera** vez que aparece ese valor.","ram = [4, 8, 4]\nram.remove(4)\nprint(ram)","[8, 4]"],
["Filtrar","Quedarte con algunos. Haz una lista nueva y añade solo los que valen.","aptas = []\nfor ram in [4, 16, 8]:\n    if ram >= 8:\n        aptas.append(ram)\nprint(aptas)","[16, 8]"]
],["`lista = lista.append(x)` **pierde la lista**: se queda en None. Igual con `sort()`.","Nunca borres de una lista mientras la recorres: se salta elementos.","Una posición que no existe da error. Un corte que no existe da `[]`."]);

E("24","Guardar fichas por su código, buscarlas sin que falle y no machacar lo que ya había.",[
["Ficha dentro del inventario","Un diccionario dentro de otro. El primer corchete busca el equipo; el segundo, el dato.","inventario = {\"PC01\": {\"ram\": 8, \"prestado\": False}}\nprint(inventario[\"PC01\"][\"ram\"])","8"],
["`KeyError`","Pides con corchetes una clave que no existe.","equipos = {\"PC01\": 8}\nprint(equipos[\"PC99\"])","KeyError"],
["`.get(clave, alternativa)`","Busca sin romperse. Si no está, te da la alternativa; si no pones alternativa, te da None.","equipos = {\"PC01\": 8}\nprint(equipos.get(\"PC99\", \"No existe\"))\nprint(equipos.get(\"PC99\"))","No existe\nNone"],
["`clave in diccionario`","¿Existe esta clave? Da True o False.","equipos = {\"PC01\": 8}\nprint(\"PC99\" in equipos)","False"],
["Normalizar","Escribir siempre los códigos igual, para que « pc01 » y «PC01» sean lo mismo.","print(\" pc01 \".strip().upper())","PC01"],
["`upper()`","Pasa a mayúsculas. Devuelve un texto **nuevo**; el original no cambia.","codigo = \"pc01\"\ncodigo.upper()\nprint(codigo)","pc01"],
["Alta protegida","Primero miras si el código ya existe y solo guardas si no está.","equipos = {\"PC01\": 8}\nif \"PC01\" in equipos:\n    print(\"Duplicado\")\nelse:\n    equipos[\"PC01\"] = 16\nprint(equipos)","Duplicado\n{'PC01': 8}"],
["`dict(parejas)`","Crea un diccionario desde una lista de parejas.","print(dict([(\"PC01\", 8), (\"PC02\", 16)]))","{'PC01': 8, 'PC02': 16}"]
],["Comprueba **antes** de asignar. Si asignas primero, ya has borrado lo anterior.","`strip()` solo quita los espacios de los **lados**, no los de en medio.","Que `\"PC01\" in inventario` sea True no dice si está prestado, solo que existe."]);

E("25","Repartir los datos de una tupla y comparar grupos con conjuntos.",[
["Desempaquetar","Repartir varios datos en varias variables, en orden.","ficha = (\"PC01\", 8)\ncodigo, ram = ficha\nprint(codigo)\nprint(ram)","PC01\n8"],
["Tupla de un elemento","Necesita una coma. Sin ella, es solo un texto entre paréntesis.","print(type((\"PC01\",)).__name__)\nprint(type((\"PC01\")).__name__)","tuple\nstr"],
["`set(lista)`","Quita los repetidos.","revisados = [\"PC02\", \"PC01\", \"PC02\"]\nprint(len(set(revisados)))","2"],
["Unión `|`","Todos los de los dos grupos, sin repetir.","print(sorted({\"A\", \"B\"} | {\"B\", \"C\"}))","['A', 'B', 'C']"],
["Intersección `&`","Solo los que están en **los dos**.","print(sorted({\"A\", \"B\"} & {\"B\", \"C\"}))","['B']"],
["Diferencia `-`","Los del primero que **no están** en el segundo.","ayer = {\"A\", \"B\"}\nhoy = {\"B\", \"C\"}\nprint(sorted(hoy - ayer))\nprint(sorted(ayer - hoy))","['C']\n['A']"],
["Altas y bajas","Altas: `hoy - ayer` (lo nuevo). Bajas: `ayer - hoy` (lo que ya no está)."],
["Qué puede ser clave","Textos, números y tuplas de textos o números. Una **lista no**: da TypeError.","datos = {[\"PC01\"]: 8}","TypeError"]
],["En la resta de conjuntos el **orden importa**.","Al pasar a conjunto pierdes cuántas veces salía cada cosa.","`sorted(conjunto)` devuelve una **lista**, por eso sale con corchetes."]);

E("26","Hay tres maneras de «copiar» y cada una comparte más o menos.",[
["`b = a`","No copia nada. Todo es lo mismo."],
["`b = a.copy()`","Copia superficial: caja de fuera nueva, pero las fichas de dentro son **las mismas**.","a = [{\"ram\": 8}]\nb = a.copy()\nb[0][\"ram\"] = 16\nprint(a[0][\"ram\"])","16"],
["`deepcopy(a)`","Copia profunda: todo nuevo, también lo de dentro. Cambiar una no toca la otra.","from copy import deepcopy\na = [{\"ram\": 8}]\nb = deepcopy(a)\nb[0][\"ram\"] = 16\nprint(a[0][\"ram\"])","8"],
["Añadir no es modificar","Con `copy()`, añadir una ficha a `b` no afecta a `a`. Modificar una ficha que ya estaba, sí.","a = [{\"ram\": 8}]\nb = a.copy()\nb.append({\"ram\": 4})\nprint(len(a), len(b))","1 2"],
["Tupla con fichas dentro","El candado protege las posiciones, no lo que hay dentro de cada ficha.","consulta = ({\"ram\": 8},)\nconsulta[0][\"ram\"] = 16\nprint(consulta[0][\"ram\"])","16"],
["`is not`","¿Son objetos distintos?","a = [1]\nb = a.copy()\nprint(a is not b)","True"]
],["Mira **a qué nivel** está el cambio: ¿a la lista (`append`) o a la ficha de dentro (`[0][\"ram\"]`)?","No uses `deepcopy` siempre: a veces quieres que varios compartan el mismo dato actualizado."]);

E("31","Una función es una receta con nombre: la escribes una vez y la usas cuando quieras.",[
["`def`","Crea la función. Crearla **no** la ejecuta.","def duplicar(numero):\n    return numero * 2\n\nprint(duplicar(3))","6"],
["Llamar","Usar la función, poniendo su nombre y los paréntesis: `duplicar(3)`."],
["Parámetro","El nombre que aparece en la definición. En `def duplicar(numero)`, es `numero`."],
["Argumento","El dato concreto que le pasas al llamarla. En `duplicar(3)`, es `3`."],
["`return`","Devuelve el resultado a quien llamó, para guardarlo o seguir haciendo cuentas."],
["`print` no es `return`","`print` lo enseña en pantalla. `return` te lo da en la mano. Sin `return`, la función devuelve None.","def doble(n):\n    print(n * 2)\n\nx = doble(4)\nprint(x)","8\nNone"],
["Contrato","Lo que promete la función: qué recibe, qué devuelve, qué rechaza y qué modifica."],
["`raise`","Lanza un error a propósito para decir «con este dato no puedo».","def media(notas):\n    if not notas:\n        raise ValueError(\"Sin datos\")\n    return sum(notas) / len(notas)\n\ntry:\n    media([])\nexcept ValueError as error:\n    print(\"Aviso:\", error)","Aviso: Sin datos"],
["`if not notas`","Se cumple cuando la lista está **vacía**."],
["Anotaciones de tipo","`def f(n: int) -> int` dice qué se espera. Es una nota informativa: Python **no** lo comprueba.","def sumar(a: int, b: int) -> int:\n    return a + b\n\nprint(sumar(\"2\", \"3\"))","23"]
],["Si la función solo hace `print`, `x = funcion()` guarda **None**.","Parámetro: en la definición. Argumento: en la llamada.","`[0]` no es una lista vacía: tiene un dato, que es cero."]);

E("32","Puedes dejar un dato ya puesto por si quien llama no lo da. Cuidado si ese dato es una lista.",[
["Valor por defecto","El valor que se usa si no pasas ese argumento.","def saludar(nombre, saludo=\"Hola\"):\n    return f\"{saludo}, {nombre}\"\n\nprint(saludar(\"Ana\"))\nprint(saludar(\"Ana\", \"Buenas\"))","Hola, Ana\nBuenas, Ana"],
["Se crea una sola vez","Python crea el valor por defecto al **definir** la función, no en cada llamada."],
["La trampa `nombres=[]`","Esa lista es la misma para todas las llamadas y se va llenando.","def agregar(nombre, nombres=[]):\n    nombres.append(nombre)\n    return nombres\n\nprint(agregar(\"Ana\"))\nprint(agregar(\"Luis\"))","['Ana']\n['Ana', 'Luis']"],
["La solución `nombres=None`","Pones None y creas la lista **dentro**. Así cada llamada tiene la suya.","def agregar(nombre, nombres=None):\n    if nombres is None:\n        nombres = []\n    nombres.append(nombre)\n    return nombres\n\nprint(agregar(\"Ana\"))\nprint(agregar(\"Luis\"))","['Ana']\n['Luis']"],
["Por qué `is None`","Porque `if not nombres` también se cumple con una lista vacía que te hayan pasado, y la cambiarías por otra sin querer."]
],["Lista por defecto `=[]` significa que **se comparte** entre llamadas.","Un texto o un número por defecto no da problemas, porque no se pueden modificar."]);

E("33","Seguir con el dedo por dónde va el programa: entra en la función, sale con `return` y continúa.",[
["Orden de ejecución","Python se salta el cuerpo al definir. Entra cuando llamas, y al volver sigue por donde iba.","def doble(n):\n    print(\"Dentro\")\n    return n * 2\n\nprint(\"Antes\")\nr = doble(3)\nprint(\"Después:\", r)","Antes\nDentro\nDespués: 6"],
["`return` termina","En cuanto se ejecuta un `return`, la función se acaba. Lo de debajo no se hace.","def estado(nota):\n    if nota >= 5:\n        return \"Aprobado\"\n    return \"Pendiente\"\n\nprint(estado(7))","Aprobado"],
["Variable local","La que nace dentro de una función solo existe ahí dentro.","def calcular():\n    total = 6\n    return total\n\ntotal = 100\ncalcular()\nprint(total)","100"],
["Guardar lo devuelto","Si no lo guardas en una variable, el resultado se pierde: `resultado = calcular(3)`."],
["Cambiar el nombre","Dentro de la función, `valores = [8, 9]` solo mueve la etiqueta de dentro. Fuera no cambia nada.","def sustituir(valores):\n    valores = [8, 9]\n\ndatos = [8]\nsustituir(datos)\nprint(datos)","[8]"],
["Cambiar la lista","`valores.append(9)` sí modifica la lista de verdad, y se nota fuera.","def agregar(valores):\n    valores.append(9)\n\ndatos = [8]\nagregar(datos)\nprint(datos)","[8, 9]"]
],["Si el `return` está **dentro** del `for`, la función termina en la primera vuelta.","Con el mismo nombre dentro y fuera, son **dos variables distintas**.","`datos = agregar(datos)` deja `datos` en None si la función no devuelve nada."]);

E("34","Distintas formas de pasar los datos a una función.",[
["Por posición","Se reparten en orden: el primero al primero, el segundo al segundo.","def descontar(base, porcentaje=0):\n    return base * (1 - porcentaje / 100)\n\nprint(descontar(80, 25))","60.0"],
["Por nombre","Dices a qué parámetro va cada uno y el orden ya da igual.","def descontar(base, porcentaje=0):\n    return base * (1 - porcentaje / 100)\n\nprint(descontar(porcentaje=25, base=80))","60.0"],
["Orden correcto","Primero los obligatorios y después los que tienen valor por defecto. Al llamar, primero por posición y luego por nombre."],
["Variable global","La que está fuera de las funciones. Es mejor **pasar** el dato como argumento: se ve lo que necesita la función y es más fácil de probar."],
["No hay sobrecarga","En Java puedes tener dos métodos con el mismo nombre. En Python, el segundo `def` **sustituye** al primero.","def calcular(x):\n    return x * 2\n\ndef calcular(x, y):\n    return x + y\n\nprint(calcular(2, 3))\nprint(calcular(2))","5\nTypeError"],
["Docstring","Un texto entre comillas triples al principio de la función que explica qué hace. Informa, pero no comprueba nada."]
],["Si falta un argumento obligatorio: **TypeError**.","`descontar(porcentaje=25, 80)` está mal escrito: el que va por posición tiene que ir primero.","Los límites los comprueba un `if`, no la docstring."]);

E("35","Repartir el programa en varios archivos y usar en uno lo que has escrito en otro.",[
["Módulo","Un archivo `.py` que puedes usar desde otro."],
["`import operaciones`","Trae el archivo entero. Usas sus funciones con el nombre delante: `operaciones.duplicar(3)`."],
["`from operaciones import duplicar`","Trae solo esa función. La usas directamente: `duplicar(3)`."],
["Qué pasa al importar","Python **ejecuta** lo que esté suelto en ese archivo. Los `def` solo quedan preparados."],
["`__name__`","Una variable que Python rellena sola. Vale `\"__main__\"` si ejecutas ese archivo directamente, o el nombre del módulo si lo importas.","print(__name__)","__main__"],
["`if __name__ == \"__main__\":`","«Haz esto solo si me ejecutan a mí directamente». Si otro archivo me importa, no se hace.","def duplicar(n):\n    return n * 2\n\nif __name__ == \"__main__\":\n    print(duplicar(3))","6"],
["`main.py` y `operaciones.py`","En `main.py` van las preguntas y los mensajes. En `operaciones.py`, solo los cálculos, sin `input` ni `print`."],
["Dependencia circular","Dos archivos que se importan el uno al otro. Da problemas: que `main` importe a `operaciones` y no al revés."]
],["Al importar **no** se escribe `.py`: es `import operaciones`.","Con `import operaciones`, escribir `duplicar(3)` a secas falla.","Las funciones quedan disponibles siempre. El `if` solo decide si se ejecuta la demostración."]);

E("36","Comprobar que tus funciones hacen lo que prometen, con pruebas cortas.",[
["Prueba con `assert`","Escribes el resultado que esperas. Si se cumple, silencio; si no, AssertionError.","def aprueba(nota):\n    return nota >= 5\n\nassert aprueba(5) is True\nassert aprueba(4) is False\nprint(\"Todo bien\")","Todo bien"],
["Probar el límite","Para saber si has puesto `>=` o `>`, prueba justo con el 5. Con un 9 no notarías el fallo."],
["`try` / `except` / `else`","El `else` se ejecuta solo si **no** hubo error.","try:\n    int(\"hola\")\nexcept ValueError:\n    print(\"Ha fallado, como esperaba\")\nelse:\n    print(\"No ha fallado\")","Ha fallado, como esperaba"],
["`pass`","No hace nada. Se pone donde Python necesita una línea y tú no quieres hacer nada."],
["Comprobar que no toca los datos","Haz una copia antes, llama a la función y compara después.","datos = [4, 6]\nantes = datos.copy()\nlen(datos)\nprint(datos == antes)","True"],
["Tolerancia","Con decimales no compares con `==`. Mira si la diferencia es muy pequeña. `abs` quita el signo.","print(0.1 + 0.2 == 0.3)\nprint(abs((0.1 + 0.2) - 0.3) < 0.000001)","False\nTrue"],
["`python -O`","Ejecuta Python **sin** los `assert`. Por eso no sirven para validar al usuario: para eso, `if`."]
],["No captures cualquier `Exception`: podrías esconder otro fallo. Captura el que esperas.","`media([0])` da 0.0 y es válido. `media([])` tiene que dar ValueError."]);

/* Lo que el profesor marca como opcional o ampliación */
const OPC=[
["Comprensión de lista","Crear una lista en una sola línea. Hace lo mismo que el `for` con un `if` y un `append`.","equipos = {\"PC01\": 8, \"PC02\": 16, \"PC03\": 4}\naptos = [codigo for codigo, ram in equipos.items() if ram >= 8]\nprint(aptos)","['PC01', 'PC02']"],
["Contar frecuencias","Un diccionario que cuenta cuántas veces sale cada cosa. `get(clave, 0)` da 0 la primera vez.","cuenta = {}\nfor palabra in [\"red\", \"red\", \"linux\"]:\n    cuenta[palabra] = cuenta.get(palabra, 0) + 1\nprint(cuenta)","{'red': 2, 'linux': 1}"],
["Hashable","Que sirve como clave de diccionario o como elemento de un conjunto. Los textos lo son; las listas, no."],
["Parámetro solo por nombre","Lo que va después de `*` hay que pasarlo escribiendo su nombre.","def media(notas, *, decimales=2):\n    return round(sum(notas) / len(notas), decimales)\n\nprint(media([5, 6, 8], decimales=1))\nprint(media([5, 6], 1))","6.3\nTypeError"],
["Límites de `deepcopy`","No sirve para todo: archivos abiertos o conexiones necesitan otro tratamiento."]];
