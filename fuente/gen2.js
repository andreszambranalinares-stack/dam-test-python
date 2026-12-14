/* BLOQUE 02 */
G("21",()=>{const c=sample(PCS,5),i=R(0,2),l=c.slice(0,3),n=c[4],put=j=>{const r=[...l];r[j]=c[3];return[...r,n]},r=put(i);
 return{code:`codigos = ${src(l)}
codigos[${i}] = "${c[3]}"
codigos.append("${n}")
print(codigos)`,a:py(r),w:[py(put(i?i-1:1)),py([...l,c[3],n]),py([n,...r.slice(0,-1)]),py(r.slice(0,-1))],why:`El índice ${i} es la posición ${i+1}.ª porque se cuenta desde 0. Asignar sustituye; \`append\` añade al final.`}});
G("21",()=>{const c=pick(PCS),r=pick(RAM),k=R(0,2);return[
 {q:"¿Qué ocurre al ejecutarlo?",code:`ficha = ("${c}", ${r})\nficha[1] = ${r*2}\nprint(ficha[1])`,a:"TypeError",w:[`Muestra ${r*2}`,`Muestra ${r}`,"IndexError","KeyError"],chk:"muestra",why:"Una tupla es inmutable: no admite sustituir una posición.",fam:0},
 {q:"¿Qué ocurre al ejecutarlo?",code:`ficha = ["${c}", ${r}]\nficha[1] = ${r*2}\nprint(ficha[1])`,a:`Muestra ${r*2}`,w:["TypeError",`Muestra ${r}`,"IndexError",`Muestra ${c}`],chk:"muestra",why:"Con corchetes es una lista, que es mutable: la posición 1 se sustituye.",fam:1},
 {q:"¿Qué ocurre al ejecutarlo?",code:`ficha = ("${c}", ${r})\nficha = ("${c}", ${r*2})\nprint(ficha[1])`,a:`Muestra ${r*2}`,w:["TypeError",`Muestra ${r}`,`Muestra ${c}`,"ValueError"],chk:"muestra",why:"No se modifica la tupla: el nombre `ficha` pasa a referirse a otra nueva, y eso sí se puede.",fam:2}][k]});
G("21",()=>{const b=sample(PCS,3),d=[b[0],b[1],b[0]],x=R(0,1),s=x?3:2;return{code:`codigos = {${d.map(src).join(", ")}}
print(len(codigos))
codigos.add("${x?b[2]:b[1]}")
print(len(codigos))`,a:S(2,s),w:[S(3,4),S(2,5-s),S(3,3),S(2,4)],why:`El conjunto no repite valores: empieza con 2. ${x?"Al añadir uno nuevo pasa a 3.":"Añadir uno que ya está no cambia nada."}`}});
G("21",()=>{const c=sample(PCS,3),r=sample(RAM,3),e=R(0,1);return{code:`equipos = {"${c[0]}": ${r[0]}, "${c[1]}": ${r[1]}}
equipos["${e?c[0]:c[2]}"] = ${r[2]}
print(len(equipos), equipos["${c[0]}"])`,a:e?`2 ${r[2]}`:`3 ${r[0]}`,w:[`3 ${r[2]}`,`2 ${r[0]}`,e?`3 ${r[0]}`:`2 ${r[2]}`,"KeyError"],why:e?"La clave ya existe: se sustituye su valor y no aumenta el número de entradas.":"La clave es nueva: se añade una entrada y la anterior no cambia.",fam:e}});
G("21",()=>{const[e,t,y]=pick([["{}","dict","Las llaves vacías se reservan para el diccionario."],["set()","set","Así se crea un conjunto vacío."],["[]","list","Los corchetes crean una lista."],["()","tuple","Los paréntesis vacíos crean una tupla vacía."],[`{"${pick(PCS)}"}`,"set","Llaves con elementos sueltos, sin dos puntos: conjunto."],[`{"${pick(PCS)}": ${pick(RAM)}}`,"dict","Llaves con parejas `clave: valor`: diccionario."],[`("${pick(PCS)}",)`,"tuple","La coma es la que crea la tupla de un elemento."],[`("${pick(PCS)}")`,"str","Sin coma, los paréntesis solo agrupan: sigue siendo una cadena."]]);
 return{q:"¿De qué tipo es `datos`?",code:`datos = ${e}`,a:t,w:["list","tuple","set","dict","str"],run:`datos = ${e}\nprint(type(datos).__name__)`,why:y,fam:y}});
