/* Preguntas añadidas tras repasar los desplegables, los ejercicios, los casos y el repaso final del profesor */
G("15",()=>{const v=notas(4,2,10),c=v.filter(x=>x>=5).length,m=Math.max(...v);return{q:"¿Qué muestra este resumen de notas?",code:`notas = ${py(v)}
aprobados = 0
for nota in notas:
    if nota >= 5:
        aprobados += 1
print(max(notas), aprobados)`,a:`${m} ${c}`,w:[`${c} ${m}`,`${m} ${v.length}`,`${v.at(-1)} ${c}`,`${m} ${c+1}`,`${sum(v)} ${c}`],why:`\`max\` da el valor más grande, ${m}, y el contador cuenta las notas de 5 o más: ${c}.`}});
G("25",()=>{const n=sample(["ana","luis","eva","noa"],2),v=shuffle([` ${n[0][0].toUpperCase()+n[0].slice(1)} `,n[0],n[1].toUpperCase()]),k=R(0,1);return{code:`nombres = ${src(v)}
unicos = set()
for nombre in nombres:
    unicos.add(nombre${k?".strip().lower()":""})
print(len(unicos))`,a:k?2:3,w:[1,2,3,0],why:k?"Al limpiar espacios y mayúsculas, dos de los nombres quedan iguales y el conjunto guarda uno solo.":"Sin normalizar, los espacios y las mayúsculas hacen que los tres textos sean distintos.",fam:k}});
G("33",()=>{const l=R(3,6),v=shuffle([l,l+R(1,3),l+R(1,3),l-R(1,2)]),ok=v.filter(x=>x>l);return{code:`def mayores(valores, limite):
    seleccionados = []
    for valor in valores:
        if valor > limite:
            seleccionados.append(valor)
    return seleccionados

datos = ${py(v)}
print(mayores(datos, ${l}))
print(len(datos))`,a:S(py(ok),4),w:[S(py(v.filter(x=>x>=l)),4),S(py(ok),ok.length),S(py(v.filter(x=>x<l)),4),S("None",4)],why:`Solo entran los estrictamente mayores que ${l}, en el mismo orden. La función crea una lista nueva: \`datos\` conserva sus 4 elementos.`}});
G("31",()=>{const v=pick([[4,6],[3,9],[5,7],[8,2],[10,4]]),m=fl(sum(v)/2),c=v.filter(x=>x>=5).length;const D=(a,b)=>`{'media': ${a}, 'aprobados': ${b}}`;return{code:`def resumen(notas):
    aprobados = 0
    for nota in notas:
        if nota >= 5:
            aprobados += 1
    return {"media": sum(notas) / len(notas), "aprobados": aprobados}

print(resumen(${py(v)}))`,a:D(m,c),w:[D(sum(v)/2,c),D(m,3-c),D(fl(sum(v)),c),"None"],why:"La función devuelve un diccionario con dos datos. La media lleva `.0` porque `/` siempre da un float."}});
G("24",()=>{const c=sample(PCS,2),r=sample(RAM,2),s=R(0,1);return{q:"El alta no comprueba si el código existe. ¿Qué se muestra?",code:`equipos = {"${c[0]}": ${r[0]}}
equipos["${s?c[0]:c[1]}"] = ${r[1]}
print(equipos)`,a:s?`{'${c[0]}': ${r[1]}}`:`{'${c[0]}': ${r[0]}, '${c[1]}': ${r[1]}}`,w:[`{'${c[0]}': ${r[1]}}`,`{'${c[0]}': ${r[0]}, '${s?c[0]:c[1]}': ${r[1]}}`,`{'${c[0]}': ${r[0]}}`,"KeyError"],why:s?"La clave ya existía: asignar sustituye el valor anterior sin avisar. Por eso hay que comprobar antes.":"La clave es nueva: se añade otra entrada.",fam:s}});
G("17",()=>{const n=R(2,9),c=pick([["print(\"Total: \" + str("+n+"))","Ninguna, funciona","`str` convierte el número en texto y ya se pueden unir."],["print(int(\""+n+"\") + 1)","Ninguna, funciona","El texto es un entero válido: se convierte y se suma."],["print(\""+n+"\" + 1)","TypeError","No se puede sumar texto y entero."],["print(int(\""+n+" euros\"))","ValueError","El texto contiene letras: no representa un entero."],["print("+n+" / 0)","ZeroDivisionError","No se puede dividir entre cero."]]);return{q:`¿Qué excepción provoca \`${c[0]}\`?`,a:c[1],w:["TypeError","ValueError","ZeroDivisionError","Ninguna, funciona"],run:c[0],chk:"errono",why:c[2],mono:1,fam:c[2]}});

