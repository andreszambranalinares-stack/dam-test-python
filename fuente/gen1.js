// Motor de preguntas. Cada respuesta se comprueba con Python real en comprobar.py
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,n)=>shuffle(a).slice(0,n);
const S=(...l)=>l.join("\n");
const fl=v=>Number.isInteger(v)?v+".0":String(v); // float como lo escribe Python
const py=v=>v===null?"None":v===true?"True":v===false?"False":Array.isArray(v)?"["+v.map(py).join(", ")+"]":typeof v==="string"?"'"+v+"'":String(v);
const src=v=>Array.isArray(v)?"["+v.map(src).join(", ")+"]":typeof v==="string"?'"'+v+'"':py(v);
const sum=a=>a.reduce((x,y)=>x+y,0);
const asc=a=>[...a].sort((x,y)=>x<y?-1:x>y?1:0);
const uniq=a=>[...new Set(a)];
const NOM=["Ana","Luis","Eva","Marta","Iván","Sara","Hugo","Noa","Pablo","Lucía"];
const PCS=["PC01","PC02","PC03","PC04","PC05","PC06","PC07"];
const RAM=[4,8,12,16,20,24,32];
const notas=(n,a=0,b=10)=>Array.from({length:n},()=>R(a,b));
const BLOQUES=["Pensar en Python","Colecciones y referencias","Funciones y módulos"];
const TEMAS=[
 ["Entrada, proceso y salida","Tu entorno de trabajo","Nombres, tipos y decisiones","Expresiones, cadenas y conversiones","Decidir y repetir","Validar datos","Traceback y comprobaciones"],
 ["Elegir la colección","Compartir no es copiar","Secuencias y recorridos","Diccionarios","Tuplas y conjuntos","Copia superficial y profunda"],
 ["Contratos, retorno y efectos","Valores por defecto","Definir, llamar y devolver","Argumentos y ámbito","Importaciones y __name__","Comprobaciones pequeñas"]];
const GENS=[];
// t: "11" = unidad 1, apartado 1
const G=(t,fn)=>GENS.push({id:"g"+t+"-"+GENS.length,u:+t[0],l:+t[1],fn});

/* BLOQUE 01 */
G("11",()=>{const v=shuffle([5,...notas(R(3,4),2,9)]),op=pick([">=",">"]),ge=v.filter(x=>x>=5).length,gt=v.filter(x=>x>5).length,c=op===">="?ge:gt;
 return{code:`notas = ${py(v)}
aprobados = 0
for nota in notas:
    if nota ${op} 5:
        aprobados += 1
print(aprobados)`,a:c,w:[op===">="?gt:ge,v.length,v.length-c,c+1,sum(v.filter(x=>x>=5))],why:`Solo aumentan el contador las notas que cumplen \`nota ${op} 5\`. ${op===">"?"Con `>` el 5 exacto queda fuera.":"Con `>=` el 5 exacto también cuenta."} Son ${c}.`}});
G("11",()=>{const v=notas(R(3,5),1,10),l=v.at(-1)>=5?1:0,c=v.filter(x=>x>=5).length;
 return{code:`notas = ${py(v)}
for nota in notas:
    aprobados = 0
    if nota >= 5:
        aprobados += 1
print(aprobados)`,a:l,w:[c,v.length,c+1,1-l,v.at(-1)],why:`El contador se reinicia a 0 en cada vuelta, así que solo queda lo que pase con la última nota (${v.at(-1)}). Es un error lógico: había que inicializarlo antes del bucle.`}});
G("11",()=>{const n=R(2,9),c=pick([
 ["Error de sintaxis",`nota = ${n}\nif nota >= 5\n    print("Aprobado")`,"Faltan los dos puntos del `if`: Python no puede analizar el programa."],
 ["Error de sintaxis",`total = ${n}\nwhile total < 10\n    total += 1\nprint(total)`,"Faltan los dos puntos del `while`: Python no puede analizar el programa."],
 ["Error de sintaxis",`for n in range(${n})\n    print(n)`,"Faltan los dos puntos del `for`: Python no puede analizar el programa."],
 ["Error de ejecución",`suma = ${n}\ncantidad = 0\nprint(suma / cantidad)`,"Se analiza bien, pero al ejecutar no se puede dividir entre cero."],
 ["Error de ejecución",`edad = "${n+10}"\nprint(edad + 1)`,"Se analiza bien, pero al ejecutar no se puede sumar `str` + `int` (TypeError)."],
 ["Error de ejecución",`total = ${n}\nprint(totla)`,"Está bien escrito como sintaxis, pero al ejecutar el nombre `totla` no existe (NameError)."],
 ["Error lógico",`# Debe contar las notas de 5 o más\nnotas = [${n}, 5, 8]\naprobados = 0\nfor nota in notas:\n    if nota > 5:\n        aprobados += 1\nprint(aprobados)`,"Termina sin fallar, pero olvida el 5 exacto: debería ser `>= 5`. Resultado incorrecto = error lógico."],
 ["Error lógico",`# Debe sumar todas las notas\nnotas = [${n}, 5, 8]\nfor nota in notas:\n    suma = 0\n    suma += nota\nprint(suma)`,"Termina sin fallar, pero `suma` se reinicia en cada vuelta y el resultado es incorrecto."],
 ["Error lógico",`# Debe calcular la media de las notas\nnotas = [${n}, 6, 8]\nprint(sum(notas) / 2)`,"Termina sin fallar, pero divide entre 2 y hay tres notas: el resultado es incorrecto."]]);
 return{q:"¿Qué clase de error contiene este programa?",code:c[1],a:c[0],w:["Error de sintaxis","Error de ejecución","Error lógico","Ninguno, es correcto"],why:c[2],chk:"clase",fam:c[1].replace(/\d/g,"")}});
