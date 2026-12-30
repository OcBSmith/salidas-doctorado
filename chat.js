/* Chat de la web. Mientras CHAT_URL esté vacía, no se muestra. */
const CHAT_URL = "https://chat-salidas-doctorado.ugtsp.workers.dev";
if (CHAT_URL) {
  const crea = (etiqueta, clase = "", texto = "") => {
    const e = document.createElement(etiqueta);
    e.className = clase;
    e.textContent = texto;
    return e;
  };
  const IDEAS = ["He leído la tesis hace seis meses. ¿Qué pido primero?", "¿Qué necesito para una plaza de ayudante doctor?", "Explícame la Beatriz Galindo", "Se me acaba el contrato predoctoral, ¿qué me corresponde?"];
  /* Solo se enlazan direcciones que ya están en la web: el modelo no puede colar otras */
  const BUENOS = new Set([...CONV.flatMap(c => [c.u, c.u2]), ...RUTAS.flatMap(r => r.p.map(p => p[3])), ...QUIZ.map(q => q[3]), ...[...document.querySelectorAll("a[href^=http]")].map(a => a.getAttribute("href"))].filter(u => u?.startsWith("https://")));

  const boton = crea("button", "ch-abrir", "Pregunta a la IA"); boton.type = "button";
  const caja = crea("dialog", "ch"); caja.setAttribute("aria-label", "Chat con la IA");
  caja.innerHTML = `<div class="ch-cab"><h2>Pregunta a la IA</h2><button type="button" class="ch-nueva">Empezar de nuevo</button><button type="button" class="ch-x" aria-label="Cerrar el chat">×</button></div>
<div class="ch-hilo"></div>
<form class="ch-form"><label class="oculto" for="ch-t">Tu pregunta</label><textarea id="ch-t" rows="2" maxlength="1000" placeholder="Escribe tu pregunta"></textarea><button type="submit">Enviar</button></form>
<p class="ch-aviso">Puede equivocarse: comprueba siempre la convocatoria. No escribas nombres, DNI ni datos de salud. Tu pregunta se envía a NodeClub, que la procesa en la UE; esta web no la guarda.</p>`;
  document.body.append(boton, caja);
  const hilo = caja.querySelector(".ch-hilo"), txt = caja.querySelector("textarea"), env = caja.querySelector("[type=submit]");
  let mensajes = [], corte = null;

  const enlace = (u, t) => {
    if (!BUENOS.has(u)) return t;
    const a = crea("a", "", t);
    a.href = u;
    return a;
  };
  function suelto(p, t) {
    let fin = t.length;
    while (fin && ").,;:".includes(t[fin - 1])) fin--;
    p.append(enlace(t.slice(0, fin), BUENOS.has(t.slice(0, fin)) ? "Ver la fuente" : ""), t.slice(fin));
  }
  const PARTES = /(\*\*[^*]{1,400}\*\*|\[[^\][]{1,300}\]\(https:[^\s()]{1,500}\)|https:\/\/[^\s<>"]{1,500})/;
  function linea(p, s) {
    for (const t of s.split(PARTES)) {
      const corte = t.indexOf("](https:");
      if (t.length > 4 && t.startsWith("**") && t.endsWith("**")) p.append(crea("strong", "", t.slice(2, -2)));
      else if (t.startsWith("[") && corte > 0 && t.endsWith(")")) p.append(enlace(t.slice(corte + 2, -1), t.slice(1, corte)));
      else if (t.startsWith("https://")) suelto(p, t);
      else p.append(t);
    }
  }
  /* Fechas e importes de la respuesta que no aparecen en la web: se avisa para que nadie se fíe de ellos */
  const DATOS = /\b\d{1,2} de (?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)|\b\d{1,3}(?:\.\d{3})+(?= ?€)/g;
  const dia = f => new Date(f).toLocaleDateString("es-ES", { day: "numeric", month: "long", timeZone: "UTC" });
  const sacar = t => t.toLowerCase().replace(/\s/g, " ").replaceAll("1.º de", "1 de").match(DATOS) || [];
  const SABIDOS = new Set([...sacar(document.body.textContent + JSON.stringify([CONV, RUTAS, FIG, QUIZ, TAREAS, GLOS, CASOS, ESTAB, PEDIR])),
    ...CONV.flatMap(c => [...(c.a || []), ...(c.w || []), c.wd]).filter(Boolean).map(dia), dia(new Date())]);
  function repasa(caj, s) {
    const mias = new Set(mensajes.filter(m => m.role === "user").flatMap(m => sacar(m.content)));
    const raros = [...new Set(sacar(s))].filter(x => !SABIDOS.has(x) && !mias.has(x));
    if (!raros.length) return;
    caj.append(crea("p", "ch-ojo", `Ojo, esto no aparece en las fichas de la web: ${raros.join(", ")}. Compruébalo en la fuente antes de fiarte.`));
    hilo.scrollTop = hilo.scrollHeight;
  }
  const VINETA = /^(?:[-*•]|\d{1,2}[.)])\s/;
  function pinta(caj, s) {
    caj.textContent = "";
    let ul = null;
    for (const cruda of s.split("\n")) {
      const l = cruda.trim();
      if (!l) { ul = null; continue; }
      const marca = VINETA.exec(l), e = crea(marca ? "li" : "p");
      linea(e, marca ? l.slice(marca[0].length).trim() : l.replace(/^#{1,6}/, "").trim());
      if (!marca) { ul = null; caj.append(e); continue; }
      if (!ul) { ul = crea("ul"); caj.append(ul); }
      ul.append(e);
    }
  }
  /* Quita el razonamiento interno, si el modelo lo escribe */
  function limpia(s) {
    const i = s.indexOf("<think>"), f = s.indexOf("</think>");
    if (i < 0) return s.trim();
    return (s.slice(0, i) + (f < 0 ? "" : s.slice(f + 8))).trim();
  }
  function trozo(l) {
    if (!l.startsWith("data:")) return "";
    try { return JSON.parse(l.slice(5)).choices?.[0]?.delta?.content || ""; } catch { return ""; }
  }
  function inicio() {
    corte?.abort(); mensajes = []; hilo.textContent = "";
    hilo.append(crea("p", "ch-hola", "Respondo con las fichas de esta web: convocatorias, contratos, acreditación y derechos."));
    const d = crea("div", "ch-ideas");
    IDEAS.forEach(t => { const b = crea("button", "", t); b.type = "button"; b.addEventListener("click", () => { void preguntar(t); }); d.append(b); });
    hilo.append(d);
  }
  async function pedir(signal, alLlegar) {
    const x = await fetch(CHAT_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mensajes }), signal });
    if (!x.ok) throw new Error((await x.json().catch(() => ({}))).error || "La IA no está disponible ahora mismo.");
    const lector = x.body.pipeThrough(new TextDecoderStream()).getReader();
    let resto = "", s = "", fin = false;
    while (!fin) {
      const { value, done } = await lector.read();
      fin = done;
      const ls = (resto + (value || "") + (done ? "\n" : "")).split("\n");
      resto = ls.pop();
      s += ls.map(trozo).join("");
      alLlegar(limpia(s));
    }
    if (!limpia(s)) throw new Error("La IA no ha respondido. Prueba a preguntarlo de otra forma.");
    return limpia(s);
  }
  async function preguntar(cruda) {
    const t = cruda.trim();
    if (!t || env.disabled) return;
    hilo.querySelector(".ch-ideas")?.remove();
    mensajes.push({ role: "user", content: t });
    const r = crea("div", "ch-ia");
    r.append(crea("p", "ch-esp", "Consultando las fichas. Puede tardar medio minuto…"));
    hilo.append(crea("div", "ch-yo", t), r);
    hilo.scrollTop = hilo.scrollHeight;
    txt.value = "";
    env.disabled = true;
    const mia = new AbortController();
    corte = mia;
    try {
      const s = await pedir(mia.signal, ver => {
        if (!ver || mia.signal.aborted) return;
        const abajo = hilo.scrollHeight - hilo.scrollTop - hilo.clientHeight < 80;
        pinta(r, ver);
        if (abajo) hilo.scrollTop = hilo.scrollHeight;
      });
      if (!mia.signal.aborted) { repasa(r, s); mensajes.push({ role: "assistant", content: s }); }
    } catch (e) {
      if (mia.signal.aborted) return;
      mensajes.pop();
      r.className = "ch-ia ch-mal";
      txt.value = t;
      r.textContent = e instanceof TypeError ? "No hay conexión con la IA. Revisa tu red y vuelve a enviar la pregunta." : e.message;
    }
    if (corte === mia) env.disabled = false;
    if (matchMedia("(min-width:700px)").matches) txt.focus();
  }
  hilo.setAttribute("role", "log");
  boton.addEventListener("click", () => { caja.show(); boton.hidden = true; txt.focus(); });
  const cierra = () => { caja.close(); boton.hidden = false; boton.focus(); };
  caja.querySelector(".ch-x").addEventListener("click", cierra);
  caja.addEventListener("keydown", e => { if (e.key === "Escape") cierra(); });
  caja.querySelector(".ch-nueva").addEventListener("click", () => { inicio(); env.disabled = false; txt.focus(); });
  caja.querySelector("form").addEventListener("submit", e => { e.preventDefault(); void preguntar(txt.value); });
  txt.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); void preguntar(txt.value); } });
  inicio();
}