/* repaso final del profesor: las que corresponden a estos tres bloques */
P("16","Un programa debe aceptar cinco notas válidas, pero cuenta también las rechazadas para terminar. ¿Qué requisito incumple?","Reunir cinco datos válidos",["El uso de clases y objetos","La instalación de VS Code","Mostrar la media con decimales"],"Debe terminar al reunir cinco notas aceptadas. Las rechazadas requieren otro intento.");
P("24","La búsqueda convierte los códigos a mayúsculas, pero el alta los guarda sin normalizar. ¿Cómo lo arreglas?","Aplicando la misma regla en las dos",["Usando `is` para comparar cadenas","Quitando las búsquedas del programa","Guardando cada código dos veces"],"La misma entrada debe producir el mismo código al guardar y al buscar.");
P("31","Una función calcula y muestra un precio, pero otra necesita usar ese importe en una multiplicación. ¿Qué debe proporcionar la primera?","Un `return` con el dato",["Otro `print`","Una variable global","Un `input`"],"`return` permite usar el precio en otro cálculo. `print` solo lo escribe en la terminal.");
P("32","Dos agendas creadas por separado muestran los contactos añadidos a una de ellas. ¿Qué revisas primero?","Una lista por defecto compartida",["El nombre del archivo README","El color de la terminal","La versión de Python"],"Una lista usada como valor por defecto se reutiliza entre llamadas.");
/* propias: huecos detectados */
T("15","¿Qué devuelve `max([4, 9, 6])`?","`9`",["`3`","`6`","`19`"],"`max` devuelve el valor más grande. `len` daría 3 y `sum`, 19.");
T("16","¿Qué tipo de error da `int(\"hola\")`?","ValueError",["TypeError","NameError","SyntaxError"],"El tipo es válido (texto), pero el contenido no representa un entero.");
T("26","`b = a.copy()` con fichas dentro. Haces `b.append(otra_ficha)`. ¿Cambia la longitud de `a`?","No, la lista exterior es distinta",["Sí, comparten la misma lista","Sí, porque las fichas son las mismas","Solo si la ficha está vacía"],"Lo compartido son las fichas que ya estaban, no las posiciones de las listas.");
T("26","¿Qué comparte `b = a` cuando `a` es una lista de fichas?","Todo: la lista y las fichas",["Solo las fichas","Solo la lista exterior","Nada, crea una copia"],"No se copia nada: son dos nombres para el mismo objeto.");
T("33","Quieres usar fuera un valor calculado dentro de una función. ¿Qué haces?","Devolverlo con `return` y guardarlo",["Mostrarlo con `print` dentro","Usar fuera el nombre de la variable local","Escribir la llamada sin asignarla"],"Los nombres locales no existen fuera y `print` solo muestra.");
T("12","¿Qué comando ejecuta el archivo `main.py`?","`python main.py`",["`import main.py`","`python -m venv main.py`","`run main`"],"Según la instalación, el comando puede ser `python3` o `py`.");
T("17","¿Qué diferencia hay entre TypeError y ValueError?","El tipo no encaja; el contenido no vale",["El contenido no vale; el tipo no encaja","Falta un nombre; falta una clave","Ninguna, son el mismo error"],"`\"5\" + 1` es TypeError. `int(\"hola\")` es ValueError.");

/* opcional o ampliación según el profesor: solo salen si lo activas */
const GO=(t,fn)=>{G(t,fn);GENS.at(-1).opc=1},TO=(...a)=>{T(...a);TEORIA.at(-1).opc=1};
GO("21",()=>{const c=asc(sample(PCS,3)),r=sample(RAM,3),m=asc(r.map(x=>String(x).padStart(2,"0"))).map(Number)[1],ok=c.filter((_,i)=>r[i]>=m);return{code:`equipos = {${c.map((x,i)=>`"${x}": ${r[i]}`).join(", ")}}
aptos = [codigo for codigo, ram in equipos.items() if ram >= ${m}]
print(aptos)`,a:py(ok),w:[py(c.filter(x=>!ok.includes(x))),py(c.filter((_,i)=>r[i]>m)),py(r.filter(x=>x>=m)),py(c)],why:"La comprensión recorre las parejas, se queda con las que cumplen el `if` y guarda el código."}});
GO("24",()=>{const n=sample(["red","linux","web","datos"],2),v=shuffle([n[0],n[0],n[1],...(R(0,1)?[n[0]]:[n[1]])]),k=n[0],q=v.filter(x=>x===k).length;return{code:`cuenta = {}
for palabra in ${src(v)}:
    cuenta[palabra] = cuenta.get(palabra, 0) + 1
print(cuenta["${k}"], len(cuenta))`,a:`${q} 2`,w:[`${q} 4`,`1 2`,`${q-1} 2`,`4 2`,"KeyError"],why:`\`get(palabra, 0)\` da 0 la primera vez y después el contador anterior. «${k}» aparece ${q} veces y hay 2 claves distintas.`}});
GO("34",()=>{const k=R(0,1);return{q:"¿Qué ocurre al ejecutarlo?",code:`def media(notas, *, decimales=2):
    return round(sum(notas) / len(notas), decimales)

print(media([5, 6, 8], ${k?"decimales=":""}1))`,a:k?"Muestra 6.3":"TypeError",w:["Muestra 6.3","TypeError","Muestra 6.33","Muestra 6","ValueError"],chk:"muestra",why:k?"`decimales` se pasa por su nombre, como exige el `*`.":"Lo que va detrás de `*` solo se puede pasar por nombre: `decimales=1`.",fam:k}});
TO("25","¿Qué significa que un objeto sea hashable?","Que sirve como clave o elemento de un conjunto",["Que se puede ordenar de menor a mayor","Que se puede modificar después de crearlo","Que ocupa poca memoria en el programa"],"Las cadenas lo son y las listas no. En una tupla depende de todos sus elementos.");
TO("21","¿Qué hace `[c for c, r in equipos.items() if r >= 8]`?","Crea una lista con las claves que cumplen",["Modifica el diccionario `equipos`","Crea un diccionario filtrado","Cuenta cuántos equipos cumplen"],"Es la versión abreviada de un `for` con `if` y `append`.");
TO("26","¿Sirve `deepcopy` para duplicar cualquier cosa?","No, por ejemplo archivos o conexiones",["Sí, siempre duplica todo","Sí, si se importa de `copy`","No, solo funciona con números"],"Los recursos abiertos o con reglas propias requieren otro análisis.");
TO("34","¿Qué indica el `*` en `def media(notas, *, decimales=2)`?","Que `decimales` se pasa por nombre",["Que `notas` se multiplica","Que admite cualquier número de listas","Que `decimales` es obligatorio"],"No es un argumento que tengas que pasar: forma parte de la firma.");