G("11",()=>{const v=notas(3,1,9),k=R(0,1),c=v.filter(x=>x>=5).length;let t=0;const tr=v.map(x=>x>=5?++t:t),ins=v.filter(x=>x>=5).map((_,i)=>i+1);if(!ins.length)return null;
 return{q:"Fíjate en la indentación de `print`. ¿Qué se muestra?",code:`aprobados = 0
for nota in ${py(v)}:
    if nota >= 5:
        aprobados += 1
${k?"        ":"    "}print(aprobados)`,a:S(...(k?ins:tr)),w:[c,S(...tr),S(...ins),S(...v),S(1,2,3),S(0,1,2)],why:k?"`print` está dentro del `if`: solo se ejecuta en las vueltas en que la nota aprueba.":"`print` está dentro del `for` pero fuera del `if`: muestra el contador en cada vuelta, apruebe o no."}});
G("12",()=>{const a=R(3,20),b=R(2,9);return{q:"¿Qué aparece en la terminal al ejecutar este archivo `.py`?",code:`plazas = ${a}
plazas + ${b}
print(plazas)`,a,w:[a+b,S(a+b,a),S(a,a+b),"TypeError"],why:`Una expresión suelta en un archivo no muestra nada, y \`plazas + ${b}\` tampoco cambia la variable. Solo se ve el \`print\`: ${a}.`}});
G("12",()=>{const n=pick(["Aula Python","Taller","Laboratorio","Aula 12"]),p=R(0,30);return{code:`nombre = "${n}"
plazas = ${p}
print(f"{nombre}: {plazas} plazas")`,a:`${n}: ${p} plazas`,w:["{nombre}: {plazas} plazas","nombre: plazas plazas",`f"${n}: ${p} plazas"`,`${n}: {plazas} plazas`],why:"En una f-string, lo que va entre llaves se evalúa y se sustituye por su valor. La `f` y las comillas no se muestran."}});
G("13",()=>{const z=R(0,1),A=z?0:R(1,5),b=A+R(3,4),r=[];for(let i=A;i<b;i++)r.push(i);
 const l=x=>x.join(", "),e=z?`range(${b})`:`range(${A}, ${b})`;return{q:`¿Qué valores recorre \`${e}\`?`,a:l(r),w:[l([...r,b]),l([...r.slice(1),b]),l(r.slice(1)),l(r.slice(0,-1))],run:`print(", ".join(str(n) for n in ${e}))`,why:`Empieza en ${A} y el límite final, ${b}, queda excluido.`,mono:1}});
