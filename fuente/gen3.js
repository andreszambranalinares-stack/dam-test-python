/* BLOQUE 03 */
const OPS=[["duplicar",2],["triplicar",3],["por_cuatro",4]];
G("31",()=>{const[f,k]=pick(OPS),n=R(2,9),m=R(0,1),r=n*k;return{code:`def ${f}(numero):
    ${m?`print(numero * ${k})`:`return numero * ${k}`}

resultado = ${f}(${n})
print(resultado)`,a:m?S(r,"None"):r,w:[r,S(r,r),"None",S(r,"None")],why:m?"La función muestra el cálculo pero no lo devuelve: `resultado` recibe None.":"`return` entrega el valor; solo se muestra una vez, en el `print` exterior.",fam:m}});
G("31",()=>{const[f,k]=pick(OPS),n=R(2,6),x=R(1,5),m=R(0,1),r=n*k;return{q:"¿Qué ocurre al ejecutarlo?",code:`def ${f}(numero):
    ${m?`print(numero * ${k})`:`return numero * ${k}`}

print(${f}(${n}) + ${x})`,a:m?`Muestra ${r} y después TypeError`:`Muestra ${r+x}`,w:[`Muestra ${r} y después TypeError`,`Muestra ${r+x}`,`Muestra ${r}`,`Muestra ${r} y después ${r+x}`],chk:"muestraerr",why:m?"La función devuelve None y no se puede sumar None + entero. Antes de fallar ya se había mostrado el cálculo.":"El valor devuelto puede participar en otros cálculos.",fam:m}});
G("31",()=>{const k=R(0,1),v=notas(3,2,10),s=sum(v);if(s%3)return null;return{code:`def media(valores):
    if not valores:
        raise ValueError("Sin datos")
    return sum(valores) / len(valores)

try:
    resultado = media(${k?py(v):"[]"})
    print(resultado)
except ValueError as error:
    print("Aviso:", error)`,a:k?fl(s/3):"Aviso: Sin datos",w:k?["Aviso: Sin datos",fl(s),S(fl(s/3),"Aviso: Sin datos"),s/3]:["0",S("None","Aviso: Sin datos"),"Aviso: ValueError","ZeroDivisionError"],why:k?"La lista tiene datos, no se lanza nada y la división con `/` devuelve un float.":"`not []` es verdadero: `raise` interrumpe la llamada antes de dividir y el `except` muestra el mensaje.",fam:k}});
G("31",()=>{const a=R(1,9),b=R(1,9);return{q:"Las anotaciones dicen `int`, pero se pasan cadenas. ¿Qué ocurre?",code:`def sumar(a: int, b: int) -> int:
    return a + b

print(sumar("${a}", "${b}"))`,a:`Muestra ${a}${b}`,w:["TypeError",`Muestra ${a+b}`,"ValueError","Muestra None"],chk:"muestra",why:"Python no comprueba las anotaciones al ejecutar: se unen las dos cadenas sin avisar."}});
G("31",()=>{const[f,k]=pick(OPS),n=R(2,5),c=R(0,1);return{q:"¿Qué se muestra en la terminal?",code:`def ${f}(numero):
    print("Calculando")
    return numero * ${k}${c?`\n\n${f}(${n})`:""}`,a:c?"Calculando":"No muestra nada",w:["Calculando","No muestra nada",S("Calculando",n*k),n*k],chk:"nada",why:c?"Se llama a la función y se ve su `print`, pero el valor devuelto no se guarda ni se muestra.":"Definir una función no ejecuta su cuerpo: falta la llamada.",fam:c}});