G("21",()=>{const c=asc(sample(PCS,3)),r=sample(RAM,3),m=pick(r),ge=R(0,1),A=c.filter((_,i)=>r[i]>=m),B=c.filter((_,i)=>r[i]>m),ok=ge?A:B;return{code:`equipos = {${c.map((x,i)=>`"${x}": ${r[i]}`).join(", ")}}
aptos = []
for codigo, ram in equipos.items():
    if ram ${ge?">=":">"} ${m}:
        aptos.append(codigo)
print(aptos)`,a:py(ok),w:[py(ge?B:A),py(c.filter(x=>!ok.includes(x))),py(r.filter(x=>ge?x>=m:x>m)),py(c)],why:`Se añade el código, no la RAM, de los equipos con \`ram ${ge?">=":">"} ${m}\`. El ${m} exacto ${ge?"cuenta":"no cuenta"}.`}});
G("21",()=>{const c=sample(PCS,2),r=sample(RAM,2),[m,n]=pick([["","claves"],[".items()","parejas"],[".values()","valores"],[".keys()","claves"]]),K=S(...c),V=S(...r),I=S(...c.map((x,i)=>`('${x}', ${r[i]})`));return{code:`equipos = {"${c[0]}": ${r[0]}, "${c[1]}": ${r[1]}}
for dato in equipos${m}:
    print(dato)`,a:{claves:K,valores:V,parejas:I}[n],w:[K,V,I,S(0,1)],why:m?`\`equipos${m}\` proporciona ${n==="parejas"?"parejas (clave, valor)":n}.`:"Recorrer el diccionario directamente da solo las claves.",fam:m}});