G("13",()=>{const [e,t,y]=pick([[`${R(2,90)}`,"int","Un número sin decimales es un `int`."],[`"${R(2,90)}"`,"str","Las comillas lo convierten en texto: es un `str` aunque contenga cifras."],[`${R(2,90)}.0`,"float","El punto decimal lo hace `float`, aunque el decimal sea 0."],[`${R(1,9)*2} / 2`,"float","El operador `/` devuelve `float`, aunque la división sea exacta."],[`${R(5,19)} // 2`,"int","Con operandos enteros, `//` devuelve un entero."],[`str(${R(2,90)})`,"str","`str(...)` obtiene la representación como texto."],[`int("${R(2,90)}")`,"int","`int(...)` convierte el texto en entero."],[`float("${R(2,90)}")`,"float","`float(...)` devuelve un número de coma flotante."],[`bool("False")`,"bool","`bool(...)` devuelve un valor lógico."],[`"${R(2,9)}" + "${R(2,9)}"`,"str","Sumar dos cadenas las une: el resultado es otra cadena."],[`${R(2,9)} >= 5`,"bool","Una comparación da `True` o `False`, que son `bool`."]]);
 return{q:"¿De qué tipo es `dato` después de ejecutar esta línea?",code:`dato = ${e}`,a:t,w:["int","float","str","bool"],run:`dato = ${e}\nprint(type(dato).__name__)`,why:y,fam:e.replace(/\d+/g,"")}});
G("13",()=>{const[e,r,y]=pick([['bool("False")',true,"Es una cadena con contenido, así que es verdadera, diga lo que diga el texto."],['bool("")',false,"Una cadena vacía se considera falsa."],['bool("0")',true,"`\"0\"` es una cadena no vacía: verdadera."],['bool(" ")',true,"Un espacio ya es contenido: la cadena no está vacía."],['bool("no")',true,"Cualquier cadena con contenido es verdadera."],['bool(" ".strip())',false,"`strip()` quita el espacio y queda la cadena vacía, que es falsa."],['"Sí" == "sí"',false,"Las mayúsculas cuentan: son cadenas distintas. Por eso se normaliza con `lower()`."],['" Sí ".strip().lower() == "sí"',true,"`strip()` quita los espacios exteriores y `lower()` pasa a minúsculas."],['" Sí ".lower() == "sí"',false,"Falta `strip()`: siguen los espacios exteriores."],['"7" == 7',false,"Una cadena y un entero no son iguales aunque se parezcan."]]);
 return{q:`¿Qué muestra \`print(${e})\`?`,a:py(r),w:["True","False","TypeError","ValueError","None"],run:`print(${e})`,why:y,fam:e,mono:1}});
G("13",()=>{const a=R(1,9),b=R(1,9),c=R(2,8),d=R(2,8),o=pick(["and","or"]),A=a>c,B=b>d,r1=o==="and"?A&&B:A||B,n=pick(["a","b"]),r2=n==="a"?!A:!B;
 return{code:`a = ${a}
b = ${b}
print(a > ${c} ${o} b > ${d})
print(not ${n} > ${n==="a"?c:d})`,a:S(py(r1),py(r2)),w:[S(py(!r1),py(r2)),S(py(r1),py(!r2)),S(py(!r1),py(!r2))],why:`\`a > ${c}\` es ${py(A)} y \`b > ${d}\` es ${py(B)}. \`and\` exige ambas, \`or\` se conforma con alguna y \`not\` invierte.`}});
G("13",()=>{const k=R(1,2),b=k+2,r=[];for(let p=0;p<b;p++)r.push(p<k?"Completo":"Disponible");const L=(a,f=0)=>a.map((x,i)=>`${i+f}: ${x}`).join("\n");
 return{code:`for plazas in range(0, ${b}):
    if plazas < ${k}:
        estado = "Completo"
    else:
        estado = "Disponible"
    print(f"{plazas}: {estado}")`,a:L(r),w:[L([...r,"Disponible"]),L(r.slice(1),1),L(r.map(x=>x[0]==="C"?"Disponible":"Completo")),L(r.map((x,i)=>i<=k?"Completo":"Disponible"))],why:`\`range(0, ${b})\` da de 0 a ${b-1}. Mientras \`plazas < ${k}\` entra en el \`if\`; después, en el \`else\`. \`print\` está en el bucle: una línea por vuelta.`}});