G("32",()=>{const a=pick(NOM),s=pick(["Buenas","Hey","Saludos"]),k=R(0,2);return{code:`def saludar(nombre, saludo="Hola"):
    return f"{saludo}, {nombre}"

print(${[`saludar("${a}")`,`saludar("${a}", "${s}")`,`saludar("${a}", saludo="${s}")`][k]})`,a:k?`${s}, ${a}`:`Hola, ${a}`,w:[`Hola, ${a}`,k?`${s}, ${a}`:`None, ${a}`,`${a}, ${k?s:"Hola"}`,"TypeError"],why:k?"Se ha proporcionado `saludo`, así que se usa el valor recibido.":"`saludo` se omite y utiliza su valor por defecto.",fam:k}});
const AGR=(sh,c="nombres is None")=>sh?`def agregar(nombre, nombres=[]):
    nombres.append(nombre)
    return nombres`:`def agregar(nombre, nombres=None):
    if ${c}:
        nombres = []
    nombres.append(nombre)
    return nombres`;
G("32",()=>{const n=sample(NOM,R(2,3)),sh=R(0,1),A=S(...n.map((_,i)=>py(n.slice(0,i+1)))),I=S(...n.map(x=>py([x])));return{code:AGR(sh)+"\n\n"+n.map(x=>`print(agregar("${x}"))`).join("\n"),a:sh?A:I,w:[A,I,S(...n.map(()=>py(n))),S(...n.map(()=>"None"))],why:sh?"La lista por defecto se crea una sola vez, al definir la función, y se comparte: cada llamada añade sobre la anterior.":"Al comprobar `is None` dentro, cada llamada sin lista crea la suya: son independientes.",fam:sh}});
G("32",()=>{const[a,b]=sample(NOM,2),sh=R(0,1);return{q:"Los `print` van después de las dos llamadas. ¿Qué se muestra?",code:`${AGR(sh)}

a = agregar("${a}")
b = agregar("${b}")
print(a)
print(a is b)`,a:sh?S(py([a,b]),"True"):S(py([a]),"False"),w:[S(py([a]),"False"),S(py([a,b]),"True"),S(py([a,b]),"False"),S(py([a]),"True")],why:sh?"`a` y `b` son la misma lista por defecto, que ya contiene los dos nombres cuando se muestra.":"Cada llamada creó su propia lista.",fam:sh}});
G("32",()=>{const a=pick(NOM),bad=R(0,1);return{q:"Se pasa una lista vacía de forma explícita. ¿Qué se muestra?",code:`${AGR(0,bad?"not nombres":"nombres is None")}

externa = []
resultado = agregar("${a}", externa)
print(externa)
print(resultado is externa)`,a:bad?S("[]","False"):S(py([a]),"True"),w:[S(py([a]),"True"),S("[]","False"),S(py([a]),"False"),S("[]","True")],why:bad?"`not nombres` también es verdadero con una lista vacía: la sustituye por otra y `externa` se queda sin el cambio.":"`externa` está vacía pero no es None: se añade sobre esa misma lista y se devuelve.",fam:bad}});
G("33",()=>{const[f,k]=pick(OPS),n=R(2,6),r=`Después: ${n*k}`;return{code:`def ${f}(numero):
    print("Dentro")
    return numero * ${k}

print("Antes")
resultado = ${f}(${n})
print("Después:", resultado)`,a:S("Antes","Dentro",r),w:[S("Dentro","Antes",r),S("Antes",r),S("Antes","Dentro","Después: None"),S("Antes",r,"Dentro")],why:"Definir no ejecuta el cuerpo. Primero va el `print` exterior, luego se entra en la función al llamarla y al volver se muestra el resultado."}});
G("33",()=>{const n=pick([3,4,5,6,7,9]),s=R(0,1),c=s?n>5:n>=5,o=s?">":">=";return{code:`def estado(nota):
    if nota ${o} 5:
        return "Aprobado"
    return "Pendiente"

print(estado(${n}))`,a:c?"Aprobado":"Pendiente",w:["Aprobado","Pendiente",S("Aprobado","Pendiente"),"None"],why:`\`return\` termina la llamada: nunca se ejecutan los dos. Con ${n}, la condición \`nota ${o} 5\` es ${py(c)}.`}});
G("33",()=>{const n=R(2,6),e=R(5,20)*10,k=R(2,3),u=R(0,1);return{code:`def calcular(unidades):
    total = unidades * ${k}
    return total

total = ${e}
${u?"total = ":""}calcular(${n})
print(total)`,a:u?n*k:e,w:[e,n*k,e+n*k,"None"],why:u?"Aquí el valor devuelto se guarda en el `total` exterior.":"El `total` de dentro es local. Como el retorno no se guarda, el exterior sigue igual.",fam:u}});
G("33",()=>{const n=R(2,6),k=R(2,4);return{q:"¿Qué ocurre al ejecutarlo?",code:`def calcular(unidades):
    parcial = unidades * ${k}
    return parcial

calcular(${n})
print(parcial)`,a:"NameError",w:[`Muestra ${n*k}`,"Muestra None","TypeError"],chk:"muestra",why:"`parcial` es local a la función: su nombre no existe fuera. Había que guardar el retorno."}});
G("33",()=>{const a=R(1,5),b=R(6,9),k=R(0,2),C=[["valores = ["+b+"]","cambiar(datos)",py([a]),"Asignar al parámetro solo cambia a qué se refiere ese nombre dentro. La lista de fuera no se toca."],[`valores.append(${b})`,"cambiar(datos)",py([a,b]),"`append` modifica la lista que ya existía, que es la misma de fuera."],[`valores.append(${b})`,"datos = cambiar(datos)","None","La función no devuelve nada: al asignar su resultado, `datos` pasa a ser None."]][k];return{code:`def cambiar(valores):
    ${C[0]}

datos = [${a}]
${C[1]}
print(datos)`,a:C[2],w:[py([a]),py([a,b]),py([b]),"None"],why:C[3],fam:k}});
G("33",()=>{const v=notas(R(3,4),3,9),i=R(0,1),c=v.filter(x=>x>=5).length,r=i?(v[0]>=5?1:0):c,x=R(0,1);return{q:"Fíjate en dónde está el `return`. ¿Qué se muestra?",code:`def contar(notas):
    total = 0
    for nota in notas:
        if nota >= 5:
            total += 1
${i?"        ":"    "}return total

print(contar(${py(v)})${x?" + 1":""})`,a:r+x,w:[c+x,v.length+x,x,1+x,c+1+x],why:i?`\`return\` está dentro del bucle: termina en la primera vuelta, con la nota ${v[0]}.`:`\`return\` está fuera del bucle: revisa todas las notas y cuenta ${c}.${x?" El + 1 se suma después al valor devuelto.":""}`,fam:i}});
G("34",()=>{const b=pick([40,80,100,200,60]),p=pick([10,20,25,50]),r=fl(b*(1-p/100)),k=R(0,3);return{code:`def descontar(base, porcentaje=0):
    return base * (1 - porcentaje / 100)

print(${[`descontar(${b})`,`descontar(${b}, ${p})`,`descontar(porcentaje=${p}, base=${b})`,`descontar(${b}, porcentaje=${p})`][k]})`,a:k?r:fl(b),w:[r,fl(b),fl(b*p/100),"TypeError"],why:["`porcentaje` se omite y vale 0: no hay descuento. El resultado es float por el `/`.","Por posición: el primero es `base` y el segundo, `porcentaje`.","Con nombre, el orden de la llamada no importa.","Primero el argumento por posición y después el que lleva nombre: correcto."][k],fam:k}});
G("34",()=>{const a=R(2,6),b=R(3,7),o=R(0,1);if(a===b)return null;return{q:"¿Qué ocurre al ejecutarlo?",code:`def calcular(x):
    return x * 2

def calcular(x, y):
    return x + y

print(calcular(${o?a:a+", "+b}))`,a:o?"TypeError":`Muestra ${a+b}`,w:["TypeError",`Muestra ${a+b}`,`Muestra ${a*2}`,"NameError"],chk:"muestra",why:o?"La segunda definición sustituye a la primera y exige dos argumentos. En Python no hay sobrecarga como en Java.":"Queda vigente la segunda definición, que suma los dos argumentos.",fam:o}});
G("34",()=>{const b=pick([80,-10,100,50]),p=pick([0,25,100,120,-5]),bad=b<0||p<0||p>100,r=fl(b*(1-p/100));return{q:"¿Qué ocurre al ejecutarlo?",code:`def aplicar_descuento(base, porcentaje=0):
    if base < 0 or not 0 <= porcentaje <= 100:
        raise ValueError("Importe o porcentaje inválido")
    return base * (1 - porcentaje / 100)

print(aplicar_descuento(${b}, ${p}))`,a:bad?"ValueError":`Muestra ${r}`,w:["ValueError",`Muestra ${r}`,`Muestra ${fl(b)}`,"Muestra None","TypeError"],chk:"muestra",why:bad?"Un valor queda fuera de los límites y `raise` interrumpe antes del `return`.":"Los dos valores están dentro de los límites (0 y 100 incluidos), así que calcula y devuelve.",fam:bad}});
G("34",()=>{const n=R(2,4);return{code:`def cantidad(codigos):
    return len(codigos)

aula_a = ${src(sample(PCS,n))}
aula_b = []
print(cantidad(aula_a))
print(cantidad(aula_b))`,a:S(n,0),w:[S(n,"None"),S(n,n),S(0,n),S(n,1)],why:"La función trabaja con la lista que recibe en cada llamada; no necesita variables globales."}});
G("34",()=>{const b=pick([80,100,40]),p=pick([10,20,25]),o=pick([[`descontar(porcentaje=${p})`,"TypeError","Falta el argumento obligatorio `base`."],[`descontar(${b}, base=${b})`,"TypeError","`base` recibe dos valores: uno por posición y otro por nombre."],[`descontar(${b}, porcentaje=100)`,"Muestra 0.0","`porcentaje` recibe 100: se descuenta todo."],[`descontar(base=${b})`,`Muestra ${fl(b)}`,"`base` va por nombre y `porcentaje` usa su valor por defecto, 0."]]);return{q:"¿Qué ocurre con esta llamada?",code:`def descontar(base, porcentaje=0):
    return base * (1 - porcentaje / 100)

print(${o[0]})`,a:o[1],w:["TypeError",`Muestra ${fl(b)}`,"Muestra 0.0","ValueError"],chk:"muestra",why:o[2],fam:o[2]}});
G("35",()=>{const n=R(2,9),m=R(2,9),[f,k]=pick(OPS),prot=R(0,1),dir=R(0,1);if(n===m)return null;const files={"operaciones.py":`def ${f}(numero):
    return numero * ${k}

${prot?`if __name__ == "__main__":\n    print(${f}(${n}))`:`print(${f}(${n}))`}`,"main.py":`import operaciones

print(operaciones.${f}(${m}))`};
 return{q:`¿Qué se muestra al ejecutar \`python ${dir?"operaciones.py":"main.py"}\`?`,code:Object.entries(files).map(([a,b])=>`# Archivo ${a}\n${b}`).join("\n\n"),a:dir?n*k:prot?m*k:S(n*k,m*k),w:[n*k,m*k,S(n*k,m*k),S(m*k,n*k)],files,cmd:dir?"operaciones.py":"main.py",chk:"files",why:dir?`Se ejecuta directamente ${prot?"y `__name__` vale `\"__main__\"`":"y no hay bloque protegido"}: se muestra la demostración. \`main.py\` ni se toca.`:prot?"Al importarlo, `__name__` vale `\"operaciones\"`: el bloque protegido no se ejecuta, pero la función queda disponible.":"La demostración está sin proteger: importar ejecuta las instrucciones de nivel superior y aparece antes.",fam:prot+""+dir}});
