// Gráficos SVG generados en el build (sin librerías, funcionan sin conexión).
import * as S from '../datos/series.mjs';

const W = 720, H = 320, PL = 56, PR = 124, PT = 24, PB = 40;
const COL = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)'];
const fmt = (v, d = 0) => v.toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function frame(title, body, legend = '', note = '') {
  return `<figure class="chart"><figcaption>${esc(title)}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">${body}</svg>${legend}${note ? `<p class="chart-note">${note}</p>` : ''}</figure>`;
}
function legendHtml(names, cols = COL) {
  return `<div class="legend">${names.map((n, i) => `<span><i style="background:${cols[i % cols.length]}"></i>${esc(n)}</span>`).join('')}</div>`;
}
function axes(min, max, ticks, labels, d = 0, unit = '') {
  const y = (v) => PT + (H - PT - PB) * (1 - (v - min) / (max - min));
  let s = '';
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    s += `<line x1="${PL}" x2="${W - PR}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${PL - 8}" y="${y(v) + 4}" text-anchor="end" class="tick">${fmt(v, d)}${unit}</text>`;
  }
  const step = (W - PL - PR) / (labels.length - 1 || 1);
  labels.forEach((l, i) => { s += `<text x="${PL + i * step}" y="${H - 14}" text-anchor="middle" class="tick">${esc(l)}</text>`; });
  return { s, y, x: (i) => PL + i * step };
}

export function line(title, series, { min, max, ticks = 5, d = 0, unit = '', labels = S.ANIOS, note = '', vd = d } = {}) {
  const names = Object.keys(series);
  const { s, y, x } = axes(min, max, ticks, labels, d, unit);
  let body = s;
  const ends = [];
  names.forEach((n, k) => {
    const pts = series[n].map((v, i) => (v == null ? null : [x(i), y(v)]));
    const segs = pts.filter(Boolean).map((p) => p.join(',')).join(' ');
    body += `<polyline points="${segs}" fill="none" stroke="${COL[k]}" stroke-width="${k === 0 ? 3.2 : 2}" ${n === 'Referencia' ? 'stroke-dasharray="6 5"' : ''}/>`;
    pts.forEach((p, i) => { if (p) body += `<circle cx="${p[0]}" cy="${p[1]}" r="${k === 0 ? 4 : 3}" fill="${COL[k]}"/>`; });
    const last = pts.map((p, i) => [p, i]).filter(([p]) => p).pop();
    if (last) ends.push({ x: last[0][0] + 8, y: last[0][1] + 4, t: `${esc(n)} ${fmt(series[n][last[1]], vd)}${unit}`, c: COL[k] });
    if (k === 0) pts.forEach((p, i) => { if (p && i < pts.length - 1) body += `<text x="${p[0]}" y="${p[1] - 9}" text-anchor="middle" class="val">${fmt(series[n][i], vd)}</text>`; });
  });
  ends.sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
  ends.forEach((e) => { body += `<text x="${e.x}" y="${e.y}" class="lab" fill="${e.c}">${e.t}</text>`; });
  return frame(title, body, legendHtml(names), note);
}

export function bars(title, series, { min = 0, max, ticks = 5, d = 0, unit = '', labels = S.ANIOS, note = '', vd = d } = {}) {
  const names = Object.keys(series);
  const { s, y } = axes(min, max, ticks, labels.map(() => ''), d, unit);
  let body = s;
  const n = labels.length, gw = (W - PL - PR) / n, bw = (gw * 0.7) / names.length;
  labels.forEach((l, i) => {
    const gx = PL + i * gw + gw * 0.15;
    names.forEach((nm, k) => {
      const v = series[nm][i];
      if (v == null) return;
      const yy = y(Math.max(v, min));
      body += `<rect x="${gx + k * bw}" y="${yy}" width="${bw - 2}" height="${y(min) - yy}" fill="${COL[k]}" rx="2"/>`;
      body += `<text x="${gx + k * bw + bw / 2 - 1}" y="${yy - 5}" text-anchor="middle" class="val">${fmt(v, vd)}</text>`;
    });
    body += `<text x="${gx + (bw * names.length) / 2}" y="${H - 14}" text-anchor="middle" class="tick">${esc(l)}</text>`;
  });
  return frame(title, body, legendHtml(names), note);
}

