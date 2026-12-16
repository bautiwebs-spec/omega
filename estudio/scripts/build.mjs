// Construye el Centro de Estudio OMEGA: un único HTML interactivo (sin conexión)
// y una versión imprimible (base del PDF). Independiente de la presentación.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { CHARTS } from './charts.mjs';
import { MAPAS } from '../datos/mapas.mjs';
import { PREGUNTAS, AREAS, NIVELES } from '../datos/preguntas.mjs';
import { TARJETAS } from '../datos/tarjetas.mjs';
import { QUIZ } from '../datos/quiz.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

marked.setOptions({ gfm: true, breaks: false });

const BOX = {
  teoria: 'Teoría general',
  omega: 'En OMEGA',
  dato: 'Dato clave',
  razonar: 'Cómo razonarlo',
  error: 'Error frecuente',
  oral: 'Pregunta oral',
  alerta: 'Atención con las fuentes',
  clave: 'Para recordar',
  plan: 'Planificado vs. realizado',
};

function renderMapa(id) {
  const m = MAPAS[id];
  if (!m) throw new Error('mapa inexistente: ' + id);
  const ramas = m.ramas.map((r) => `<div class="rama"><h5>${esc(r.area)}</h5><ol>${r.pasos.map((p) => `<li>${marked.parseInline(p)}</li>`).join('')}</ol></div>`).join('');
  return `<div class="mapa"><div class="mapa-dec"><span>Decisión</span>${esc(m.decision)}</div><div class="ramas">${ramas}</div>
  ${m.omega ? `<div class="mapa-omega"><b>En OMEGA:</b> ${marked.parseInline(m.omega)}</div>` : ''}
  <div class="mapa-riesgo"><b>Puede no funcionar si…</b><ul>${m.riesgos.map((x) => `<li>${marked.parseInline(x)}</li>`).join('')}</ul></div></div>`;
}

const PH = [];
const hold = (html) => { PH.push(html); return `\n\nPHX${PH.length - 1}XHP\n\n`; };
function restore(html) {
  for (let k = 0; k < 3; k++) html = html.replace(/<p>PHX(\d+)XHP<\/p>|PHX(\d+)XHP/g, (_, a, b) => PH[+(a ?? b)]);
  return html;
}
function preprocess(md) {
  // :::tipo Título opcional  …  :::  (el cuerpo se procesa por separado)
  md = md.replace(/^:::(\w+)[ \t]*(.*)\n([\s\S]*?)^:::[ \t]*$/gm, (_, tipo, titulo, cuerpo) => {
    if (!BOX[tipo]) throw new Error('caja desconocida: ' + tipo);
    const head = `<div class="box-h">${esc(BOX[tipo])}${titulo ? ' · ' + esc(titulo) : ''}</div>`;
    return hold(`<div class="box ${tipo}">${head}<div class="box-b">${restore(marked.parse(preprocess(cuerpo)))}</div></div>`);
  });
  md = md.replace(/\{\{chart:([a-zA-Z]+)\}\}/g, (_, id) => {
    if (!CHARTS[id]) throw new Error('gráfico inexistente: ' + id);
    return hold(CHARTS[id]());
  });
  md = md.replace(/\{\{mapa:([a-zA-Z]+)\}\}/g, (_, id) => hold(renderMapa(id)));
  return md;
}