G("35",()=>{const[f]=pick(OPS),m=pick(["operaciones","calculos","utiles"]),n=R(2,9),k=R(0,1);return{q:"¿Qué llamada es correcta después de esta importación?",code:k?`import ${m}`:`from ${m} import ${f}`,a:k?`${m}.${f}(${n})`:`${f}(${n})`,w:[k?`${f}(${n})`:`${m}.${f}(${n})`,`${m}.py.${f}(${n})`,`${f}.${m}(${n})`,`${m}(${f}, ${n})`],chk:"imp",m,f,why:k?`Con \`import ${m}\` hay que anteponer el nombre del módulo.`:`Con \`from ${m} import ${f}\` la función se usa directamente; el nombre \`${m}\` no queda disponible.`,mono:1,fam:k}});
G("35",()=>{const m=pick(["operaciones","calculos","inventario","utiles"]),k=R(0,1);return{q:k?`Ejecutas \`python ${m}.py\`. ¿Qué vale \`__name__\` dentro de ese archivo?`:`Otro archivo hace \`import ${m}\`. ¿Qué vale \`__name__\` dentro de \`${m}.py\`?`,a:k?'"__main__"':`"${m}"`,w:['"__main__"',`"${m}"`,`"${m}.py"`,'"main"'],chk:"name",m,dir:k,why:k?"En la ejecución directa vale `\"__main__\"`, sea cual sea el nombre del archivo.":"Al importarlo toma el nombre del módulo, sin la extensión `.py`.",mono:1,fam:k}});
G("36",()=>{const k=R(0,1),r=R(0,1),ok=k&&r;return{q:"¿Qué ocurre al ejecutar esta comprobación?",code:`def media(valores):
    if not valores:
        ${r?'raise ValueError("Sin datos")':"return 0"}
    return sum(valores) / len(valores)

try:
    media(${k?"[]":py(notas(2,4,8))})
except ValueError:
    print("Rechazo correcto")
else:
    raise AssertionError("Debía rechazar")`,a:ok?"Muestra Rechazo correcto":"AssertionError",w:["Muestra Rechazo correcto","AssertionError","ValueError","ZeroDivisionError"],chk:"muestra",why:ok?"La lista vacía provoca ValueError, entra en `except` y el `else` no se ejecuta.":"La llamada termina sin excepción, así que se ejecuta el `else` del `try` y lanza AssertionError.",fam:k+""+r}});