G("22",()=>{const c=sample(PCS,2),s=R(0,1),l=py([c[0]]),m=py(c);return{code:`original = ["${c[0]}"]
otra = original${s?"":".copy()"}
otra.append("${c[1]}")
print(original)
print(original is otra)`,a:s?S(m,"True"):S(l,"False"),w:[S(m,"True"),S(l,"False"),S(m,"False"),S(l,"True")],why:s?"`=` no copia: hay una sola lista con dos nombres, así que el cambio se ve desde ambos.":"`copy()` crea otra lista exterior: añadir en una no afecta a la otra.",fam:s}});
G("22",()=>{const v=sample([1,2,3,4,5,6],2),k=R(0,3),[e,q,i]=[["a",1,1],["a.copy()",1,0],[py(v),1,0],["a[0:1]",0,0]][k];return{code:`a = ${py(v)}
b = ${e}
print(a == b)
print(a is b)`,a:S(py(!!q),py(!!i)),w:[S("True","True"),S("True","False"),S("False","False"),S("False","True")],why:`\`==\` compara el contenido; \`is\`, si es exactamente el mismo objeto. ${i?"Asignar comparte el objeto.":q?"Mismo contenido, pero son dos listas diferentes.":"El corte solo contiene el primer elemento."}`,fam:k}});
G("22",()=>{const[i,n]=sample(PCS,2),d=R(0,1),A=py([[i,n]]),B=py([[i]]),C=py([[i],n]);return{code:`original = [["${i}"]]
copia = original.copy()
copia${d?"[0]":""}.append("${n}")
print(original)`,a:d?A:B,w:[A,B,C,py([i,n])],why:d?"`copy()` solo duplica la lista exterior. `copia[0]` es la misma lista interior, así que el cambio se ve en `original`.":"`append` actúa aquí sobre la lista exterior de `copia`, que es otra. `original` no cambia.",fam:d}});
G("22",()=>{const c=pick(PCS),[e,a]=pick([["original[0]",`['${c}']`],["original[0][0]",c],["len(original)","1"],["original",`[['${c}']]`]]);return{code:`original = [["${c}"]]
print(${e})`,a,w:[`['${c}']`,c,"1",`[['${c}']]`],why:"Se lee de izquierda a derecha: `original[0]` es la lista interior y `original[0][0]`, la cadena. La lista exterior tiene un solo elemento.",fam:e}});
G("23",()=>{const v=R(0,1)?sample(PCS,5):sample([1,2,3,4,5,6,7,8,9],5),a=R(0,2),b=a+R(1,2);return{code:`datos = ${src(v)}
print(datos[${a}:${b}])`,a:py(v.slice(a,b)),w:[py(v.slice(a,b+1)),py(v.slice(a+1,b+1)),py(v.slice(Math.max(0,a-1),b)),py(v.slice(a+1,b+2))],why:`El corte empieza en el índice ${a} y para en el ${b}, sin incluirlo.`}});
G("23",()=>{const v=sample(PCS,4),i=pick([0,1,2,-1]);return{code:`codigos = ${src(v)}
print(codigos[${i}])`,a:v.at(i),w:[...v,"IndexError"],why:i<0?"El índice -1 es el último elemento.":`Se cuenta desde 0: el índice ${i} es el ${i+1}.º elemento.`,fam:i}});
G("23",()=>{const v=sample([1,2,3,4,5,6],R(2,3)),n=v.length,k=R(0,3),C=[[`datos = ${py(v)}`,`datos[${n}]`,"IndexError",[`Muestra ${v.at(-1)}`,"Muestra None","KeyError","Muestra []"],`Hay ${n} elementos: el último índice válido es ${n-1}.`],["datos = []","datos[0]","IndexError",["Muestra None","Muestra []","KeyError","Muestra 0"],"Una lista vacía no tiene posición 0."],["datos = []","datos[1:3]","Muestra []",["IndexError","Muestra None","ValueError","Muestra 0"],"Un corte no falla si las posiciones no existen: devuelve una secuencia vacía."],["datos = []","datos[-1]","IndexError",["Muestra None","Muestra []","Muestra -1","KeyError"],"-1 es el último elemento, pero aquí no hay ninguno."]][k];return{q:"¿Qué ocurre al ejecutarlo?",code:`${C[0]}\nprint(${C[1]})`,a:C[2],w:C[3],why:C[4],chk:"muestra",fam:k}});
G("23",()=>{const a=sample([1,2,3],2),b=sample([4,5,6,7],2),e=R(0,1),A=py([...a,b]),E=py([...a,...b]),l=R(0,1);return{code:`datos = ${py(a)}
datos.${e?"extend":"append"}(${py(b)})
print(${l?"len(datos)":"datos"})`,a:l?(e?4:3):(e?E:A),w:l?[e?3:4,2,5,"None"]:[e?A:E,py([a,b]),"None",py(a)],why:e?"`extend` añade los elementos por separado: quedan 4 posiciones.":"`append` añade una sola cosa: la lista entera ocupa una posición y quedan 3.",fam:e}});
G("23",()=>{const v=sample([2,4,8,16,32,3,9],3),s=asc(v);if(py(s)===py(v))return null;const k=R(0,3),P=py(v),Q=py(s);const C=[[`datos = ${P}\nprint(sorted(datos))\nprint(datos)`,S(Q,P),"`sorted` devuelve una lista nueva; la original conserva su orden."],[`datos = ${P}\nresultado = datos.sort()\nprint(resultado)\nprint(datos)`,S("None",Q),"`sort()` ordena la propia lista y devuelve None."],[`datos = ${P}\ndatos = datos.sort()\nprint(datos)`,"None","`sort()` devuelve None y la asignación guarda ese None en `datos`."],[`datos = ${P}\ndatos.sort()\nprint(datos)`,Q,"`sort()` ordena la propia lista. Como no se asigna su resultado, `datos` sigue dando acceso a ella."]][k];return{code:C[0],a:C[1],w:k<2?[S(Q,Q),S(P,Q),S("None",P),S(Q,P),S("None",Q)]:[Q,P,"None",py([...s].reverse()===s?[]:[...s].reverse())],why:C[2],fam:k}});
G("23",()=>{const v=sample([1,2,3,4,5],2),x=R(6,9),k=R(0,2),N=py([...v,x]),V=py(v),C=[[`datos = ${V}\nresultado = datos.append(${x})\nprint(resultado)\nprint(datos)`,S("None",N),[S(N,N),S(N,V),S("None",V),S(x,N)],"`append` modifica la lista y devuelve None. Son dos cosas distintas."],[`datos = ${V}\ndatos = datos.append(${x})\nprint(datos)`,"None",[N,V,py([x]),"TypeError"],"El elemento se añadió, pero después `datos` queda asociado al None que devuelve `append`."],[`datos = ${V}\ndatos.append(${x})\nprint(datos)`,N,["None",V,py([x,...v]),py([v,x])],"Sin asignar el resultado, se conserva el acceso a la lista modificada."]][k];return{code:C[0],a:C[1],w:C[2],why:C[3],fam:k}});
G("23",()=>{const v=sample(PCS,R(2,3)),L=f=>S(...v.map(f));return{code:`codigos = ${src(v)}
for posicion, codigo in enumerate(codigos):
    print(posicion, codigo)`,a:L((x,i)=>`${i} ${x}`),w:[L((x,i)=>`${i+1} ${x}`),L((x,i)=>`${x} ${i}`),L(x=>x),L((x,i)=>`(${i}, '${x}')`)],why:"`enumerate` entrega parejas (posición, elemento) y empieza a contar desde 0."}});