export function stacked(title, series, { max, ticks = 5, labels = S.ANIOS, line: ln, note = '' } = {}) {
  const names = Object.keys(series);
  const { s, y } = axes(0, max, ticks, labels.map(() => ''), 0);
  let body = s;
  const n = labels.length, gw = (W - PL - PR) / n, bw = gw * 0.55;
  labels.forEach((l, i) => {
    const gx = PL + i * gw + (gw - bw) / 2;
    let acc = 0;
    names.forEach((nm, k) => {
      const v = series[nm][i] || 0;
      if (!v) return;
      body += `<rect x="${gx}" y="${y(acc + v)}" width="${bw}" height="${y(acc) - y(acc + v)}" fill="${COL[k]}"/>`;
      acc += v;
    });
    body += `<text x="${gx + bw / 2}" y="${Math.min(y(acc), ln ? y(ln.v[i]) : 1e9) - 7}" text-anchor="middle" class="val">${fmt(acc / 1000)}k</text>`;
    if (ln) body += `<line x1="${gx - 6}" x2="${gx + bw + 6}" y1="${y(ln.v[i])}" y2="${y(ln.v[i])}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/>`;
    body += `<text x="${gx + bw / 2}" y="${H - 14}" text-anchor="middle" class="tick">${esc(l)}</text>`;
  });
  const leg = legendHtml(ln ? [...names, ln.name] : names, ln ? [...COL.slice(0, names.length), 'var(--ink)'] : COL);
  return frame(title, body, leg, note);
}

export function waterfall(title, steps, { max, note = '' } = {}) {
  const { s, y } = axes(0, max, 6, steps.map(() => ''), 0);
  let body = s;
  const gw = (W - PL - PR + 70) / steps.length, bw = gw * 0.66;
  let level = 0;
  steps.forEach(([lab, v, tot], i) => {
    const gx = PL + i * gw + (gw - bw) / 2;
    let top, bot, col;
    if (tot) { level = v; top = y(v); bot = y(0); col = i === steps.length - 1 ? 'var(--c1)' : 'var(--c3)'; }
    else { top = y(level); bot = y(level + v); level += v; col = 'var(--c2)'; }
    body += `<rect x="${gx}" y="${top}" width="${bw}" height="${Math.max(bot - top, 1.5)}" fill="${col}" rx="2"/>`;
    body += `<text x="${gx + bw / 2}" y="${top - 5}" text-anchor="middle" class="val">${fmt(v, 2)}</text>`;
    const words = lab.split(' ');
    const half = Math.ceil(words.length / 2);
    body += `<text x="${gx + bw / 2}" y="${H - 22}" text-anchor="middle" class="tick sm">${esc(words.slice(0, half).join(' '))}</text><text x="${gx + bw / 2}" y="${H - 10}" text-anchor="middle" class="tick sm">${esc(words.slice(half).join(' '))}</text>`;
  });
  return frame(title, body, legendHtml(['Subtotales', 'Restas', 'Resultado final'], ['var(--c3)', 'var(--c2)', 'var(--c1)']), note);
}

export function hbars(title, rows, { key, max, d = 0, unit = '', note = '', hi = 'Omega' } = {}) {
  const rh = (H - PT - 10) / rows.length;
  let body = '';
  rows.forEach((r, i) => {
    const v = r[key];
    const yy = PT + i * rh;
    body += `<text x="110" y="${yy + rh / 2 + 5}" text-anchor="end" class="tick ${r.cia === hi ? 'b' : ''}">${esc(r.cia)}</text>`;
    if (v == null) { body += `<text x="124" y="${yy + rh / 2 + 5}" class="tick">no informado</text>`; return; }
    const w = ((W - 260) * v) / max;
    body += `<rect x="120" y="${yy + rh * 0.18}" width="${w}" height="${rh * 0.64}" fill="${r.cia === hi ? 'var(--c1)' : 'var(--c4)'}" rx="2"/><text x="${126 + w}" y="${yy + rh / 2 + 5}" class="val">${fmt(v, d)}${unit}</text>`;
  });
  return frame(title, body, '', note);
}

