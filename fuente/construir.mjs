// node construir.mjs                      → une todo en "../Test Python SGE.html"
// node construir.mjs index.html           → o en el archivo que indiques
// node construir.mjs --muestra qs.json 60 → 60 preguntas de cada generador para comprobar.py
import fs from "fs";import path from "path";import {fileURLToPath} from "url";
const d=path.dirname(fileURLToPath(import.meta.url)),lee=f=>fs.readFileSync(path.join(d,f),"utf8");
const motor=["gen1.js","gen2.js","gen3.js","teoria.js","extra.js","explica.js","java.js"].filter(f=>fs.existsSync(path.join(d,f))).map(lee).join("\n");
if(process.argv[2]==="--muestra"){
 const {GENS,genera,TEORIA,EXPL,OPC,JAVA_MAL}=new Function(motor+"\nreturn{GENS,genera,TEORIA,EXPL,OPC,JAVA_MAL}")();
 const o=[];for(const g of GENS)for(let i=0;i<+process.argv[4];i++)o.push(genera(g));
 const ej=[...Object.entries(EXPL).flatMap(([t,e])=>e.cosas.map(x=>[t,...x])),...OPC.map(x=>['opc',...x])].filter(x=>x[3]);for(const[t,n,,code,res]of ej)o.push({id:'explica '+t+' '+n,q:n,code,a:res,w:[],chk:'explica'});
 console.log('Java sin encajar:',JAVA_MAL.length,JAVA_MAL.join(', '));for(const[t,e]of Object.entries(EXPL))for(const c of e.cosas)if(c[4])console.log(' ',t,c[0],'=>',c[4]);console.log(ej.length,'ejemplos de teoría,',Object.keys(EXPL).length,'apartados');
 fs.writeFileSync(process.argv[3],JSON.stringify(o));
 console.log(GENS.length,"generadores,",new Set(o.map(q=>q.q+q.code)).size,"preguntas distintas de",o.length);
 // control de la teoría: 3 distractores, sin repetidas y sin que la correcta cante por larga
 const qs=new Set();let larga=0;for(const t of TEORIA){if(t.w.length!==3||new Set([t.a,...t.w]).size!==4)console.log("MAL",t.q);if(qs.has(t.q+t.code))console.log("REPETIDA",t.q);qs.add(t.q+t.code);if(t.w.every(x=>x.length<t.a.length))larga++}
 const c={};for(const t of TEORIA)c[t.u+"."+t.l]=(c[t.u+"."+t.l]||0)+1;
 console.log("teoría:",TEORIA.length,"| la correcta es la más larga en",larga,JSON.stringify(c));
}else{
 const sal=process.argv[2]||path.join(d,"..","Test Python SGE.html");
 fs.writeFileSync(sal,lee("plantilla.html").replace("/*MOTOR*/",()=>motor));console.log(sal,fs.statSync(sal).size);
}