G("14",()=>{const b=pick([2,3,4,5]),a=R(7,29);if(a%b===0)return null;const q=Math.floor(a/b),m=a%b,e=`print(${a} // ${b}, ${a} % ${b})`;return{q:`¿Qué muestra \`${e}\`?`,a:`${q} ${m}`,w:[`${m} ${q}`,`${q+1} ${m}`,`${q} 0`,`${q}.0 ${m}`,`${q} ${b-m===m?m+1:b-m}`],run:e,why:`\`//\` da el cociente redondeado hacia abajo (${q}) y \`%\` el resto: ${b} × ${q} + ${m} = ${a}.`,mono:1}});
G("14",()=>{const a=pick([3,5,7,9,11,13,15]),f=-Math.ceil(a/2);return R(0,1)?{q:`¿Qué muestra \`print(-${a} // 2)\`?`,a:f,w:[f+1,-a/2,-f,fl(f)],run:`print(-${a} // 2)`,why:`\`//\` redondea siempre hacia abajo, al entero menor: -${a/2} baja a ${f}. No se acerca a cero.`,mono:1,fam:1}:{q:`¿Qué muestra \`print(int(-${a/2}))\`?`,a:f+1,w:[f,-a/2,-(f+1),"ValueError"],run:`print(int(-${a/2}))`,why:`\`int\` sobre un float elimina los decimales, acercándose a cero: ${f+1}. En cambio, \`-${a} // 2\` daría ${f}.`,mono:1,fam:2}});
G("14",()=>{const a=R(2,9),b=R(2,9),c=pick([
 [`int("${a}.5")`,"ValueError",[`Muestra ${a}`,`Muestra ${a}.5`,`Muestra ${a+1}`,"TypeError"],`El texto "${a}.5" no representa un entero. Con \`int(${a}.5)\`, sin comillas, sí daría ${a}.`],
 [`int(${a}.5)`,`Muestra ${a}`,[`Muestra ${a+1}`,`Muestra ${a}.5`,"ValueError","TypeError"],"Aquí es un float, no un texto: `int` elimina la parte decimal."],
 [`float("${a}.5")`,`Muestra ${a}.5`,[`Muestra ${a}`,"ValueError","TypeError",`Muestra ${a+1}`],"`float` acepta un texto con punto decimal."],
 [`float("${a},5")`,"ValueError",[`Muestra ${a}.5`,`Muestra ${a}`,"TypeError",`Muestra ${a},5`],"`float` espera punto decimal. Una coma requiere un tratamiento específico."],
 [`int("${a}${b}")`,`Muestra ${a}${b}`,["ValueError",`Muestra ${a+b}`,`Muestra ${a}${b}.0`,"TypeError"],"El texto contiene un entero válido, así que la conversión funciona."],
 [`int("${pick(["hola","veinte","diez","cinco"])}")`,"ValueError",["TypeError","NameError","Muestra 0","Muestra None"],"`int` recibe un texto, que es un tipo admitido, pero su valor no sirve: ValueError."],
 [`"${a}" + ${b}`,"TypeError",[`Muestra ${a+b}`,`Muestra ${a}${b}`,"ValueError","NameError"],"No se puede sumar directamente `str` + `int`: los tipos no son compatibles."],
 [`"${a}" + "${b}"`,`Muestra ${a}${b}`,[`Muestra ${a+b}`,"TypeError","ValueError"],"Son dos cadenas: `+` las une."],
 [`int("${a}") + ${b}`,`Muestra ${a+b}`,[`Muestra ${a}${b}`,"TypeError","ValueError"],"Primero se convierte el texto y después se suman dos enteros."],
 [`int("-${a}")`,`Muestra -${a}`,["ValueError",`Muestra ${a}`,"TypeError"],"Un entero negativo es válido para `int`. Comprobar el rango es otro paso."]]);
 return{q:`¿Qué ocurre con \`print(${c[0]})\`?`,a:c[1],w:c[2],why:c[3],run:`print(${c[0]})`,chk:"muestra",fam:c[3].slice(0,25),mono:1}});
