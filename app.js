{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const F = s => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
const masA = (f, n) => new Date(f.getFullYear() + n, f.getMonth(), f.getDate());
const MES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const lar = f => `${f.getDate()} de ${MES[f.getMonth()]} de ${f.getFullYear()}`;
const dm = f => `${f.getDate()} ${MES[f.getMonth()].slice(0, 3)}`;
const eur = n => Math.round(n).toLocaleString("es-ES", { useGrouping: "always" }) + " €";
const ahora = new Date(), HOY = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
const dias = f => Math.round((f - HOY) / 864e5);
const cuando = n => n === 0 ? "hoy" : n === 1 ? "mañana" : `en ${n} días`;
const leer = (k, x) => { try { return JSON.parse(localStorage.getItem(k)) ?? x; } catch { return x; } };
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/* Estado de cada convocatoria según la fecha de hoy */
function estado(c) {
  if (!c.a) return "co";
  const [i, f] = c.a.map(F);
  return HOY < i ? "pr" : HOY <= f ? "ab" : "ce";
}
const ETI = { ab: "Abierta", pr: "Se abre pronto", ce: "Cerrada", co: "Por consultar" };
function plazo(c) {
  const s = estado(c);
  if (c.pz && (c.ap || !c.a)) return c.pz;
  const [i, f] = c.a.map(F);
  return `${s === "ce" ? "Fue del" : "Del"} ${lar(i)} al ${lar(f)}${c.hora && s !== "ce" ? `, ${c.hora}` : ""}`;
}
/* Una previsión caduca cuando pasa el año que anuncia */
const prev = c => c.nx && estado(c) === "ce" && +c.nx.match(/20\d\d/)?.[0] >= HOY.getFullYear() ? `Previsión: ${c.nx}` : "";

/* Glosario: {clave|palabra} se convierte en un enlace que abre la definición */
const glosar = t => t.replace(/\{(\w{1,12})\|([^{}|]{1,60})\}/g, (_, k, x) => `<a class="glo" href="#palabras" data-g="${k}">${x}</a>`);
document.querySelectorAll(".ideas dd, .puerta li, #estabilizacion .columnas p, #convocatorias .intro").forEach(e => { e.innerHTML = glosar(e.innerHTML); });
$("#glosario").innerHTML = Object.entries(GLOS).sort(([, a], [, b]) => a[0].localeCompare(b[0], "es")).map(([k, [t]]) => `<button type="button" class="glo" data-g="${k}">${t}</button>`).join("");
document.addEventListener("click", e => {
  const b = e.target.closest(".glo"); if (!b) return;
  e.preventDefault();
  const g = $("#glosa"), [t, d] = GLOS[b.dataset.g];
  g.querySelector("h3").textContent = t;
  g.querySelector("p").textContent = d;
  g.showPopover();
  g.querySelector("button").focus();
});

/* Tu caso */
$("#casos").innerHTML = CASOS.map((c, i) => `<button type="button" data-i="${i}">${c[0]}</button>`).join("");
function caso(i) {
  const [, pasos, [ir, texto, amb = "", ruta = ""]] = CASOS[i];
  $$("#casos button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === i));
  $("#caso").innerHTML = `<ol class="tres">${pasos.map(([a, b]) => `<li><b>${a}</b><p>${glosar(b)}</p></li>`).join("")}</ol><p><a class="boton" href="${ir}" data-amb="${amb || ""}" data-ruta="${ruta}">${texto}</a></p>`;
}
$("#casos").addEventListener("click", e => { const b = e.target.closest("button"); if (b) caso(+b.dataset.i); });
$("#caso").addEventListener("click", e => {
  const a = e.target.closest(".boton"); if (!a) return;
  if (a.dataset.amb) { limpiar(); fil.amb = a.dataset.amb; lista(); }
  if (a.dataset.ruta) parar(+a.dataset.ruta, 0);
});
caso(0);

/* Camino a la plaza fija */
$("#vias").innerHTML = ESTAB.map(([t, sub, ay], i) => `<div class="via v${i + 1}"><div class="vt"><h3>${t}</h3><p>${sub}</p></div><div class="vp">${ay.map((a, j) => `<button type="button" data-v="${i}" data-a="${j}"><b>${a[0]}</b><span>${a[1]}</span></button>`).join("")}</div></div>`).join("") + `<div class="meta"><b>Concurso público</b><span>Plaza fija</span></div>`;
function via(i, j) {
  const [n, , x, u, f, id] = ESTAB[i][2][j];
  $$("#vias button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === i && +b.dataset.a === j));
  const ficha = id ? ` <a href="#c-${id}" data-ir="${id}">Ver la ficha</a>` : "";
  $("#via").innerHTML = `<div><h3>${n}</h3><p class="sub">${ESTAB[i][0]}</p></div><div><p>${glosar(x)}</p><p class="enlaces"><a href="${u}">${f}</a>${ficha}</p></div>`;
}
$("#vias").addEventListener("click", e => { const b = e.target.closest("button"); if (b) via(+b.dataset.v, +b.dataset.a); });
via(0, 0);
$("#pasos-pedir").innerHTML = PEDIR.map(([a, b]) => `<li><b>${a}</b><p>${glosar(b)}</p></li>`).join("");

/* Plano */
const plano = $("#plano"), VIA = [];
plano.innerHTML = `<svg aria-hidden="true"></svg>` + RUTAS.map((r, i) =>
  `<div class="ruta" data-r="${i}"><b>${r.n}</b>${r.p.map((p, j) => `<button type="button" class="est" style="--i:${j}" data-r="${i}" data-p="${j}" aria-pressed="false">${p[0]}</button>`).join("")}</div>`).join("");
$("#lineas").innerHTML = RUTAS.map((r, i) => `<button type="button" data-r="${i}">${r.n}</button>`).join("");
function trazar() {
  const s = plano.querySelector("svg"), h = plano.clientHeight, m = h / 2;
  if (!h || getComputedStyle(s).display === "none") return;
  s.innerHTML = $$(".ruta").map(r => {
    const y = r.offsetTop + r.offsetHeight / 2;
    return `<path pathLength="1" d="M14 ${m}C66 ${m} 48 ${y} 104 ${y}" fill="none" stroke="#fff" stroke-width="6"/>`;
  }).join("") + `<circle cx="16" cy="${m}" r="24" fill="#fff"/><text x="16" y="${m + 5}" text-anchor="middle" font-weight="800" font-size="14" fill="#A50D20">Tesis</text>`;
}
new ResizeObserver(trazar).observe(plano);
function parar(r, p) {
  $$(".est").forEach(b => b.setAttribute("aria-pressed", b.dataset.r == r && b.dataset.p == p));
  $$(".ruta").forEach(x => x.classList.toggle("on", x.dataset.r == r));
  $$("#lineas button").forEach(b => b.setAttribute("aria-pressed", b.dataset.r == r));
  const e = RUTAS[r].p[p];
  $("#parada").innerHTML = `<div><h3>${e[0]}</h3><p class="sub">${e[1]}</p></div><div><p>${e[2]}</p><p><a href="${e[3]}">${e[4]}</a></p></div>`;
}
plano.addEventListener("click", e => { const b = e.target.closest(".est"); if (b) parar(+b.dataset.r, +b.dataset.p); });
$("#lineas").addEventListener("click", e => { const b = e.target.closest("button"); if (b) parar(+b.dataset.r, 0); });
parar(0, 1);

/* Calendario del móvil o del ordenador. Si el plazo solo se conoce de forma aproximada (ap), no se guarda la fecha dudosa */
const AVISO = "Comprueba la fecha en la convocatoria oficial antes de solicitar.";
const compacta = f => `${f.getFullYear()}${String(f.getMonth() + 1).padStart(2, "0")}${String(f.getDate()).padStart(2, "0")}`;
const sigue = f => new Date(f.getFullYear(), f.getMonth(), f.getDate() + 1);
function hitos(c) {
  const s = estado(c), [i, f] = (c.a || []).map(F), h = [];
  if (s === "pr") h.push({ f: i, t: `${/previsto/i.test(c.pz || "") ? "Previsto, se abre:" : "Se abre:"} ${c.n}`, d: 1 });
  if (s === "ab" || (s === "pr" && !c.ap)) h.push({ f, t: `Último día: ${c.n}${c.hora ? ` (${c.hora})` : ""}`, d: 7 });
  return h;
}
function guardaPlazo(c) {
  const h = hitos(c);
  if (!h.length) return "";
  const g = new URLSearchParams({ action: "TEMPLATE", text: h[0].t, dates: `${compacta(h[0].f)}/${compacta(sigue(h[0].f))}`, details: `${plazo(c)}. ${AVISO} ${c.u}` });
  return `<p class="guardar"><button type="button" class="boton" data-cal="${c.id}">Guardar plazo en mi calendario</button> <a href="https://calendar.google.com/calendar/render?${g}">Abrir en Google Calendar</a></p>`;
}
function ics(c) {
  const limpio = t => t.replace(/[\\;,]/g, x => "\\" + x);
  const sello = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const doble = l => { const o = []; let x = ""; for (const k of l) { if (new Blob([x + k]).size > 73) { o.push(x); x = " "; } x += k; } return [...o, x].join("\r\n"); };
  const evento = ({ f, t, d }) => ["BEGIN:VEVENT", `UID:${c.id}-${compacta(f)}@salidas-doctorado`, `DTSTAMP:${sello}`, `DTSTART;VALUE=DATE:${compacta(f)}`, `DTEND;VALUE=DATE:${compacta(sigue(f))}`,
    `SUMMARY:${limpio(t)}`, `DESCRIPTION:${limpio(`${plazo(c)}. ${AVISO} ${c.u}`)}`, `URL:${c.u}`, "TRANSP:TRANSPARENT", "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${limpio(t)}`, `TRIGGER:-P${d}D`, "END:VALARM", "END:VEVENT"];
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//UGT UMA//Salidas doctorado//ES", ...hitos(c).flatMap(evento), "END:VCALENDAR", ""].map(doble).join("\r\n");
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-cal]"); if (!b) return;
  const a = document.createElement("a"), url = URL.createObjectURL(new Blob([ics(CONV.find(c => c.id === b.dataset.cal))], { type: "text/calendar;charset=utf-8" }));
  a.href = url; a.download = `plazo-${b.dataset.cal}.ics`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});

/* Agenda */
const abre = id => { fil.todas = true; lista(); const d = document.getElementById("c-" + id); if (d) { d.open = true; d.scrollIntoView({ block: "center" }); d.querySelector("summary").focus({ preventScroll: true }); } };
{
  const l = CONV.filter(c => ["ab", "pr"].includes(estado(c))).map(c => {
    const s = estado(c), f = F(c.a[s === "ab" ? 1 : 0]); return { c, s, f };
  }).sort((a, b) => a.f - b.f).slice(0, 8);
  $("#proximos").innerHTML = l.map(({ c, s, f }) => `<div class="prox"><div class="f">${dm(f)}</div><div><h3><a href="#c-${c.id}" data-ir="${c.id}">${c.n}</a></h3><p>${plazo(c)}${c.e === "s" ? ". Para trayectorias largas" : ""}</p></div><div class="est-${s}">${s === "ab" ? "Cierra" : "Abre"} ${cuando(dias(f))}<button type="button" class="cal" data-cal="${c.id}" aria-label="Guardar el plazo de ${c.n} en mi calendario">Guardar plazo</button></div></div>`).join("")
    || "<p>No hay plazos conocidos próximamente. Revisa el catálogo: las previsiones te orientan sobre la siguiente edición.</p>";
}
document.addEventListener("click", e => { const a = e.target.closest("[data-ir]"); if (a) { e.preventDefault(); limpiar(); abre(a.dataset.ir); } });

/* Catálogo */
const fil = { amb: "", todas: false }, PRIMERAS = 10, ORD = { ab: 0, pr: 1, ce: 2, co: 3 };
$("#c-amb").innerHTML = [["", "Todos"], ...Object.entries(AMB)].map(([k, v]) => `<button type="button" data-k="${k}">${v}</button>`).join("");
const plano2 = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function lista() {
  const t = plano2($("#c-texto").value.trim()), et = $("#c-etapa").value, es = $("#c-estado").value, cp = $("#c-cp").value;
  $$("#c-amb button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === fil.amb));
  const l = CONV.filter(c => (!fil.amb || c.g === fil.amb) && (!et || c.e === et) && (!es || estado(c) === es) && (!cp || c.cp === +cp)
    && (!t || t.split(/\s+/).every(p => plano2([c.n, c.o, c.q, AMB[c.g], ...c.r].join(" ")).includes(p))))
    .sort((a, b) => ORD[estado(a)] - ORD[estado(b)]);
  $("#c-n").textContent = l.length === 1 ? "1 ficha" : `${l.length} fichas`;
  const corta = !fil.todas && l.length > PRIMERAS + 2;
  $("#mas").hidden = !corta;
  $("#mas").textContent = `Ver las ${l.length} fichas`;
  $("#lista").innerHTML = (corta ? l.slice(0, PRIMERAS) : l).map(c => { const s = estado(c); return `<details id="c-${c.id}"><summary><div><h3>${c.n}</h3><small>${c.o}</small>${c.cp ? `<small class="cp cp${c.cp}">${CP[c.cp][1]}</small>` : ""}</div><div class="pl"><span class="est-${s}">${ETI[s]}</span><br>${prev(c) || plazo(c)}</div></summary>
<div class="det"><div><p>${c.q}</p><p class="din">${c.d}</p><p>${plazo(c)}.</p>${prev(c) ? `<p>${prev(c)}.</p>` : ""}${c.cp ? `<p><b>¿Y al terminar?</b> ${CP[c.cp][0]}. <a href="#estabilizacion">Cómo funciona</a></p>` : ""}</div><div>${c.r.length ? `<ul>${c.r.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}${c.nd ? "<p>No hemos podido contrastar todos los requisitos de la última edición. Consúltalos en la fuente.</p>" : ""}<p><a href="${c.u}">${c.u === FECYT ? "Guía de FECYT" : "Fuente de la convocatoria"}</a>${c.u2 ? ` y <a href="${c.u2}">ficha de requisitos</a>` : ""}</p>${guardaPlazo(c)}</div></div></details>`; }).join("")
    || "<p>Nada encaja con esos filtros. Prueba a quitar alguno.</p>";
}
function limpiar() { fil.amb = ""; fil.todas = false; ["#c-texto", "#c-etapa", "#c-estado", "#c-cp"].forEach(s => { $(s).value = ""; }); lista(); }
$("#c-amb").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { fil.amb = b.dataset.k; fil.todas = false; lista(); } });
["#c-texto", "#c-etapa", "#c-estado", "#c-cp"].forEach(s => $(s).addEventListener("input", () => { fil.todas = false; lista(); }));
$("#mas").addEventListener("click", () => { fil.todas = true; lista(); $$("#lista summary")[PRIMERAS].focus(); });
lista();

/* Buscador personal */
const ID = ["f-fecha", "f-area", "f-post", "f-pre", "f-uma", "f-fuera", "f-cont", "f-disc", "f-cuid"];
const val = i => { const e = document.getElementById(i); return e.type === "checkbox" ? e.checked : e.value; };
function mirar(c, p) {
  /* Pasa a la siguiente edición si la última ya cerró */
  let k = 0;
  if (c.a) while (masA(F(c.a[1]), k) < HOY) k++;
  const mueve = c.sh ? k : 0, faltan = [];
  if (c.salud && p.area !== "salud") return null;
  if (c.stem && p.area === "otra") return null;
  if (c.uma && !p.uma) return null;
  if (c.w) {
    let des = masA(F(p.disc && c.wd ? c.wd : c.w[0]), mueve), has = masA(F(c.w[1]), k);
    if (p.f < des) return p.cuid && p.f >= masA(des, -3) ? { c, t: "duda", x: "Se te pasa la ventana general. Mira si tus cuidados o tu baja la amplían." } : null;
    if (p.f > has) {
      let n = 0; while (p.f > masA(has, n) && n < 15) n++;
      const an = masA(F(c.a[1]), k + n).getFullYear();
      return { c, t: "luego", x: `A partir de la edición de ${an}, si se mantienen los requisitos.` };
    }
  }
  if (c.fuera && !p.fuera) faltan.push("trabajar fuera de España cuando se publique");
  if (c.cont && !p.cont) faltan.push("un contrato a tiempo completo");
  if (c.m && !(p.disc && c.id === "junta")) {
    if (p.post < c.m[1]) faltan.push(`${c.m[1] - p.post} ${c.m[1] - p.post === 1 ? "mes" : "meses"} más fuera después de la tesis`);
    else if (p.pre + p.post < c.m[0]) faltan.push(`${c.m[0] - p.pre - p.post} ${c.m[0] - p.pre - p.post === 1 ? "mes" : "meses"} más fuera`);
  }
  if (faltan.length) return { c, t: "falta", x: (/^([2-9]|1\d)/.test(faltan[0]) ? "Te faltan " : "Te falta ") + faltan.join(" y ") + "." };
  return { c, t: k === 0 ? "ya" : "prox", x: k === 0 ? `${plazo(c)}.` : (prev(c) ? prev(c) + "." : "Pendiente de la próxima edición.") };
}
function buscar() {
  const r = $("#resultado"), v = val("f-fecha");
  if (!v) { r.innerHTML = "<h3>Empieza por la fecha de tu tesis</h3><p>Si aún no la has leído, pon la fecha prevista y planifica con tiempo.</p>"; return; }
  const p = { f: F(v), area: val("f-area"), post: Math.max(0, +val("f-post") || 0), pre: Math.max(0, +val("f-pre") || 0), uma: val("f-uma"), fuera: val("f-fuera"), cont: val("f-cont"), disc: val("f-disc"), cuid: val("f-cuid") };
  const l = CONV.filter(c => c.f).map(c => mirar(c, p)).filter(Boolean);
  const de = t => l.filter(x => x.t === t).sort((a, b) => (a.c.a ? F(a.c.a[0]) : 0) - (b.c.a ? F(b.c.a[0]) : 0));
  const pinta = (t, tit) => { const g = de(t); return g.length ? `<h3>${tit}</h3><ul>${g.map(x => `<li><b><a href="#c-${x.c.id}" data-ir="${x.c.id}">${x.c.n}</a></b><span>${x.x}</span></li>`).join("")}</ul>` : ""; };
  const n = de("ya").length + de("prox").length;
  r.innerHTML = `<h3><span class="gordo">${n}</span>${n === 1 ? "convocatoria encaja" : "convocatorias encajan"} con tu fecha y tus datos</h3>`
    + pinta("ya", "Abiertas o con plazo anunciado") + pinta("prox", "Para la próxima edición, si repite requisitos") + pinta("falta", "Casi") + pinta("duda", "Pregunta por la ampliación") + pinta("luego", "Más adelante")
    + `<h3>Sin ventana desde la tesis</h3><ul><li><b><a href="#carrera">Plazas de ayudante doctor</a></b><span>Basta con el doctorado: no piden acreditación. Salen en la web de cada universidad y en el BOJA.</span></li><li><b><a href="https://www.uma.es/personal-docente-e-investigador">Plazas de la UMA</a></b><span>Servicio de Personal Docente e Investigador.</span></li></ul>
<p class="nota">Es un primer filtro. Cruza fecha de tesis, meses fuera y las casillas que marcas; no comprueba nota, publicaciones, nacionalidad ni el resto de requisitos.</p>`;
}
{
  const g = leer("doc-datos", {});
  ID.forEach(i => { const e = document.getElementById(i); if (g[i] !== undefined) e.type === "checkbox" ? e.checked = g[i] : e.value = g[i]; });
  if (!val("f-fecha")) { const d = new Date(HOY.getFullYear(), HOY.getMonth() - 6, 15); $("#f-fecha").value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-15`; }
  $("#form").addEventListener("input", () => { guardar("doc-datos", Object.fromEntries(ID.map(i => [i, val(i)]))); buscar(); });
  buscar();
}
$$("form").forEach(f => f.addEventListener("submit", e => e.preventDefault()));

/* Figuras y sueldos */
const CAB = ["Figura", "Duración", "Acreditación", "Clase al año", "Sueldo bruto"];
$("#figuras tbody").innerHTML = FIG.map(f => `<tr>${f.map((x, i) => `<td data-l="${CAB[i]}">${x}</td>`).join("")}</tr>`).join("");
$("#sueldos").innerHTML = SUELDOS.map(([n, v, c]) => `<div class="sb${c ? " c" : ""}"><span>${n}</span><i style="width:${v / 475}%">${eur(v)}</i></div>`).join("");

/* Reloj del ayudante doctor */
function reloj() {
  const v = $("#r-ini").value; if (!v) return;
  const i = F(v), n = $("#r-disc").checked ? 8 : 6, y = k => masA(i, k), fin = new Date(y(n) - 864e5);
  $("#hitos").innerHTML = [[lar(i), "Empieza el contrato."], [`Hasta el ${lar(new Date(y(1) - 864e5))}`, "Curso de formación docente inicial de la universidad."], [lar(y(3)), "Evaluación orientativa a mitad de camino. Pide el informe por escrito."],
    [lar(y(n - 2)), "Buen momento para pedir la acreditación. Es un consejo: deja margen a los seis meses de resolución y a los doce de espera si sale mal."], [lar(fin), "Fin máximo del contrato, sin contar interrupciones."]]
    .map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join("");
}
$("#r-ini").value = `${HOY.getFullYear() + (HOY.getMonth() > 7 ? 1 : 0)}-09-01`;
["#r-ini", "#r-disc"].forEach(s => $(s).addEventListener("input", reloj)); reloj();

/* Comprobación de acreditación */
function test() {
  const ap = +$("#t-ap").value || 0, h = +$("#t-h").value || 0, r3 = $("#t-r3").checked, sx = $("#t-sex").checked, ok = [], no = [];
  ($("#t-nueve").checked || $("#t-disp").checked ? ok : no).push($("#t-nueve").checked ? "Tienes los nueve meses fuera. Guarda certificados con fechas." : $("#t-disp").checked ? "Pide la dispensa de los nueve meses y documenta la causa." : "Nueve meses acumulados fuera de la institución de tu tesis. Sirven otra universidad, el CSIC, un hospital, un Torres Quevedo o un posdoc en el extranjero.");
  if (r3) ok.push("El R3 o I3 te da los 50 puntos de investigación.");
  else if (sx) ok.push("El sexenio puede cubrir el mínimo de contribuciones de investigación.");
  else ap >= 5 ? ok.push(`${ap} aportaciones: llegas al mínimo de cinco. Se presentan ocho como máximo, así que elige las mejores.`) : no.push(`${5 - ap} ${5 - ap === 1 ? "aportación" : "aportaciones"} de investigación para llegar a las cinco que ANECA pide como mínimo.`);
  h >= 240 ? ok.push("Superas las 240 horas de docencia de referencia.") : no.push(`${240 - h} horas de docencia para llegar a las 240 (24 créditos).`);
  const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  $("#t-res").innerHTML = (no.length ? `<h3>Lo que te falta</h3>${li(no)}` : "<h3>Tienes lo básico: prepara la solicitud</h3>") + (ok.length ? `<h3>Lo que ya tienes</h3>${li(ok)}` : "") + `<p class="nota">Cumplir los mínimos no garantiza la acreditación. ANECA valora la calidad y el relato de tus méritos.</p>`;
}
$("#test").addEventListener("input", test); test();

/* Indemnización y paro */
function cuentas() {
  const s = Math.max(0, +$("#i-sal").value || 0), a = Math.max(0, +$("#i-an").value || 0);
  $("#i-res").textContent = eur(s / 365 * 12 * a);
  const d = Math.min(2190, Math.max(0, +$("#p-an").value || 0) * 365);
  const t = d < 360 ? 0 : Math.min(720, 120 + 60 * Math.floor((d - 360) / 180));
  $("#p-res").textContent = t ? `${t} días` : "Sin derecho";
}
$("#derechos").addEventListener("input", cuentas); cuentas();

/* Tareas */
{
  const g = leer("doc-tareas", []);
  $("#lista-tareas").innerHTML = TAREAS.map(([a, b], i) => `<label class="ck" for="ta-${i}"><input type="checkbox" id="ta-${i}"${g[i] ? " checked" : ""}><span><b>${a}</b>${b}</span></label>`).join("");
  $("#lista-tareas").addEventListener("change", () => guardar("doc-tareas", TAREAS.map((_, i) => $("#ta-" + i).checked)));
}

/* Juego */
{
  let n = 0, res = [];
  const q = $("#quiz"), pasos = () => `<div class="pasos" aria-hidden="true">${QUIZ.map((_, i) => `<i class="${res[i] === undefined ? "" : res[i] ? "si" : "no"}"></i>`).join("")}</div>`;
  const ver = foco => {
    if (n >= QUIZ.length) {
      const b = res.filter(Boolean).length;
      q.innerHTML = `${pasos()}<p class="preg" tabindex="-1">${b} de ${QUIZ.length}. ${b === QUIZ.length ? "Deberías llevar tú la asesoría." : b >= 7 ? "Te sabes el reglamento mejor que medio departamento." : b >= 4 ? "Vas bien, pero no firmes nada sin preguntar." : "Los pasillos te han mentido. Vuelve arriba y repasa."}</p><div class="bot"><button type="button" data-o="0">Jugar otra vez</button></div>`;
    } else q.innerHTML = `${pasos()}<p>Pregunta ${n + 1} de ${QUIZ.length}</p><p class="preg" tabindex="-1">${QUIZ[n][0]}</p><div class="bot"><button type="button" data-v="1">Verdad</button><button type="button" data-v="0">Bulo</button></div>`;
    if (foco) q.querySelector(".preg").focus({ preventScroll: true });
  };
  q.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.v) {
      const [, v, x, u] = QUIZ[n]; res[n] = +b.dataset.v === v;
      q.querySelector(".pasos").outerHTML = pasos();
      q.querySelector(".bot").outerHTML = `<div class="sol" role="status"><b>${res[n] ? "Acertaste" : "Pues no"}: es ${v ? "verdad" : "un bulo"}.</b><p>${x} <a href="${u}">Fuente</a></p></div><div class="bot"><button type="button" data-s="1">${n + 1 < QUIZ.length ? "Siguiente" : "Ver resultado"}</button></div>`;
      q.querySelector("[data-s]").focus({ preventScroll: true });
    } else { if (b.dataset.s) n++; else { n = 0; res = []; } ver(true); }
  });
  ver();
}
}