// ---------- contenido ----------
const files = fs.readdirSync(path.join(root, 'contenido')).filter((f) => f.endsWith('.md')).sort();
const bloques = files.map((f) => {
  const raw = read('contenido/' + f);
  const h1 = raw.match(/^# (.+)$/m)[1].trim();
  const meta = raw.match(/^<!--\s*corto:\s*(.+?)\s*-->/m);
  const id = slug(f.replace(/^\d+_/, '').replace(/\.md$/, ''));
  let html = restore(marked.parse(preprocess(raw.replace(/^<!--.*?-->\n/gm, ''))));
  const secs = [];
  html = html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => {
    const sid = id + '--' + slug(t.replace(/<[^>]+>/g, ''));
    secs.push({ id: sid, t: t.replace(/<[^>]+>/g, '') });
    return `<h2 id="${sid}"><span>${t}</span><label class="done"><input type="checkbox" data-sec="${sid}"> estudiado</label></h2>`;
  });
  html = html.replace(/<h1>(.*?)<\/h1>/, `<h1 id="${id}">$1</h1>`);
  html = html.replace(/<table>/g, '<div class="tw"><table>').replace(/<\/table>/g, '</table></div>');
  const text = raw.replace(/\{\{.*?\}\}/g, '').replace(/[#*>|`:_-]/g, ' ').replace(/\s+/g, ' ');
  return { id, file: f, titulo: h1, corto: meta ? meta[1] : h1, secs, html, text };
});

// índice de búsqueda por sección (h2)
function sectionIndex() {
  const idx = [];
  for (const b of bloques) {
    const parts = b.html.split(/<h2 id="/);
    parts.slice(1).forEach((p) => {
      const sid = p.slice(0, p.indexOf('"'));
      const title = b.secs.find((s) => s.id === sid)?.t || '';
      const txt = p.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').slice(0, 6000);
      idx.push({ b: b.id, s: sid, t: title, bt: b.corto, x: txt });
    });
  }
  return idx;
}

const DATA = { bloques: bloques.map(({ id, titulo, corto, secs }) => ({ id, titulo, corto, secs })), idx: sectionIndex(), preguntas: PREGUNTAS, areas: AREAS, niveles: NIVELES, tarjetas: TARJETAS, quiz: QUIZ };

const css = read('scripts/estilo.css');
const js = read('scripts/app.js');
const articles = bloques.map((b) => `<article class="bloque" data-b="${b.id}" hidden>${b.html}</article>`).join('\n');

const page = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>OMEGA · Centro de estudio</title>
<meta name="description" content="Material de estudio para el examen final oral de Simulación Empresarial — compañía OMEGA.">
<style>${css}</style></head>
<body>
<header class="top">
  <button class="menu-btn" aria-label="Menú" data-act="menu">☰</button>
  <a class="brand" href="#/inicio"><b>Ω OMEGA</b><span>Centro de estudio</span></a>
  <nav class="modes">
    <a href="#/inicio" data-mode="inicio">Inicio</a>
    <a href="#/leer" data-mode="leer">Contenido</a>
    <a href="#/preguntas" data-mode="preguntas">Preguntas</a>
    <a href="#/tarjetas" data-mode="tarjetas">Tarjetas</a>
    <a href="#/quiz" data-mode="quiz">Cuestionario</a>
    <a href="#/oral" data-mode="oral">Simulador oral</a>
    <a href="#/progreso" data-mode="progreso">Progreso</a>
  </nav>
  <div class="search"><input type="search" id="q" placeholder="Buscar (ej.: resultado bruto, Gama, dividendos)" autocomplete="off"><div id="results" hidden></div></div>
  <button class="theme-btn" data-act="theme" aria-label="Cambiar tema">Tema</button>
</header>
<div class="layout">
  <aside id="side"></aside>
  <main id="main">
    <section id="view-inicio" class="view" hidden></section>
    <section id="view-leer" class="view" hidden>${articles}<nav class="pager" id="pager"></nav></section>
    <section id="view-preguntas" class="view" hidden></section>
    <section id="view-tarjetas" class="view" hidden></section>
    <section id="view-quiz" class="view" hidden></section>
    <section id="view-oral" class="view" hidden></section>
    <section id="view-progreso" class="view" hidden></section>
  </main>
</div>
<script>window.OMEGA=${JSON.stringify(DATA).replace(/</g, '\\u003c')};</script>
<script>${js}</script>
</body></html>`;

fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/OMEGA_Centro_de_estudio.html'), page);

// ---------- versión imprimible (PDF) ----------
const lvl = (n) => NIVELES.find((x) => x.n === n);
const qHtml = AREAS.map((a) => {
  const qs = PREGUNTAS.filter((p) => p.area === a.id);
  if (!qs.length) return '';
  return `<h2>${esc(a.t)} (${qs.length})</h2>` + qs.map((p) => `<div class="pq"><div class="pq-h"><span class="tag n${p.nivel}">Nivel ${p.nivel} · ${esc(lvl(p.nivel).t)}</span> <b>${esc(p.id)}.</b> ${esc(p.q)}</div>
  <p><b>Respuesta oral:</b> ${marked.parseInline(p.oral)}</p>
  <p><b>Explicación:</b> ${marked.parseInline(p.desarrollo)}</p>
  <p><b>En OMEGA:</b> ${marked.parseInline(p.omega)}</p>
  <p><b>Datos:</b> ${marked.parseInline(p.datos)}</p>
  <p><b>Repregunta:</b> ${marked.parseInline(p.repregunta)} — <b>Respuesta:</b> ${marked.parseInline(p.rr)}</p>
  <p><b>Errores a evitar:</b> ${marked.parseInline(p.errores)}</p>
  <p class="slide-ref">Diapositiva relacionada: ${esc(p.slide)}</p></div>`).join('');
}).join('');
const cardsHtml = `<div class="cards-print">${TARJETAS.map((t) => `<div class="cp"><b>${esc(t.f)}</b><div>${marked.parseInline(t.b)}</div><small>${esc(t.tema)}</small></div>`).join('')}</div>`;
const quizHtml = QUIZ.map((q, i) => `<div class="pq"><b>${i + 1}. ${esc(q.q)}</b><ol type="a">${q.ops.map((o, k) => `<li${k === q.ok ? ' class="ok"' : ''}>${esc(o)}</li>`).join('')}</ol><p><b>Respuesta: ${'abcd'[q.ok]}.</b> ${marked.parseInline(q.exp)}</p></div>`).join('');

const printPage = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>OMEGA · Material de estudio completo</title>
<style>${css}</style></head><body class="print">
<div class="cover"><div class="omega-mark">Ω</div><h1>OMEGA</h1><p class="cover-sub">Material de estudio para el examen final oral<br>Simulación Empresarial</p>
<p class="cover-team">Violeta Behar · Joaquín Malti · Jeronimo Paterson · Bautista Sequeira</p>
<p class="cover-note">Documento de estudio independiente de la presentación. Versión completa del Centro de estudio interactivo: contenido, banco de ${PREGUNTAS.length} preguntas, ${TARJETAS.length} tarjetas de memoria y ${QUIZ.length} preguntas de opción múltiple con respuesta.</p></div>
<nav class="toc"><h2>Índice</h2><ol>${bloques.map((b) => `<li>${esc(b.titulo)}</li>`).join('')}<li>Banco de preguntas del examen</li><li>Tarjetas de memoria</li><li>Cuestionario de opción múltiple con respuestas</li></ol></nav>
${bloques.map((b) => `<article class="bloque">${b.html.replace(/<label class="done">.*?<\/label>/g, '')}</article>`).join('\n')}
<article class="bloque"><h1>Banco de preguntas del examen</h1><p>${PREGUNTAS.length} preguntas en cinco niveles. Las respuestas orales están escritas para decirse con palabras propias: entender el razonamiento, no memorizar el texto.</p>${qHtml}</article>
<article class="bloque"><h1>Tarjetas de memoria</h1>${cardsHtml}</article>
<article class="bloque"><h1>Cuestionario de opción múltiple</h1>${quizHtml}</article>
</body></html>`;
fs.writeFileSync(path.join(root, 'dist/imprimible.html'), printPage);

const words = bloques.reduce((a, b) => a + b.text.split(' ').length, 0);
console.log(`OK · ${bloques.length} bloques · ${bloques.reduce((a, b) => a + b.secs.length, 0)} secciones · ${PREGUNTAS.length} preguntas · ${TARJETAS.length} tarjetas · ${QUIZ.length} quiz · ~${words} palabras de contenido`);