G("14",()=>{const c=R(3,30)*50,u=R(2,5),t=c*u,e=(t/100).toFixed(2);return{code:`precio_centimos = ${c}
unidades = ${u}
total = precio_centimos * unidades
print(f"Total: {total / 100:.2f} EUR")`,a:`Total: ${e} EUR`,w:[`Total: ${fl(t/100)} EUR`,`Total: ${t}.00 EUR`,`Total: ${Math.floor(t/100)} EUR`,`Total: ${(c/100).toFixed(2)} EUR`],why:`${c} × ${u} = ${t} céntimos. Entre 100 son ${fl(t/100)}, y \`:.2f\` lo muestra con dos decimales: ${e}.`}});
G("14",()=>{const v=Number((R(1,9)+pick([.126,.347,.471,.718,.859,.233])).toFixed(3));return{q:"`:.1f` da formato al texto. ¿Qué se muestra en total?",code:`media = ${v}
print(f"{media:.1f}")
print(media)`,a:S(v.toFixed(1),v),w:[S(v.toFixed(1),v.toFixed(1)),S(v,v),S(v.toFixed(2),v),S(Math.round(v),v)],why:"El formato solo afecta al texto mostrado; la variable conserva su valor completo."}});
G("14",()=>{const b=R(2,5),k=R(2,9),e=`print(${b*k} / ${b})`;return{q:`¿Qué muestra \`${e}\`?`,a:k+".0",w:[k,0,`${k}.00`,`${b}.0`],run:e,why:"`/` devuelve un `float` aunque la división sea exacta. En Java, con dos enteros, daría un entero.",mono:1}});
G("14",()=>{const a=R(2,6),b=R(2,6),c=R(2,5),p=R(0,1),e=p?`(${a} + ${b}) * ${c}`:`${a} + ${b} * ${c}`,r=p?(a+b)*c:a+b*c;return{q:`¿Qué muestra \`print(${e})\`?`,a:r,w:[p?a+b*c:(a+b)*c,a+b+c,a*b+c,fl(r)],run:`print(${e})`,why:p?"Los paréntesis obligan a sumar primero.":"La multiplicación se hace antes que la suma.",mono:1}});
G("15",()=>{const n=R(3,10),g=R(0,1),f=x=>g?(x>=9?"Sobresaliente":x>=5?"Aprobado":"Suspenso"):(x>=5?"Aprobado":"Suspenso"),a=g?["9","Sobresaliente","5","Aprobado"]:["5","Aprobado","9","Sobresaliente"];
 return{code:`nota = ${n}
if nota >= ${a[0]}:
    print("${a[1]}")
elif nota >= ${a[2]}:
    print("${a[3]}")
else:
    print("Suspenso")`,a:f(n),w:["Suspenso","Aprobado","Sobresaliente",S(a[1],a[3])],why:`Solo se ejecuta un bloque: el primero que se cumple. ${!g&&n>=9?`Como \`>= 5\` va delante, un ${n} nunca llega al \`elif\`. La condición más restrictiva debería ir primero.`:`Con nota ${n} el resultado es ${f(n)}.`}`}});
G("15",()=>{const n=pick([40,50,60,99,100,120,200,80]),d=n>=100?.1:n>=50?.05:0,f=x=>(n*(1-x)).toFixed(2);return{code:`importe = ${n}
if importe >= 100:
    descuento = 0.10
elif importe >= 50:
    descuento = 0.05
else:
    descuento = 0
print(f"{importe * (1 - descuento):.2f}")`,a:f(d),w:[f(.1),f(.05),f(0),f(.15)],why:`Con ${n} se aplica un único tramo: ${d*100} %. Los límites 50 y 100 están incluidos por el \`>=\`.`}});
G("15",()=>{const a=R(1,3),b=a+R(3,4);let s=0;for(let i=a;i<b;i++)s+=i;return{code:`total = 0
for n in range(${a}, ${b}):
    total += n
print(total)`,a:s,w:[s+b,b-a,s-a,b-1],why:`Suma los valores de ${a} a ${b-1}; el ${b} queda excluido. Un acumulador conserva la suma entre vueltas.`}});
G("15",()=>{const v=notas(3,2,10),s=sum(v),m=(s/3).toFixed(1);return{code:`notas = ${py(v)}
suma = 0
for nota in notas:
    suma += nota
media = suma / len(notas)
print(f"Media: {media:.1f}")`,a:`Media: ${m}`,w:[`Media: ${(s/3).toFixed(2)}`,`Media: ${Math.floor(s/3)}`,`Media: ${s}.0`,`Media: ${(s/2).toFixed(1)}`],why:`La suma es ${s} y hay 3 notas: ${s} / 3, mostrado con un decimal, es ${m}.`}});
G("15",()=>{const v=sample([1,2,3,4,5,6,7,8,9],5),i=R(1,3),x=v[i],b=R(0,1),A=v.slice(0,i),C=v.filter(y=>y!==x);
 return{code:`for n in ${py(v)}:
    if n == ${x}:
        ${b?"break":"continue"}
    print(n)`,a:S(...(b?A:C)),w:[S(...v),S(...(b?C:A)),S(...v.slice(0,i+1)),S(...v.slice(i+1))],why:b?`\`break\` termina el bucle al llegar al ${x}: ni el ${x} ni los siguientes se muestran.`:`\`continue\` salta solo el resto de esa vuelta: falta el ${x}, pero el bucle sigue.`,fam:b}});