G("23",()=>{const v=pick([[4,4,8,16],[4,4,16,4],[2,2,2,9],[4,8,4,4],[16,4,4,8],[6,6,12,24],[2,4,8,32]]),r=[...v];for(let i=0;i<r.length;i++)if(r[i]<8)r.splice(r.indexOf(r[i]),1);const ok=v.filter(x=>x>=8);return{q:"Este programa borra mientras recorre. ¿Qué muestra de verdad?",code:`ram = ${py(v)}
for memoria in ram:
    if memoria < 8:
        ram.remove(memoria)
print(ram)`,a:py(r),w:[py(ok),py(v),py(v.slice(1)),"[]","IndexError"],why:"Al borrar, los siguientes se desplazan a la izquierda y el bucle se salta uno. Lo claro es construir otra lista con los que quieres conservar."}});
G("23",()=>{const d=shuffle([...sample(RAM.filter(x=>x!==8),3),8]),ge=R(0,1),A=d.filter(x=>x>=8),B=d.filter(x=>x>8),f=ge?A:B;return{code:`ram = ${py(d)}
aptas = []
for memoria in ram:
    if memoria ${ge?">=":">"} 8:
        aptas.append(memoria)
print(aptas)
print(len(ram))`,a:S(py(f),4),w:[S(py(f),f.length),S(py(ge?B:A),4),S(py(asc(f)),f.length),S(py(asc(f)),4),S(py(d),4)],why:"Se conserva el orden del recorrido y `ram` no se toca: sigue teniendo 4 elementos."}});
G("23",()=>{const w=pick(["inventario","programa","servidor","teclado","monitor","consola"]),a=R(0,2),b=a+3,e=`print("${w}"[${a}:${b}])`;return{q:`¿Qué muestra \`${e}\`?`,a:w.slice(a,b),w:[w.slice(a,b+1),w.slice(a+1,b+1),w.slice(Math.max(0,a-1),b),w.slice(a,b-1)],run:e,why:"Las cadenas también son secuencias: el corte incluye el inicio y excluye el final.",mono:1}});
G("24",()=>{const c=pick(PCS),r=pick(RAM),p=pick([true,false]),k=R(0,2),F=`{'ram': ${r}, 'prestado': ${py(p)}}`;return{code:`inventario = {"${c}": {"ram": ${r}, "prestado": ${py(p)}}}
print(inventario["${c}"]${["",'["ram"]','["prestado"]'][k]})`,a:[F,r,py(p)][k],w:[F,r,py(p),`{'${c}': ${F}}`],why:"El primer acceso obtiene la ficha completa, que es otro diccionario; el segundo, un campo de esa ficha.",fam:k}});
G("24",()=>{const c=sample(PCS,2),r=pick(RAM),k=R(0,4),C=[[`equipos["${c[1]}"]`,"KeyError","Con corchetes, la clave debe existir."],[`equipos.get("${c[1]}")`,"Muestra None","`get` sin alternativa devuelve None si falta la clave."],[`equipos.get("${c[1]}", "No existe")`,"Muestra No existe","`get` devuelve la alternativa cuando falta la clave."],[`equipos.get("${c[0]}", "No existe")`,`Muestra ${r}`,"La clave existe: se devuelve su valor y se ignora la alternativa."],[`"${c[1]}" in equipos`,"Muestra False","`in` comprueba si existe esa clave, sin fallar."]][k];return{q:"¿Qué ocurre al ejecutarlo?",code:`equipos = {"${c[0]}": ${r}}
print(${C[0]})`,a:C[1],w:["KeyError","Muestra None","Muestra No existe",`Muestra ${r}`,"IndexError"],why:C[2],chk:"muestra",fam:k}});
G("24",()=>{const c=sample(PCS,2),r=pick(RAM);return{code:`equipos = {"${c[0]}": ${r}}
equipos.get("${c[1]}", 0)
print(len(equipos))
print("${c[1]}" in equipos)`,a:S(1,"False"),w:[S(2,"True"),S(1,"True"),S(2,"False"),"KeyError"],why:"Consultar con `get` no crea ninguna entrada nueva."}});
G("24",()=>{const p=pick(["pc","Pc","pC"]),n="0"+R(1,9),[t,m,r]=pick([[` ${p}${n} `,".strip().upper()",`PC${n}`],[` ${p} ${n} `,".strip().upper()",`PC ${n}`],[` ${p}${n} `,".upper()",` PC${n} `],[` PC${n} `,".strip().lower()",`pc${n}`],[` ${p}${n} `,".strip()",`${p}${n}`]]);return{q:"Los corchetes permiten ver si quedan espacios. ¿Qué muestra?",code:`codigo = "${t}"${m}
print(f"[{codigo}]")`,a:`[${r}]`,w:[`[${t}]`,`[${t.toUpperCase()}]`,`[${t.trim()}]`,`[PC${n}]`,`[pc${n}]`,`[ PC${n}]`],why:"`strip()` quita solo los espacios de los extremos, no los de en medio. `upper()` y `lower()` cambian las letras, pero no quitan espacios.",fam:m+t.length}});
G("24",()=>{const n="0"+R(1,9);return{code:`codigo = "pc${n}"
codigo.upper()
print(codigo)`,a:`pc${n}`,w:[`PC${n}`,"None","TypeError",`Pc${n}`],why:"Las cadenas no se modifican: `upper()` devuelve otra cadena y aquí no se guarda. Habría que escribir `codigo = codigo.upper()`."}});
G("24",()=>{const c=sample(PCS,2),r=sample(RAM,2),d=R(0,1),k=d?c[0]:c[1];return{code:`equipos = {"${c[0]}": ${r[0]}}
codigo = " ${k.toLowerCase()} ".strip().upper()
if codigo in equipos:
    print("Duplicado")
else:
    equipos[codigo] = ${r[1]}
print(equipos[codigo], len(equipos))`,a:d?S("Duplicado",`${r[0]} 1`):`${r[1]} 2`,w:[S("Duplicado",`${r[1]} 1`),S("Duplicado",`${r[0]} 1`),`${r[1]} 2`,`${r[1]} 1`],why:d?"Al normalizar, el código coincide con el registrado: se rechaza el alta y la RAM no cambia.":"El código normalizado es nuevo: entra en el `else` y se añade.",fam:d}});
G("24",()=>{const c=sample(PCS,2),r=sample(RAM,3);return{code:`parejas = [("${c[0]}", ${r[0]}), ("${c[1]}", ${r[1]}), ("${c[0]}", ${r[2]})]
equipos = dict(parejas)
print(len(equipos), equipos["${c[0]}"])`,a:`2 ${r[2]}`,w:[`3 ${r[0]}`,`2 ${r[0]}`,`3 ${r[2]}`,"KeyError"],why:"Las claves son únicas: si se repite una, el último valor sustituye al anterior."}});
G("24",()=>{const c=sample(PCS,3),r=sample(RAM,3),p=shuffle([true,false,false]),d=c.filter((_,i)=>!p[i]);return{code:`inventario = {
${c.map((x,i)=>`    "${x}": {"ram": ${r[i]}, "prestado": ${py(p[i])}},`).join("\n")}
}
libres = []
for codigo, ficha in inventario.items():
    if not ficha["prestado"]:
        libres.append(codigo)
print(libres)`,a:py(d),w:[py(c.filter(x=>!d.includes(x))),py(c),py(d.map(x=>r[c.indexOf(x)])),py(d.slice(0,1))],why:"`not ficha[\"prestado\"]` es verdadero cuando `prestado` vale False, es decir, cuando está disponible."}});
G("24",()=>({q:"¿Qué falta para que `codigo` reciba la clave y `ficha` el valor?",code:`inventario = {"${pick(PCS)}": {"ram": ${pick(RAM)}}}
for codigo, ficha in ____:
    print(codigo, ficha["ram"])`,a:"inventario.items()",w:["inventario.keys()","inventario.values()","enumerate(inventario)","inventario"],why:"`items()` entrega parejas clave-valor, que es lo que necesitan las dos variables. `enumerate` daría posiciones en lugar de claves.",mono:1,chk:"fillx"}));