export const CHARTS = {
  valor: () => line('Valor de la compañía (puntos) · las cinco compañías', S.valor, { min: 2900, max: 4000, ticks: 5, note: '2028: Beta con penalización 0,95 por no tomar todas sus decisiones. 2029: la caída de Alfa no está explicada en las fuentes.' }),
  ingresos: () => bars('Ingresos y resultado después de impuestos ($ millones)', { Ingresos: S.ingresos, 'Resultado después de impuestos': S.resNeto }, { max: 120, ticks: 6, vd: 1 }),
  margenes: () => line('Margen sobre ingresos (%) — Omega', { Omega: S.margen }, { min: 40, max: 52, ticks: 6, unit: '%' }),
  endeud: () => line('Ratio de endeudamiento (pasivo ÷ patrimonio) — Omega', { Omega: S.endeudamiento }, { min: 0, max: 0.7, ticks: 7, d: 1, vd: 2, note: 'Desde 2027 fue el ratio más alto del sector. 2030: Delta 0,20 · Gama 0,15 · Alfa 0,10 · Beta 0,08.' }),
  cajaDeuda: () => bars('Caja del balance y préstamo a largo plazo ($ millones)', { 'Caja (balance)': S.caja, 'Préstamo LP': S.prestamo }, { max: 42, ticks: 6, vd: 1, note: 'Préstamo LP 2029 derivado: 21,58 − amortización 1,66 = 19,92 [D].' }),
  cajaPlanilla: () => bars('Caja real del balance vs. saldo final de la planilla de cash flow ($ millones)', { 'Caja del balance': S.caja, 'Saldo planilla de la cátedra': S.planillaSaldo }, { max: 42, ticks: 6, vd: 1, note: '2025 = saldo inicial de ambas. La planilla descuenta como pago toda la fabricación, que incluye depreciación (gasto que no es salida de dinero).' }),
  unidades: () => stacked('Unidades vendidas por mercado y capacidad instalada', { 'Japón y Corea': S.unidadesJapon, 'USA y Canadá': S.unidadesUSA }, { max: 700000, ticks: 7, line: { name: 'Capacidad instalada', v: S.capacidad } }),
  costo: () => line('Costo unitario de fabricación — índice 2025 = 100 [D]', { TecnoPersonal: S.costoTP.map((v) => +(v / 1.242).toFixed(1)), 'Pequeño Electr.': S.costoPE.map((v) => +(v / 0.303).toFixed(1)), DomoHogar: S.costoDH.map((v) => +(v / 4.264).toFixed(1)) }, { min: 80, max: 102, ticks: 4, vd: 1, note: 'Baja hasta 2028 (tecnología 7 → 10) y sube levemente en 2029–2030: tecnología en el máximo y depreciación de la planta nueva.' }),
  precioTP: () => line('TecnoPersonal en Japón: precio de Omega, de Delta y referencia', S.precioTP, { min: 215, max: 265, ticks: 5 }),
  precioPE: () => line('Pequeño Electrodoméstico en Japón: Omega, Delta y referencia', S.precioPE, { min: 66, max: 76, ticks: 5, note: '2029: a 74 contra 72 de Delta, PE perdió ventas en Japón (−15%). 2030: bajó a 72 y vendió +41,1% allí.' }),
  marca: () => line('Valor de marca por línea en Japón y promedio USA', { 'Japón TP': S.marcaJP.TP, 'Japón PE': S.marcaJP.PE, 'Japón DH': S.marcaJP.DH, 'USA (prom. [D])': S.marcaUSA }, { min: 0, max: 105, ticks: 7, note: 'USA: 26/27/26 (2027) · 41/41/40 · 60/58/60 · 82/84/87 (2030). Promedio simple [D].' }),
  paramInnov: () => line('Parámetro Innovación de Producto (puntos) vs. nivel promedio ×100', { 'Parámetro': S.paramInnov, 'Nivel × 100': S.innov.map((v) => Math.round(v * 100)) }, { min: 450, max: 820, ticks: 6, note: '2027: el nivel no cambió (5,7) y el parámetro cayó 61. 2028: +1 grado y +106 puntos. El parámetro premia la mejora.' }),
  cascada: () => waterfall('Cuenta de resultados 2030, paso a paso ($ millones)', S.cascada2030, { max: 120, note: 'Reconstrucción: costo de ventas = fabricación + logística + calidad; gastos operativos incluyen $1,5M no desagregados.' }),
  sectorRai: () => hbars('Resultado antes de impuestos 2030 ($ millones)', [...S.sector2030].sort((a, b) => b.rai - a.rai), { key: 'rai', max: 42, d: 1 }),
  sectorDeuda: () => hbars('Ratio de endeudamiento 2030', [...S.sector2030].sort((a, b) => b.deuda - a.deuda), { key: 'deuda', max: 0.4, d: 2 }),
  sectorMargen: () => hbars('Margen sobre ingresos 2030 (%)', [...S.sector2030].sort((a, b) => (b.margen ?? 0) - (a.margen ?? 0)), { key: 'margen', max: 62, unit: '%' }),
};