G("15",()=>{const v=sample([1,2,3,4,5,6,7,8,9],4),i=R(1,2),x=v[i],b=R(0,1),A=sum(v.slice(0,i)),C=sum(v)-x;
 return{code:`total = 0
for n in ${py(v)}:
    if n == ${x}:
        ${b?"break":"continue"}
    total += n
print(total)`,a:b?A:C,w:[sum(v),b?C:A,A+x,x],why:b?`\`break\` sale del bucle antes de sumar el ${x} y ya no se suma nada más.`:`\`continue\` solo se salta la suma del ${x}; los demás se suman.`,fam:b}});
G("15",()=>{const a=R(0,4),s=R(2,4),l=R(9,15);let n=a;while(n<l)n+=s;return{code:`n = ${a}
while n < ${l}:
    n += ${s}
print(n)`,a:n,w:[n-s,l,n+s,l-1,n+1],why:`El bucle se repite mientras \`n < ${l}\`. Con ${n-s} aún se cumple, suma ${s} y llega a ${n}, donde la condición ya es falsa.`}});
G("15",()=>{const n=R(2,5),d=R(0,1);return{q:"¿Cuántas líneas muestra este programa?",code:`for n in range(${n}):
    print("Vuelta")
${d?"    ":""}print("Fin")`,a:d?2*n:n+1,w:[n,n+2,d?n+1:2*n,1,2*n+1],chk:"lineas",why:d?`Los dos \`print\` están indentados: se ejecutan en las ${n} vueltas, ${2*n} líneas.`:`"Vuelta" sale ${n} veces y "Fin", fuera del bucle, una sola.`}});
G("15",()=>{const lo=R(0,5),hi=lo+R(5,10),v=pick(["nota","edad","cantidad"]);return{q:`¿Qué condición admite los valores de ${lo} a ${hi}, ambos incluidos?`,code:`if ____:
    print("Válido")`,a:`${lo} <= ${v} <= ${hi}`,w:[`${lo} < ${v} < ${hi}`,`${v} == ${lo} and ${v} == ${hi}`,`${v} >= ${lo} or ${v} <= ${hi}`,`${lo} <= ${v} < ${hi}`],chk:"fill",tmpl:`r = []\nfor ${v} in range(${lo-2}, ${hi+3}):\n    if ____:\n        r.append(${v})\nprint(r == list(range(${lo}, ${hi}+1)))`,target:"True",why:"`<=` a los dos lados incluye los extremos. Con `<` se pierden, con `==` y `and` es imposible, y con `or` se acepta cualquier número."}});