G("25",()=>{const a=sample(PCS,3),k=R(0,3),[e,r,y]=[["ayer | hoy",a,"La unión reúne los códigos de ambos grupos, sin repetir."],["ayer & hoy",[a[1]],"La intersección conserva los que están en los dos."],["hoy - ayer",[a[2]],"La diferencia conserva los de `hoy` que no estaban en `ayer`: las altas."],["ayer - hoy",[a[0]],"La diferencia conserva los de `ayer` que ya no están en `hoy`: las bajas."]][k];return{code:`ayer = {"${a[0]}", "${a[1]}"}
hoy = {"${a[1]}", "${a[2]}"}
print(sorted(${e}))`,a:py(asc(r)),w:[py(asc(a)),py([a[1]]),py([a[2]]),py([a[0]])],why:y,fam:k}});
G("25",()=>{const a=sample(PCS,3),k=R(0,3),op=["hoy - ayer","ayer - hoy","ayer & hoy","ayer | hoy"];return{q:"¿Qué expresión obtiene "+["los códigos nuevos, que están hoy y no estaban ayer","las bajas, que estaban ayer y ya no están hoy","los códigos que aparecen en ambos días","todos los códigos que aparecen en alguno de los dos días"][k]+"?",code:`ayer = {"${a[0]}", "${a[1]}"}
hoy = {"${a[1]}", "${a[2]}"}
resultado = ____`,a:op[k],w:op,chk:"fill",tmpl:`ayer = {"${a[0]}", "${a[1]}"}
hoy = {"${a[1]}", "${a[2]}"}
print(sorted(____))`,target:py(asc([[a[2]],[a[0]],[a[1]],a][k])),why:"`|` une, `&` deja las coincidencias y `-` quita del primero lo que está en el segundo. En la diferencia, el orden importa.",fam:k}});
G("25",()=>{const c=pick(PCS),r=pick(RAM);return{code:`ficha = ("${c}", ${r})
codigo, ram = ficha
print(ram)
print(ficha)`,a:S(r,`('${c}', ${r})`),w:[S(c,`('${c}', ${r})`),S(r,"()"),S(r,`['${c}', ${r}]`),"TypeError"],why:"El desempaquetado reparte los datos en orden: el primero en `codigo`, el segundo en `ram`. La tupla no se modifica."}});
G("25",()=>{const b=sample(PCS,3),v=shuffle([b[0],b[0],b[1],R(0,1)?b[2]:b[1]]),u=asc(uniq(v)),k=R(0,1),n=u.length;return{code:`revisados = ${src(v)}
unicos = set(revisados)
print(${k?"sorted(unicos)":"len(unicos)"})
print(len(revisados))`,a:S(k?py(u):n,4),w:k?[S(py(u),n),S(py(asc(v)),4),S(py(asc(v)),n)]:[S(n,n),S(4,4),S(4,n),S(1,4)],why:"El conjunto guarda cada valor una vez; la lista original conserva sus 4 elementos."+(k?" `sorted` devuelve una lista, por eso se muestran corchetes.":""),fam:k}});
G("25",()=>{const c=pick(PCS),r=pick(RAM),[e,ok,y]=pick([[`{["${c}"]: ${r}}`,0,"Una lista no sirve como clave de un diccionario."],[`{("${c}", ${r}): "ok"}`,1,"Una tupla de textos y números sí sirve como clave."],[`{("${c}", [${r}]): "ok"}`,0,"La tupla contiene una lista, así que no sirve como clave."],[`{"${c}": [${r}]}`,1,"La lista está como valor, no como clave: es correcto."],[`{["${c}"]}`,0,"Una lista no puede ser elemento de un conjunto."],[`{${r}: "${c}"}`,1,"Los números sirven como claves."]]);return{q:"¿Qué ocurre al ejecutarlo?",code:`datos = ${e}
print(len(datos))`,a:ok?"Muestra 1":"TypeError",w:["Muestra 1","TypeError","Muestra 2","KeyError"],why:y,chk:"muestra",fam:y}});
G("26",()=>{const r=sample(RAM,2),k=R(0,2),L=(x,a,b)=>S(x,py(a),py(b)),m=[L(r[1],true,true),L(r[1],false,true),L(r[0],false,false)];return{code:`from copy import deepcopy
a = [{"ram": ${r[0]}}]
b = ${["a","a.copy()","deepcopy(a)"][k]}
b[0]["ram"] = ${r[1]}
print(a[0]["ram"])
print(a is b)
print(a[0] is b[0])`,a:m[k],w:[...m,L(r[0],false,true),L(r[0],true,true)],why:["`b = a` no copia nada: misma lista y misma ficha.","`copy()` crea otra lista, pero la ficha interior sigue siendo la misma, y el cambio se ve en `a`.","`deepcopy` duplica también la ficha interior: `a` conserva su valor."][k],fam:k}});
G("26",()=>{const r=sample(RAM,3),s=R(0,1);return{code:`a = [{"ram": ${r[0]}}]
b = a${s?".copy()":""}
b.append({"ram": ${r[1]}})
b[0]["ram"] = ${r[2]}
print(len(a), len(b))
print(a[0]["ram"])`,a:S(s?"1 2":"2 2",r[2]),w:[S("1 2",r[0]),S("2 2",r[2]),S("1 2",r[2]),S("2 2",r[0])],why:s?"El `append` solo afecta a la lista exterior de `b`, pero la primera ficha está compartida: su cambio sí se ve en `a`.":"Sin copia hay una sola lista: ambos nombres ven todos los cambios.",fam:s}});
G("26",()=>{const r=sample(RAM,2),k=R(0,1);return{q:"¿Qué ocurre al ejecutarlo?",code:`inventario = [{"ram": ${r[0]}}]
consulta = tuple(inventario)
${k?`consulta[0]["ram"] = ${r[1]}`:`consulta[0] = {"ram": ${r[1]}}`}
print(inventario[0]["ram"])`,a:k?`Muestra ${r[1]}`:"TypeError",w:[`Muestra ${r[0]}`,`Muestra ${r[1]}`,"TypeError","KeyError"],chk:"muestra",why:k?"La tupla impide cambiar sus posiciones, pero el diccionario que contiene sigue siendo modificable y es el mismo.":"Aquí se intenta sustituir una posición de la tupla, y eso no está permitido.",fam:k}});
G("26",()=>{const r=sample(RAM,2),c=pick(PCS),k=R(0,1);return{code:`inventario = {"${c}": {"ram": ${r[0]}}}
copia = inventario.copy()
copia["${c}"]${k?`["ram"] = ${r[1]}`:` = {"ram": ${r[1]}}`}
print(inventario["${c}"]["ram"])`,a:k?r[1]:r[0],w:[r[0],r[1],"KeyError","None"],why:k?"La copia es superficial: las fichas interiores están compartidas y se modifica esa misma ficha.":"Aquí se sustituye la entrada en el diccionario exterior de la copia; el original conserva su ficha.",fam:k}});
G("26",()=>{const c=sample(PCS,2),s=R(0,1);return{q:"¿Qué ocurre al ejecutarlo?",code:`original = ["${c[0]}"]
copia = original${s?"":".copy()"}
copia.append("${c[1]}")
assert original == ["${c[0]}"]
print("Superada")`,a:s?"AssertionError":"Muestra Superada",w:["AssertionError","Muestra Superada","Muestra True","TypeError"],chk:"muestra",why:s?"Con `=` ambos nombres comparten la lista, `original` ya tiene dos elementos y la condición es falsa.":"La copia es independiente en el exterior: `original` sigue con un elemento y `assert` no muestra nada.",fam:s}});
