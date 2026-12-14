"""Ejecuta en Python real cada pregunta de código: la respuesta debe coincidir y ningún distractor puede ser también correcto.
Uso: node construir.mjs --muestra qs.json 60  &&  python comprobar.py qs.json"""
import collections, contextlib, io, json, os, subprocess, sys, tempfile

qs = json.load(open(sys.argv[1], encoding="utf-8"))


def correr(src):
    b = io.StringIO()
    try:
        c = compile(src, "x", "exec")
    except SyntaxError:
        return "", "SyntaxError"
    try:
        with contextlib.redirect_stdout(b):
            exec(c, {"__name__": "__main__"})
    except Exception as e:
        return b.getvalue().rstrip("\n"), type(e).__name__
    return b.getvalue().rstrip("\n"), None


cache = {}


def archivos(files, cmd):
    k = json.dumps([files, cmd])
    if k not in cache:
        with tempfile.TemporaryDirectory() as d:
            for n, s in files.items():
                open(os.path.join(d, n), "w", encoding="utf-8").write(s)
            r = subprocess.run([sys.executable, cmd], cwd=d, capture_output=True, text=True)
            cache[k] = r.stdout.rstrip("\n") if r.returncode == 0 else "ERR " + r.stderr[-200:]
    return cache[k]


mal = collections.Counter()
ej = {}


def falla(q, real):
    mal[q["id"]] += 1
    ej.setdefault(q["id"], (q["q"], q.get("code"), q["a"], real, q["w"]))


for q in qs:
    k = q.get("chk", "out")
    src = q.get("run") or q.get("code", "")
    n = len(q["w"])
    if k in ("out", "err", "muestra", "muestraerr", "lineas", "nada", "clase", "errono", "explica"):
        out, err = correr(src)
        if k == "out":
            real = err or out
        elif k == "explica":
            real = "\n".join(x for x in (out, err) if x)
        elif k == "errono":
            real = err or "Ninguna, funciona"
        elif k == "err":
            real = err
        elif k == "muestra":
            real = err or "Muestra " + out
        elif k == "muestraerr":
            real = f"Muestra {out} y después {err}" if err and out else err or "Muestra " + out
        elif k == "lineas":
            real = str(len(out.split("\n")))
        elif k == "nada":
            real = err or out or "No muestra nada"
        else:
            real = "Error de sintaxis" if err == "SyntaxError" else "Error de ejecución" if err else "Error lógico"
        if real != q["a"] or real in q["w"]:
            falla(q, real)
        continue
    if k in ("fill", "fillx"):
        t = q.get("tmpl") or q["code"]
        res = [correr(t.replace("____", o)) for o in [q["a"]] + q["w"]]
        ok = [e is None and (k == "fillx" or o == q["target"]) for o, e in res]
    elif k == "files":
        real = archivos(q["files"], q["cmd"])
        ok = [real == o for o in [q["a"]] + q["w"]]
    elif k == "imp":
        mod = {q["m"] + ".py": f"def {q['f']}(n):\n    return n\n"}
        ok = [not archivos({**mod, "z.py": q["code"] + f"\nprint({o})"}, "z.py").startswith("ERR") for o in [q["a"]] + q["w"]]
    elif k == "name":
        real = archivos({q["m"] + ".py": "print(__name__)", "z.py": "import " + q["m"]}, q["m"] + ".py" if q["dir"] else "z.py")
        ok = [f'"{real}"' == o for o in [q["a"]] + q["w"]]
    else:
        ok = ["chk desconocido"]
    if ok != [True] + [False] * n:
        falla(q, ok)

print(len(qs), "preguntas comprobadas,", sum(mal.values()), "con error")
for g, e in ej.items():
    print("=====", g, mal[g])
    for x in e:
        print(x)
sys.exit(bool(mal))
