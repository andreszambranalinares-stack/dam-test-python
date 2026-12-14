/* EQUIVALENCIAS CON JAVA. JAVA["apartado"] = {inicio del nombre del concepto (sin `): frase}
   Solo conceptos que ya están en explica.js; construir.mjs avisa si alguno no encaja. */
const JAVA={
"11":{
"Variable":"igual, pero sin escribir el tipo: `int edad = 20;` aquí es `edad = 20`. Tampoco hay punto y coma.",
"print":"`System.out.println(...)`.",
"Contador":"`x++`. En Python **no existe** `++`: se escribe `x += 1`.",
"Error de sintaxis":"el error de compilación.",
"Error de ejecución":"la excepción que salta con el programa ya en marcha."},
"12":{
"Archivo .py":"el archivo `.java`, pero sin clase obligatoria ni `main`.",
"Entorno virtual":"cumple un papel parecido al `pom.xml` de Maven: que cada proyecto tenga sus dependencias.",
"Intérprete":"allí compilas con `javac` y ejecutas con `java`. Aquí es un solo paso.",
"Biblioteca estándar":"lo que ya trae el JDK, como `java.util`.",
"Punto de interrupción":"el mismo breakpoint de tu IDE."},
"13":{
"int":"`int`.",
"float":"`double`.",
"str":"`String`. Aquí valen comillas dobles o simples.",
"bool":"`boolean`. Aquí van con mayúscula: `True` y `False`.",
"input":"`scanner.nextLine()`.",
"int(...)":"`Integer.parseInt(texto)`.",
"if, elif, else":"`elif` es `else if`. Sin paréntesis ni llaves, pero con dos puntos.",
"and, or, not":"`&&`, `||` y `!`.",
"for con range":"`for (int n = 1; n < 4; n++)`.",
"strip() y lower()":"`trim()` y `toLowerCase()`."},
"14":{
"/":"ojo, allí `7 / 2` entre enteros da 3. Aquí da 3.5.",
"//":"se parece a dividir dos `int`, pero con negativos cambia: `-7 / 2` da -3 en Java y `-7 // 2` da -4 aquí.",
"%":"el mismo `%`, aunque con negativos puede dar otro resultado.",
"Unir textos con +":"allí `\"Tengo \" + 20` funciona. Aquí da TypeError: hay que usar `str(20)`.",
"f-string":"`String.format(\"Hola, %s\", nombre)`.",
":.2f":"`%.2f` en `String.format`.",
"int(3.9)":"`(int) 3.9`.",
"str(...)":"`String.valueOf(20)`.",
"Precisión":"pasa exactamente lo mismo con `double`."},
"15":{
"0 <= nota <= 10":"`nota >= 0 && nota <= 10`.",
"for":"el for-each: `for (int nota : notas)`.",
"while":"igual, pero sin paréntesis ni llaves.",
"break":"igual.",
"continue":"igual.",
"Media":"`len(notas)` es `notas.length` en un array o `notas.size()` en un `ArrayList`.",
"max(...)":"`Collections.max(lista)`."},
"16":{
"Excepción":"lo mismo, también se llama excepción.",
"try y except":"`try` y `catch`.",
"ValueError":"con `Integer.parseInt(\"hola\")` sería NumberFormatException.",
"append":"`lista.add(...)`."},
"17":{
"Traceback":"el stack trace. Allí el tipo de error sale arriba; aquí, en la última línea.",
"NameError":"ni siquiera compilaría. Aquí te enteras al ejecutar.",
"TypeError":"muchos de estos fallos te los avisa el compilador. Aquí saltan al ejecutar.",
"ZeroDivisionError":"ArithmeticException, al dividir enteros entre cero.",
"assert":"también existe, pero allí viene desactivado y aquí activado."},
"21":{
"Lista":"es como un **array**, pero crece sola. Lo más parecido es un `ArrayList`.",
"Índice":"igual que en un array: `codigos[0]`.",
"Tupla":"no hay una igual. Piensa en un array que no se puede modificar.",
"Conjunto":"un `HashSet`.",
"Diccionario":"un `HashMap`.",
"Mutable e inmutable":"un `ArrayList` es mutable y un `String` es inmutable.",
"Cambiar o añadir":"`mapa.put(clave, valor)`.",
".items()":"recorrer `mapa.entrySet()`.",
"len e in":"`size()` y `contains(...)`."},
"22":{
"Referencia":"lo mismo que las referencias a objetos.",
"b = a":"pasa igual: `ArrayList b = a` tampoco copia.",
"b = a.copy()":"`new ArrayList<>(a)`.",
"==":"es como `a.equals(b)`. **Cuidado**, no es el `==` de Java.",
"is":"es como el `==` de Java entre objetos.",
"Lista dentro de lista":"como un array de dos dimensiones: `original[0][0]`."},
"23":{
"Último elemento":"`lista.get(lista.size() - 1)`.",
"Corte":"`lista.subList(1, 3)`, que tampoco incluye el 3.",
"IndexError":"IndexOutOfBoundsException.",
"append y extend":"`add(...)` y `addAll(...)`.",
"None":"`null`.",
"lista.sort()":"`Collections.sort(lista)`, que también ordena la propia lista.",
"enumerate":"un `for` con `i`, para tener la posición y el elemento.",
"remove(valor)":"`lista.remove(...)` pasándole el objeto, no la posición."},
"24":{
"Ficha dentro":"un `HashMap` dentro de otro.",
"KeyError":"ahí `mapa.get(clave)` te daría `null`. Aquí los corchetes lanzan error.",
".get(":"`mapa.getOrDefault(clave, alternativa)`.",
"clave in":"`mapa.containsKey(clave)`.",
"upper()":"`toUpperCase()`. Tampoco cambia el original."},
"25":{
"Desempaquetar":"no existe. Harías una asignación por cada variable.",
"set(lista)":"`new HashSet<>(lista)`.",
"Unión":"`addAll`, pero aquí sale un conjunto nuevo.",
"Intersección":"`retainAll`, pero aquí sale un conjunto nuevo.",
"Diferencia":"`removeAll`, pero aquí sale un conjunto nuevo."},
"26":{
"b = a.copy()":"como `new ArrayList<>(a)`: también comparte los objetos de dentro.",
"deepcopy(a)":"no hay una función así para todo. Tendrías que copiar cada objeto a mano.",
"is not":"`a != b` entre objetos."},
"31":{
"def":"un método `static`, sin escribir tipos y sin clase alrededor.",
"Llamar":"igual que llamar a un método.",
"return":"igual.",
"print no es return":"una función sin `return` es como un método `void`, pero aquí te da None.",
"raise":"`throw new ...`.",
"if not notas":"`if (notas.isEmpty())`.",
"Anotaciones":"allí el tipo es obligatorio y el compilador lo comprueba."},
"32":{
"Valor por defecto":"no existe. Se imita escribiendo dos métodos con el mismo nombre.",
"La solución":"None hace el papel de `null`."},
"33":{
"return termina":"igual.",
"Variable local":"igual que la variable creada dentro de un método.",
"Cambiar el nombre":"pasa igual al reasignar un parámetro.",
"Cambiar la lista":"pasa igual al hacer `add` a un `ArrayList` recibido."},
"34":{
"Por posición":"la única forma que hay allí.",
"Por nombre":"no existe.",
"Variable global":"lo más parecido es un atributo `static`.",
"Docstring":"el Javadoc."},
"35":{
"Módulo":"como una clase con métodos `static` en su propio archivo.",
"import operaciones":"parecido a usar `Operaciones.duplicar(3)`.",
"from operaciones":"parecido a un `import static`.",
"if __name__":"hace el papel de `public static void main`."},
"36":{
"try / except / else":"el `else` no existe en el `try` de Java.",
"pass":"unas llaves vacías: `{ }`.",
"Tolerancia":"lo mismo con `Math.abs(a - b) < 0.000001`."}};
/* cada frase se une a su concepto: posición 4 de la ficha */
const JAVA_MAL=[];
for(const[t,o]of Object.entries(JAVA))for(const[n,x]of Object.entries(o)){const pl=c=>c[0].replace(/`/g,""),cs=EXPL[t].cosas,c=cs.find(c=>pl(c)===n)||cs.find(c=>pl(c).startsWith(n)&&!c[4]);if(c&&!c[4])c[4]=x;else JAVA_MAL.push(t+" "+n)}
