/* Chat de la web. Mientras CHAT_URL esté vacía, no se muestra. */
const CHAT_URL = "";
if (CHAT_URL) {
  const crea = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const IDEAS = ["He leído la tesis hace seis meses. ¿Qué pido primero?", "¿Qué necesito para una plaza de ayudante doctor?", "Explícame la Beatriz Galindo", "Se me acaba el contrato predoctoral, ¿qué me corresponde?"];
  /* Solo se enlazan direcciones que ya están en la web: el modelo no puede colar otras */
  const BUENOS = new Set([...CONV.flatMap(c => [c.u, c.u2]), ...RUTAS.flatMap(r => r.p.map(p => p[3])), ...QUIZ.map(q => q[3]), ...[...document.querySelectorAll("a[href^=http]")].map(a => a.getAttribute("href"))].filter(u => u && u.startsWith("https://")));

  const boton = crea("button", "ch-abrir", "Pregunta a la IA"); boton.type = "button";
  const caja = crea("dialog", "ch"); caja.setAttribute("aria-label", "Chat con la IA");
  caja.innerHTML = `<div class="ch-cab"><h2>Pregunta a la IA</h2><button type="button" class="ch-nueva">Empezar de nuevo</button><button type="button" class="ch-x" aria-label="Cerrar el chat">×</button></div>
<div class="ch-hilo"></div>
<form class="ch-form"><label class="oculto" for="ch-t">Tu pregunta</label><textarea id="ch-t" rows="2" maxlength="1000" placeholder="Escribe tu pregunta"></textarea><button type="submit">Enviar</button></form>
<p class="ch-aviso">Puede equivocarse: comprueba siempre la convocatoria. No escribas nombres, DNI ni datos de salud. Tu pregunta se envía a NodeClub, que la procesa en la UE; esta web no la guarda.</p>`;
  document.body.append(boton, caja);
  const hilo = caja.querySelector(".ch-hilo"), txt = caja.querySelector("textarea"), env = caja.querySelector("[type=submit]");
  let mensajes = [], corte = null;

  function linea(p, s) {
    s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https:[^\s)]+\)|https:\/\/[^\s<>"]+)/).forEach(t => {
      let m;
      if ((m = t.match(/^\*\*(.+)\*\*$/))) p.append(crea("strong", "", m[1]));
      else if (/^(\[|https:)/.test(t)) {
        m = t.match(/^\[([^\]]+)\]\((.+)\)$/);
        const cola = m ? "" : (t.match(/[).,;:]+$/) || [""])[0];
        const u = m ? m[2] : t.slice(0, t.length - cola.length);
        if (BUENOS.has(u)) { const a = crea("a", "", m ? m[1] : "Ver la fuente"); a.href = u; p.append(a, cola); }
        else p.append(m ? m[1] : "", cola);
      } else p.append(t);
    });
  }
  function pinta(caj, s) {
    caj.textContent = ""; let ul = null;
    s.split("\n").forEach(l => {
      const v = l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
      if (v) { if (!ul) caj.append(ul = crea("ul")); const li = crea("li"); linea(li, v[1]); ul.append(li); }
      else { ul = null; if (l.trim()) { const p = crea("p"); linea(p, l.replace(/^#+\s*/, "")); caj.append(p); } }
    });
  }
  function inicio() {
    corte?.abort(); mensajes = []; hilo.textContent = "";
    hilo.append(crea("p", "ch-hola", "Respondo con las fichas de esta web: convocatorias, contratos, acreditación y derechos."));
    const d = crea("div", "ch-ideas");
    IDEAS.forEach(t => { const b = crea("button", "", t); b.type = "button"; b.addEventListener("click", () => preguntar(t)); d.append(b); });
    hilo.append(d);
  }
  async function preguntar(t) {
    t = t.trim(); if (!t || env.disabled) return;
    hilo.querySelector(".ch-ideas")?.remove();
    mensajes.push({ role: "user", content: t });
    hilo.append(crea("div", "ch-yo", t));
    const r = crea("div", "ch-ia"); r.append(crea("p", "ch-esp", "Consultando las fichas…")); hilo.append(r);
    hilo.scrollTop = hilo.scrollHeight; txt.value = ""; env.disabled = true;
    const mia = corte = new AbortController(); let s = "";
    try {
      const x = await fetch(CHAT_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mensajes }), signal: mia.signal });
      if (!x.ok) throw new Error((await x.json().catch(() => ({}))).error || "La IA no está disponible ahora mismo.");
      const lector = x.body.pipeThrough(new TextDecoderStream()).getReader(); let resto = "";
      for (;;) {
        const { value, done } = await lector.read();
        resto += value || (done ? "\n" : "");
        const ls = resto.split("\n"); resto = ls.pop();
        for (const l of ls) {
          if (!l.startsWith("data:")) continue;
          try { s += JSON.parse(l.slice(5)).choices?.[0]?.delta?.content || ""; } catch {}
        }
        const ver = s.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").trim();
        if (ver) { const abajo = hilo.scrollHeight - hilo.scrollTop - hilo.clientHeight < 80; pinta(r, ver); if (abajo) hilo.scrollTop = hilo.scrollHeight; }
        if (done) { s = ver; break; }
      }
      if (!s) throw new Error("La IA no ha respondido. Prueba a preguntarlo de otra forma.");
      mensajes.push({ role: "assistant", content: s });
    } catch (e) {
      if (mia.signal.aborted) return;
      mensajes.pop(); r.className = "ch-ia ch-mal"; txt.value = t;
      r.textContent = e instanceof TypeError ? "No hay conexión con la IA. Revisa tu red y vuelve a enviar la pregunta." : e.message;
    } finally { if (corte === mia) { env.disabled = false; hilo.setAttribute("aria-busy", "false"); } }
    if (matchMedia("(min-width:700px)").matches) txt.focus();
  }
  hilo.setAttribute("role", "log");
  boton.addEventListener("click", () => { caja.show(); boton.hidden = true; txt.focus(); });
  const cierra = () => { caja.close(); boton.hidden = false; boton.focus(); };
  caja.querySelector(".ch-x").addEventListener("click", cierra);
  caja.addEventListener("keydown", e => { if (e.key === "Escape") cierra(); });
  caja.querySelector(".ch-nueva").addEventListener("click", () => { inicio(); env.disabled = false; txt.focus(); });
  caja.querySelector("form").addEventListener("submit", e => { e.preventDefault(); preguntar(txt.value); });
  txt.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); preguntar(txt.value); } });
  inicio();
}