G("36",()=>{const l=R(4,18),c=[l,l+1,l-1,l+4];return{q:`La regla es «${l} o más» (\`>= ${l}\`). ¿Qué valor de prueba detecta que alguien ha escrito \`> ${l}\` por error?`,a:l,w:c,run:`print([n for n in ${py(c)} if (n >= ${l}) != (n > ${l})][0])`,why:`Solo el límite exacto, ${l}, da resultados distintos con \`>=\` y con \`>\`. Los demás pasarían igual con las dos.`}});
G("36",()=>{const[a,b,s]=pick([[.1,.2,.3],[.1,.7,.8],[.2,.1,.3],[.7,.1,.8]]);return{code:`obtenido = ${a} + ${b}
esperado = ${s}
print(obtenido == esperado)
print(abs(obtenido - esperado) < 0.000001)`,a:S("False","True"),w:[S("True","True"),S("False","False"),S("True","False")],why:"Los float tienen precisión limitada: la igualdad exacta falla, pero la diferencia es menor que la tolerancia."}});
G("36",()=>{const k=R(0,1);return{q:"¿Qué ocurre al ejecutarlo?",code:`def cantidad(valores):
    total = len(valores)
${k?"    valores.append(0)\n":""}    return total

datos = ${py(sample([4,6,8,9,3],2))}
antes = datos.copy()
assert cantidad(datos) == 2
assert datos == antes
print("Comprobado")`,a:k?"AssertionError":"Muestra Comprobado",w:["AssertionError","Muestra Comprobado","Muestra True","TypeError"],chk:"muestra",why:k?"El retorno es correcto, pero la función modifica la lista recibida: falla el segundo `assert`.":"Se comprueban las dos cosas: el resultado y que la entrada se conserva.",fam:k}});

/* construir preguntas: sol = correcta, w = distractores (siempre 3 o más) */
function genera(g){for(let i=0;i<200;i++){const r=g.fn();if(!r)continue;const a=String(r.a),w=uniq(r.w.map(String)).filter(x=>x!==a);if(w.length<3)continue;return{...r,q:r.q||"¿Qué muestra este programa?",a,w,u:g.u,l:g.l,cod:1,id:g.id+"|"+(r.fam??"")}}throw Error("sin distractores: "+g.id)}