G("15",()=>{const v=[R(3,5),R(6,9),R(1,4),R(2,8)],m=Math.max(...v);return{code:`notas = ${py(v)}
mayor = notas[0]
for nota in notas:
    if nota > mayor:
        mayor = nota
print(mayor)`,a:m,w:[v[0],v[3],Math.min(...v),sum(v)],why:"Parte de la primera nota y la sustituye cada vez que aparece otra mayor: al final queda el máximo."}});
G("16",()=>{const p=shuffle([...sample(["hola","diez","abc"],R(1,2)),...sample(["-1","11","15","-3"],R(1,2)),...sample(["0","5","7","10","3"],3)]),isn=x=>/^-?\d+$/.test(x),ok=p.filter(x=>isn(x)&&+x>=0&&+x<=10).map(Number),k=R(0,1),m=sum(ok)/ok.length;if(k&&!Number.isInteger(m))return null;
 return{code:`notas = []
for texto in ${src(p)}:
    try:
        nota = int(texto)
    except ValueError:
        continue
    if not 0 <= nota <= 10:
        continue
    notas.append(nota)
print(${k?"sum(notas) / len(notas)":"len(notas)"})`,a:k?fl(m):ok.length,w:k?[sum(ok),fl(m+1),"ValueError",fl(Math.max(0,m-1))]:[p.length,p.filter(isn).length,"ValueError",ok.length-1],why:`Los textos no numéricos fallan en \`int\` y los que salen de 0 a 10 se descartan. Solo entran ${py(ok)}.`,fam:k}});
G("16",()=>{const t=pick(["hola","-1","11","7","0","10","4.5",""]),i=/^-?\d+$/.test(t),r=!i?"Debes escribir un entero":(+t<0||+t>10)?"Fuera de rango":"Aceptada";
 return{code:`texto = "${t}"
try:
    nota = int(texto)
    if 0 <= nota <= 10:
        print("Aceptada")
    else:
        print("Fuera de rango")
except ValueError:
    print("Debes escribir un entero")`,a:r,w:["Debes escribir un entero","Fuera de rango","Aceptada",S("Debes escribir un entero","Fuera de rango")],why:!i?`\`int("${t}")\` provoca ValueError y lo atiende el \`except\`.`:r==="Aceptada"?`Se convierte bien y ${t} está entre 0 y 10, con los extremos incluidos.`:`\`int("${t}")\` funciona: es un entero válido. Lo que falla es la segunda comprobación, el rango.`,fam:t}});
G("16",()=>{const x=R(1,8),b=sample(["hola","-2","abc","99"],R(1,2)),p=[...b,String(x),String(x+1)];return{q:"`entradas` simula lo que va escribiendo el usuario. ¿Qué se muestra al final?",code:`entradas = ${src(p)}
intentos = 0
for texto in entradas:
    intentos += 1
    try:
        cantidad = int(texto)
    except ValueError:
        continue
    if 1 <= cantidad <= 20:
        break
print(intentos, cantidad)`,a:`${b.length+1} ${x}`,w:[`${p.length} ${x+1}`,`1 ${x}`,`${b.length+2} ${x}`,`${b.length+1} ${x+1}`],why:`Se rechaza${b.length>1?"n 2 entradas":" 1 entrada"}; la siguiente, "${x}", es válida y ejecuta \`break\`. Aquí se cuentan todos los intentos, también los fallidos.`}});
G("17",()=>{const n=R(2,9),c=pick([
 ["NameError",`total = ${n}\nprint(tota1)`,"El nombre `tota1` no coincide con el definido, `total`."],["NameError",`contador = ${n}\nprint(Contador + 1)`,"Python distingue mayúsculas: `Contador` no está definido."],
 ["TypeError",`edad = "${n}"\nprint(edad + 1)`,"Se intenta sumar `str` + `int`: tipos incompatibles."],["TypeError",`print("Total: " + ${n})`,"No se puede unir texto con un entero usando `+`. Usa una f-string o `str(...)`."],
 ["ValueError",`texto = "${pick(["tres","hola","4.5"])}"\nprint(int(texto))`,"`int` admite texto, pero este valor no representa un entero."],
 ["ZeroDivisionError",`notas = []\nprint(sum(notas) / len(notas))`,"La lista está vacía: `len` da 0 y se divide entre cero."],
 ["AssertionError",`aprobados = ${n}\nassert aprobados == ${n+1}\nprint("Correcto")`,"La condición del `assert` es falsa, así que lanza AssertionError y no llega al `print`."]]);
 return{q:"¿Qué excepción aparece en la última línea del traceback?",code:c[1],a:c[0],w:["NameError","TypeError","ValueError","ZeroDivisionError","AssertionError"],why:c[2],chk:"err",fam:c[2].slice(0,20)}});
G("17",()=>{const v=notas(3,3,8),c=v.filter(x=>x>=5).length,e=R(0,1)?c:c+1;return{code:`aprobados = 0
for nota in ${py(v)}:
    if nota >= 5:
        aprobados += 1
assert aprobados == ${e}
print("Superada")`,q:"¿Qué ocurre al ejecutarlo?",a:c===e?"Muestra Superada":"AssertionError",w:["Muestra Superada","AssertionError","ValueError","Muestra True","Muestra False"],chk:"muestra",why:`El contador vale ${c}. ${c===e?"La condición es verdadera: `assert` no muestra nada y el programa continúa.":`La condición compara con ${e}, es falsa, y \`assert\` lanza AssertionError.`}`,fam:+(c===e)}});
