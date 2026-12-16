// Genera la versión editable en PowerPoint con formas, tablas y gráficos nativos.
// Las coordenadas se escriben en px del lienzo 1920×1080 y se convierten a pulgadas (÷144).
import PptxGenJS from 'pptxgenjs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  SHORT, TEAM, capacidad, cashflow, competencia2030, costoUnitario, margenProducto, marcaLinea, n, money, dec, mill,
  lineas2025, segmentos, preciosTP, cuenta,
  nivelesInnov, parametros, precios, presupuestos, produccionCargada, referencia, serie, unidadesMercado, valorCompetencia,
} from '../src/data';
import { NOTAS } from '../src/notes';
import { SLIDES } from '../src/slides/index';
import { TABLERO, TABLERO_COLS, TABLERO_RES } from '../src/slides/act2v';

const C = {
  night: '0A0F1E', graphite: '141B2D', paper: 'F3F0E8', paper2: 'E9E5DA', ink: '0E1424', ink2: '3D3C38',
  mute: '77746C', muteD: '8C93A6', line: 'D9D4C7', omega: '2F5BFF', omegaD: '5B82FF', cyan: '35D0E8',
  dec: 'F2602F', beta: 'B5AE9F', others: 'C9C4B9', risk: 'D9363E', white: 'F3F0E8',
};
const F = 'Arial';
const p = (v: number) => v / 144; // px → in
const pt = (px: number) => Math.round(px * 0.5 * 10) / 10; // px (lienzo 1920) → pt

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = TEAM.join(', ');
pptx.title = 'OMEGA · Cinco decisiones. Una estrategia.';

type S = PptxGenJS.Slide;
type Theme = 'light' | 'dark' | 'paper2' | 'graphite';
const isDark = (t: Theme) => t === 'dark' || t === 'graphite';
const bg = (t: Theme) => ({ light: C.paper, paper2: C.paper2, dark: C.night, graphite: C.graphite })[t];

function txt(s: S, text: string | PptxGenJS.TextProps[], x: number, y: number, w: number, h: number, o: PptxGenJS.TextPropsOptions = {}) {
  s.addText(text as any, { x: p(x), y: p(y), w: p(w), h: p(h), fontFace: F, margin: 0, valign: 'top', ...o });
}
function rect(s: S, x: number, y: number, w: number, h: number, color: string, line?: string) {
  s.addShape(pptx.ShapeType.rect, { x: p(x), y: p(y), w: p(Math.max(w, 1)), h: p(Math.max(h, 1)), fill: { color }, line: line ? { color: line, width: 1 } : { type: 'none' } as any });
}
function hline(s: S, x: number, y: number, w: number, color: string, wpt = 1) {
  s.addShape(pptx.ShapeType.line, { x: p(x), y: p(y), w: p(w), h: 0, line: { color, width: wpt } });
}

function base(t: Theme, eyebrow: { num?: string; acc?: string; rest: string }, source?: string) {
  const s = pptx.addSlide();
  s.background = { color: bg(t) };
  const dk = isDark(t);
  const runs: PptxGenJS.TextProps[] = [];
  if (eyebrow.num) runs.push({ text: eyebrow.num + '  ', options: { color: C.dec, bold: true } });
  if (eyebrow.acc) runs.push({ text: eyebrow.acc + '  ', options: { color: dk ? C.cyan : C.omega, bold: true } });
  runs.push({ text: '·  ' + eyebrow.rest.toUpperCase(), options: { color: dk ? C.muteD : C.mute } });
  txt(s, runs, 120, 84, 1100, 30, { fontSize: 10, charSpacing: 3 });
  if (source) txt(s, 'Fuente: ' + source, 1180, 86, 620, 40, { fontSize: 8, color: dk ? C.muteD : C.mute, align: 'right' });
  return s;
}
function title(s: S, t: Theme, main: string, sub = '', w = 1560, size = 60) {
  const dk = isDark(t);
  txt(s, [
    { text: main + (sub ? ' ' : ''), options: { color: dk ? C.white : C.ink } },
    ...(sub ? [{ text: sub, options: { color: dk ? C.muteD : C.mute } }] : []),
  ], 120, 140, w, 150, { fontSize: pt(size), bold: false, lineSpacingMultiple: 0.95 });
}
function thread(s: S, t: Theme, now: number, x0 = 120) {
  const dk = isDark(t);
  const w = 1800 - x0, y = 994;
  hline(s, x0, y, w, dk ? '3A4156' : 'CFC9BA', 1.5);
  hline(s, x0, y, (w * now) / 5, C.omega, 1.5);
  SHORT.forEach((lab, i) => {
    const cx = x0 + (w * i) / 5;
    const col = i === now ? C.dec : i < now ? C.omega : bg(t);
    s.addShape(pptx.ShapeType.ellipse, { x: p(cx - 8), y: p(y - 8), w: p(16), h: p(16), fill: { color: col }, line: { color: i <= now ? col : (dk ? '5A6176' : 'B9B3A6'), width: 1.25 } });
    txt(s, lab, cx - 40, y + 16, 80, 20, { fontSize: 8, align: 'center', color: i === now ? C.dec : dk ? C.muteD : C.mute, bold: i === now });
  });
}
function concepts(s: S, t: Theme, items: string[], y = 952, x = 120) {
  txt(s, [{ text: 'CONCEPTOS  ·  ', options: { color: isDark(t) ? C.muteD : C.mute } }, { text: items.join('  ·  ').toUpperCase(), options: { color: isDark(t) ? C.white : C.ink, bold: true } }], x, y, 1800 - x, 22, { fontSize: 8, charSpacing: 1.5 });
}
function kpi(s: S, t: Theme, x: number, y: number, w: number, label: string, value: string, note = '', color?: string, size = 64) {
  const dk = isDark(t);
  txt(s, label, x, y, w, 24, { fontSize: 8.5, color: dk ? C.muteD : C.mute });
  txt(s, value, x, y + 28, w, size * 1.15, { fontSize: pt(size), bold: true, color: color ?? (dk ? C.white : C.ink) });
  if (note) txt(s, note, x, y + 34 + size * 1.15, w, 40, { fontSize: 8.5, color: dk ? C.muteD : C.mute });
}
function notes(s: S, id: string) {
  const nt = NOTAS.find((x) => x.id === id);
  if (!nt) return;
  const lines = [
    'OBJETIVO: ' + nt.objetivo, '', 'QUÉ DECIR:', ...nt.decir.map((d) => '• ' + d), '',
    'DATOS CLAVE: ' + nt.datos.join(' · '),
  ];
  s.addNotes(lines.join('\n'));
}
function tableRows(s: S, t: Theme, rows: (string | number)[][], x: number, y: number, colW: number[], o: { fontSize?: number; hiRow?: number; hiCol?: number; boldCol0?: boolean; rowH?: number; left?: boolean } = {}) {
  const dk = isDark(t);
  const fs = o.fontSize ?? 10;
  const data: PptxGenJS.TableRow[] = rows.map((r, ri) => r.map((c, ci) => ({
    text: String(c),
    options: {
      fontFace: F, fontSize: ri === 0 ? fs - 2.5 : fs, color: ri === 0 ? (dk ? C.muteD : C.mute) : (dk ? C.white : C.ink),
      bold: ri === o.hiRow || (ci === o.hiCol && ri > 0) || (o.boldCol0 && ci === 0 && ri > 0),
      align: ci === 0 || o.left ? 'left' : 'right', valign: 'middle',
      fill: { color: ri === o.hiRow ? (dk ? '1D2640' : 'E4E5EC') : ci === o.hiCol && ri > 0 ? (dk ? '1D2640' : 'E2E6F5') : bg(t) },
      border: [{ type: 'none' }, { type: 'none' }, { pt: ri === 0 ? 1.5 : 0.5, color: ri === 0 ? (dk ? C.white : C.ink) : (dk ? '2A3248' : C.line) }, { type: 'none' }] as any,
      margin: [0.04, 0.06, 0.04, 0.06],
    },
  })));
  s.addTable(data, { x: p(x), y: p(y), colW: colW.map(p), rowH: p(o.rowH ?? 40) });
}
const axisTxt = (dk: boolean) => ({ catAxisLabelColor: dk ? C.muteD : C.mute, valAxisLabelColor: dk ? C.muteD : C.mute, catAxisLabelFontFace: F, valAxisLabelFontFace: F, catAxisLabelFontSize: 9, valAxisLabelFontSize: 8, catAxisLineShow: true, catAxisLineColor: dk ? '3A4156' : 'B9B3A6', valGridLine: { color: dk ? '232B40' : 'E2DDD0', size: 0.5 }, valAxisLineShow: false } as any);

// ===== Bloques nuevos (auditoría) =====
function ppQueEs() {
  const t: Theme = 'paper2';
  const s = base(t, { acc: 'Acto 1', rest: 'La compañía' }, 'Diagnóstico §1, §5 (Canvas) · Plan 1 §1.2 · Informes 2 y 5');
  title(s, t, 'OMEGA fabrica y vende productos tecnológicos para el hogar,', 'diferenciados por marca, tecnología e innovación.');
  txt(s, 'QUÉ VENDE · TRES LÍNEAS DE PRODUCTO (2025)', 120, 316, 900, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2.5 });
  lineas2025.forEach((l, i) => {
    const x = 120 + i * 570;
    hline(s, x, 350, 540, i === 2 ? C.dec : C.ink, 2.5);
    txt(s, [{ text: l.n + '\n', options: { fontSize: 17, bold: true, color: C.ink } }, { text: `${mill(l.ing)} · ${n(l.u)} u. · precio ${l.precio}\n`, options: { fontSize: 9, color: C.ink2 } }, { text: ['cubría solo el 54% de su demanda', 'la de más unidades', 'la línea que más factura'][i], options: { fontSize: 8.5, color: i === 2 ? C.dec : C.mute } }], x, 362, 540, 120, {});
  });
  txt(s, 'DÓNDE OPERA', 120, 560, 520, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2.5 });
  txt(s, [{ text: '2025  ', options: { color: C.mute } }, { text: 'Japón y Corea', options: { bold: true, color: C.ink } }, { text: ' · 2 fábricas HighTechnology en Japón\n\n', options: { color: C.ink } }, { text: '2030  ', options: { color: C.omega } }, { text: 'Japón y Corea + USA y Canadá', options: { bold: true, color: C.ink } }, { text: ' · 4 HighTechnology (2 en Japón, 2 en USA)\n\n', options: { color: C.ink } }, { text: 'Sector: 5 compañías (Alfa, Beta, Delta, Gama, Omega) con el mismo valor inicial: 3.139.', options: { color: C.mute, fontSize: 8.5 } }], 120, 594, 520, 300, { fontSize: 10.5 });
  txt(s, 'A QUIÉN LE VENDE · SEGMENTOS', 700, 560, 520, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2.5 });
  ([['Japón y Corea', segmentos.japon], ['USA y Canadá (Ahorradores derivado)', segmentos.usa]] as const).forEach(([k, sg], i) => {
    const y = 600 + i * 90;
    txt(s, k, 700, y, 520, 22, { fontSize: 8.5, color: C.mute });
    let x = 700;
    ([[sg.innov, C.omega, 'FFFFFF'], [sg.ahorr, 'CFC9BA', C.ink], [sg.cons, C.ink, 'FFFFFF']] as [number, string, string][]).forEach(([v, c, fc]) => { const w = 5.2 * v; rect(s, x, y + 26, w, 34, c); txt(s, v + '%', x + 6, y + 26, w, 34, { fontSize: 8, color: fc, valign: 'middle' }); x += w; });
  });
  txt(s, 'Innovadores (azul) · Ahorradores (gris) · Conservadores (negro). Prioridad 7 / 6 / 8: más peso a quienes valoran marca y tecnología.', 700, 790, 520, 80, { fontSize: 9, color: C.ink2 });
  txt(s, 'CÓMO GENERA VALOR', 1280, 560, 520, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2.5 });
  txt(s, [{ text: 'Vender con precio respaldado por la marca, en segmentos poco sensibles al precio, con plantas llenas y deuda controlada.\n\n', options: { color: C.ink, fontSize: 10.5 } }, { text: 'El valor de la compañía se compone de seis parámetros: Resultados 41% · Participación 13% · Marca 13% · Innovación 13% · Endeudamiento 10% · Tecnología 10%\n\n', options: { color: C.ink2, fontSize: 8.5 } }, { text: 'Meta del manual: +8% de valor por período.', options: { color: C.mute, fontSize: 8.5 } }], 1280, 594, 520, 320, {});
  notes(s, 'que-es');
}

function ppEstrategia() {
  const t: Theme = 'graphite';
  const s = base(t, { acc: 'Acto 1', rest: 'Estrategia' }, 'Diagnóstico §3 · Planes 1–5');
  title(s, t, 'Tres niveles de estrategia:', 'qué ventaja buscamos, cómo crecemos y cómo lo ejecuta cada área.');
  rect(s, 120, 330, 500, 4, C.cyan); rect(s, 680, 330, 540, 4, C.dec); rect(s, 1280, 330, 520, 4, C.omegaD);
  txt(s, [{ text: '1 · COMPETITIVA\n', options: { color: C.cyan, fontSize: 8, charSpacing: 2 } }, { text: 'Diferenciación\n', options: { color: C.white, fontSize: 28, bold: true } }, { text: 'Marca, tecnología e innovación por encima del rival, con precio cerca de la referencia.\n\n', options: { color: 'C8CCD6', fontSize: 10.5 } }, { text: 'No competir por costo contra Delta (mejor margen) ni por escala contra Beta (2,6 veces nuestras unidades).', options: { color: C.muteD, fontSize: 9.5 } }], 120, 350, 500, 560, {});
  txt(s, '2 · DESARROLLO Y CRECIMIENTO', 680, 350, 540, 22, { fontSize: 8, color: C.dec, charSpacing: 2 });
  ([['2026', 'Penetración', 'rentabilizar Japón con los mismos productos'], ['2027', 'Desarrollo de mercado', 'USA y Canadá, con fábrica propia'], ['2028', 'Consolidación', 'mismo gasto, mejor repartido'], ['2029', 'Rentabilidad', 'precio y eficiencia'], ['2030', 'Ampliación de capacidad', 'segunda planta en USA, con fondos propios']] as string[][]).forEach(([y, h, x], i) => {
    txt(s, [{ text: y + '  ', options: { color: C.muteD } }, { text: h, options: { color: C.white, bold: true } }, { text: ' · ' + x, options: { color: 'B9BECB' } }], 680, 384 + i * 62, 540, 56, { fontSize: 10 });
    hline(s, 680, 438 + i * 62, 540, '2A3248', 0.75);
  });
  txt(s, 'Crecimiento orgánico: mismos tres productos, plantas propias, sin adquisiciones.', 680, 700, 540, 50, { fontSize: 8.5, color: C.muteD });
  txt(s, 'Las tres se sostienen entre sí: la marca y la innovación justificaron el precio, las plantas llenas y la tecnología bajaron el costo y la caja retenida pagó la segunda planta sin deuda.', 120, 940, 1680, 50, { fontSize: 10, color: 'C8CCD6' });
  txt(s, '3 · FUNCIONALES', 1280, 350, 520, 22, { fontSize: 8, color: C.omegaD, charSpacing: 2 });
  ([['Marketing', 'Priorizar Innovadores y Conservadores (7/6/8), sostener la marca más alta y mover la promoción a donde todavía rinde.'], ['Producción', 'Plantas HighTechnology, producir donde se vende, cargar a capacidad y bajar el costo con tecnología.'], ['Finanzas', 'Deuda baja, préstamo a largo plazo solo para invertir, retener utilidades y nunca Crédito Extraordinario.']] as string[][]).forEach(([k, v], i) => txt(s, [{ text: k + '\n', options: { color: C.white, bold: true, fontSize: 11.5 } }, { text: v, options: { color: 'C8CCD6', fontSize: 9.5 } }], 1280, 384 + i * 130, 520, 120, {}));
  notes(s, 'estrategia');
}

function ppMercadoJuega() {
  const t: Theme = 'dark';
  const s = base(t, { acc: 'Acto 3', rest: 'Competencia' }, 'Diagnóstico §1 · Informes 1, 2, 3, 5 §3d · Planes 2–5 §3');
  title(s, t, 'El mercado también juega:', 'cada decisión respondió a lo que hacían los demás.');
  tableRows(s, t, [
    ['', 'QUÉ HIZO LA COMPETENCIA (OBSERVADO)', 'CÓMO RESPONDIMOS', 'EFECTO'],
    ['2025', 'Delta, único rival en Japón, vendía más barato (224/68/680) y pasó de 51% a 57% de las unidades.', 'No competir por precio: diferenciación con marca e innovación.', 'Partida: 43% de Japón'],
    ['P1', 'Al decidir, Delta vendía a 224/68/680; durante el período subió a 242/70/710. Otros rivales se expandieron a UE y América Central y Sur.', 'Subimos solo TP (228 → 238); con la suba de Delta quedamos más baratos en TP y DH.', 'Japón 42,9% → 44,5%'],
    ['P2', 'En USA, Gama era el único rival; el sector atendía solo el 61–64% de la demanda. Luego subió a la referencia.', 'Entrar entre Gama y la referencia (195/59/640), con fábrica propia.', '85.769 u.; los más baratos de USA'],
    ['P3', 'Al decidir, Gama había vendido 7–12% menos en USA (2027). En 2028 aparecieron en USA otras dos compañías (198/59/645 y 220/70/700). Beta penalizada ×0,95.', 'Mantener precios y vender más en USA.', 'USA +36,2% · OMEGA 1°'],
    ['P4', 'Delta en 250/72/710. Demanda propia sobre la capacidad: TP 60%, PE 60%, DH 23%.', 'Subir 3–5%; PE quedó en 74, sobre Delta (72).', 'Margen 50% · PE −14,9%'],
    ['P5', 'Al decidir (2029): Delta tenía PE en 72, debajo de nuestro 74; Beta nos sacaba 68 puntos en Endeudamiento y Solvencia.', 'Invertir con caja e igualar PE a Delta (72).', '+44,7%; Beta ganó $40,5M y Delta subió a 258/73/720: 2° a 44 pts'],
  ], 120, 320, [70, 470, 380, 260], { fontSize: 8.5, rowH: 84, left: true });
  txt(s, 'Movimientos observados en los informes; las intenciones de los rivales no se conocen.', 120, 950, 1180, 24, { fontSize: 8, color: C.muteD });
  txt(s, 'RESULTADO ANTES DE IMPUESTOS · $M', 1380, 320, 420, 22, { fontSize: 8, color: C.muteD, charSpacing: 2 });
  s.addChart(pptx.ChartType.bar, [
    { name: 'Omega', labels: ['P1', 'P2', 'P3', 'P5'], values: [5.99, 11.94, 14.58, 25.37] },
    { name: 'Beta', labels: ['P1', 'P2', 'P3', 'P5'], values: [9.93, 25.42, 26.42, 40.5] },
  ], { x: p(1370), y: p(350), w: p(430), h: p(380), barDir: 'bar', chartColors: [C.omegaD, C.beta], showValue: true, dataLabelFormatCode: '0.0', dataLabelColor: C.white, dataLabelFontSize: 7.5, ...axisTxt(true), valAxisHidden: true, valGridLine: { style: 'none' } as any, catAxisOrientation: 'maxMin', showLegend: true, legendPos: 'b', legendColor: C.muteD, legendFontFace: F, legendFontSize: 8 } as any);
  txt(s, 'Beta 2029: sin dato (no hay Informe 4). Crecimos todos los años, pero Beta ganó más y se endeudó menos (0,08 vs 0,35): el valor se mide contra los demás.', 1380, 750, 420, 180, { fontSize: 9.5, color: 'C8CCD6' });
  notes(s, 'mercado-juega');
}

function ppMarketing() {
  const t: Theme = 'light';
  const s = base(t, { acc: 'Acto 3', rest: 'Marketing' }, 'Diagnóstico §3, §5 · Planes 1–5 §3–§4 · Informes 1–5 §3c');
  title(s, t, 'Marketing: la diferenciación aplicada', 'a producto, precio, plaza y promoción.');
  ([['Producto', 'INNOVACIÓN DESDE P1 ≥ REFERENCIA', 'Tres líneas; innovación 7/4/4 → 8/8/8 (la más alta del sector).\nMarca 55 → 96: el activo que sostiene el precio.'],
    ['Precio', 'CERCA DE LA REFERENCIA, NO DEL MÁS BARATO', 'Sube donde la demanda supera la capacidad (TP 228 → 250).\nEn USA se entra debajo de la referencia: la marca arranca en cero.'],
    ['Plaza', 'PRODUCIR DONDE SE VENDE', 'Japón y Corea → + USA y Canadá (renta 40.400, 55% Innov. + Conserv.).\nFlete local (cat. 1) y delegación comercial en USA (P5, $294.157).'],
    ['Promoción', 'INVERTIR DONDE TODAVÍA RINDE', '$3,7M → $7,0M. Prioridad de segmentos 7 / 6 / 8.\nCon la marca en 100 en Japón, el presupuesto se movió a USA.']] as string[][]).forEach(([k, sub, body], i) => {
    const x = 120 + (i % 2) * 530, y = 320 + Math.floor(i / 2) * 300;
    rect(s, x, y, 506, 276, C.paper2);
    txt(s, [{ text: 'P', options: { color: C.omega, bold: true, fontSize: 26 } }, { text: k.slice(1), options: { color: C.ink, bold: true, fontSize: 13 } }], x + 22, y + 14, 460, 60, {});
    txt(s, sub, x + 22, y + 76, 460, 22, { fontSize: 8, color: C.dec, charSpacing: 1 });
    txt(s, body, x + 22, y + 108, 460, 160, { fontSize: 9.5, color: C.ink2, paraSpaceAfter: 6 });
  });
  txt(s, 'SEGMENTACIÓN → ELECCIÓN DE MERCADO', 1240, 320, 560, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2 });
  txt(s, [{ text: 'Japón y Corea: 43% Innovadores + Conservadores (15 / 57 / 28)\n', options: { color: C.ink } }, { text: 'USA y Canadá: 55% Innovadores + Conservadores (24 / 45 / 31)\n\n', options: { color: C.ink, bold: true } }, { text: 'USA es donde los segmentos que valoran marca son mayoría: por eso encaja con la diferenciación.', options: { color: C.ink2 } }], 1240, 352, 560, 200, { fontSize: 10 });
  txt(s, 'RETORNO DE LA PROMOCIÓN', 1240, 600, 560, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2 });
  txt(s, ['P1 · +$0,9M en PE y DH → marca +24 y +26 pts; DH vendió +28,1%.', 'P3 · −$0,6M en Japón y la marca llegó igual a 100: estaba saturada.', 'P5 · USA +$0,7M y delegación → marca +22 a +27, pero ventas USA solo +11,1%.'].map((x) => ({ text: x, options: { breakLine: true } })), 1240, 632, 560, 260, { fontSize: 10, color: C.ink, paraSpaceAfter: 10 });
  notes(s, 'marketing');
}

function ppPrecios() {
  const t: Theme = 'paper2';
  const s = base(t, { acc: 'Acto 3', rest: 'Precios' }, 'Diagnóstico · Planes 1–5 §3–§4 · Informes 1–3, 5 §3d');
  title(s, t, 'Precio: lo fijamos mirando demanda, competencia y capacidad,', 'no solo el costo.');
  txt(s, 'TECNOPERSONAL · JAPÓN Y COREA ($ POR UNIDAD)', 120, 320, 900, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2 });
  s.addChart(pptx.ChartType.line, [
    { name: 'Omega', labels: [...SHORT], values: preciosTP.omega },
    { name: 'Delta', labels: [...SHORT], values: preciosTP.delta },
    { name: 'Referencia Japón', labels: [...SHORT], values: Array(6).fill(preciosTP.referencia) },
  ], { x: p(110), y: p(350), w: p(900), h: p(470), chartColors: [C.omega, '9C9588', C.dec], lineSize: 2.5, lineDataSymbol: 'circle', lineDataSymbolSize: 6, showValue: true, dataLabelFontSize: 7.5, dataLabelPosition: 't', ...axisTxt(false), valAxisMinVal: 215, valAxisMaxVal: 265, showLegend: true, legendPos: 'b', legendFontFace: F, legendFontSize: 8 } as any);
  txt(s, 'En 2025 Delta vendía más barato; desde P1 Omega quedó por debajo de Delta en TecnoPersonal. En 2030: Japón con marca 100 y TP al 96% de la referencia; USA con marca 82–87 y precios apenas sobre la referencia (205 vs. 200).', 120, 840, 880, 70, { fontSize: 9.5, color: C.ink2 });
  txt(s, 'CRITERIOS QUE USAMOS', 1100, 320, 700, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2 });
  ([['Demanda vs. capacidad', 'Subimos donde la demanda superaba lo que podíamos producir.', 'TP 228 → 238 en P1 (planta al 99%); +3–5% en P4 con demanda 60% mayor.'],
    ['Posicionamiento', 'Cerca de la referencia: debajo en TP y DH de Japón; PE y USA apenas por encima, sostenidos por la marca.', 'Japón 250 / 72 / 705 contra referencia 260 / 70 / 720.'],
    ['Competencia', 'En Pequeño Electrodoméstico, Delta marcó el techo.', 'A 74 con Delta en 72 perdimos 14,9%; en P5 bajamos a 72.'],
    ['Mercado', 'USA se preció distinto: otra referencia, marca nueva y Gama como rival.', 'Entrada 195 / 59 / 640; P4 205 / 61 / 660 (ref. 200 / 60 / 650).'],
    ['Capacidad nueva', 'En P5 no subimos: la segunda planta igualaba capacidad y demanda.', 'Precios quietos salvo PE en Japón.']] as string[][]).forEach(([k, a, b], i) => {
    const y = 352 + i * 116;
    hline(s, 1100, y, 700, C.line, 0.75);
    txt(s, [{ text: `0${i + 1}  `, options: { color: C.dec, bold: true } }, { text: k + '\n', options: { color: C.ink, bold: true, fontSize: 10.5 } }, { text: a + '\n', options: { color: C.ink, fontSize: 9 } }, { text: b, options: { color: C.omega, fontSize: 8 } }], 1100, y + 8, 700, 104, { fontSize: 9 });
  });
  notes(s, 'precios');
}

function ppCuenta() {
  const t: Theme = 'light';
  const s = base(t, { acc: 'Acto 3', rest: 'Economía · cuenta de resultados 2030' }, 'Reconstrucción propia: Informe 5 §3b, §3e · planilla D5 filas 14–22 · Diagnóstico §4');
  title(s, t, 'De cada $100 vendidos quedaron $16,5 de resultado neto:', 'así se construye.');
  const k = 5;
  const steps: [string, number, boolean][] = [['Ingresos por ventas', cuenta.ingresos[k], true], ['Costo de ventas', cuenta.costoVentas[k], false], ['Margen bruto', cuenta.margenBruto[k], true], ['Gastos operativos', cuenta.gastosOp[k], false], ['Resultado operativo', cuenta.resOperativo[k], true], ['Gastos financieros', cuenta.gastosFin[k], false], ['Res. antes de imp.', cuenta.resAntesImp[k], true], ['Impuestos (26%)', cuenta.impuestos[k], false], ['Resultado neto', cuenta.resNeto[k], true]];
  const base0 = 860, sc = 470 / 120e6; let level = 0;
  steps.forEach(([lab, v, tot], i) => {
    const x = 150 + i * 122;
    let y: number, h: number;
    if (tot) { level = v; y = base0 - v * sc; h = v * sc; } else { y = base0 - level * sc; h = v * sc; level -= v; }
    const col = tot ? (i === 0 ? C.ink : i === 8 ? C.omega : i === 2 ? C.dec : '3D4A6B') : C.risk;
    rect(s, x, y, 96, Math.max(h, 2), col);
    txt(s, (tot ? '' : '−') + (v / 1e6).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), x - 10, y - 30, 116, 24, { fontSize: 8.5, align: 'center', color: C.ink });
    txt(s, lab, x - 12, base0 + 8, 120, 44, { fontSize: 8, align: 'center', color: C.ink });
  });
  hline(s, 140, base0, 1110, C.ink, 1);
  txt(s, 'COMPOSICIÓN 2030 ($M)', 1270, 320, 530, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2 });
  txt(s, [{ text: 'Costo de ventas', options: { bold: true } }, { text: ' = fabricación 55,72 + logística 2,17 + calidad 0,22.\n', options: {} }, { text: 'Gastos operativos', options: { bold: true } }, { text: ' = marketing 7,29 + personal 4,98 + I+D 3,65 + generales 11,56 + otros 1,50*.', options: {} }], 1270, 350, 530, 120, { fontSize: 9.5, color: C.ink });
  rect(s, 1270, 480, 530, 330, C.paper2);
  txt(s, [{ text: 'Qué movió el resultado entre 2029 y 2030\n', options: { bold: true, fontSize: 11.5, color: C.ink } }, ...([['Volumen', 'Unidades +31,3% con la segunda planta: ingresos +30,4%.'], ['Costo unitario', 'TP 105,9 → 107,4 · PE 27,2 → 27,6 · DH 383,3 → 389,6: la planta nueva sumó depreciación.'], ['Logística', '$1,22M → $2,17M: la producción de USA se vendió en Japón.'], ['Margen bruto', '50% → 49%, pero +$12,0M en pesos por el volumen.'], ['Gastos operativos', '+17,2%, menos que las ventas: el resultado operativo pasó de 21,6% a 23,4% de los ingresos.']] as string[][]).flatMap(([k, v]) => [{ text: k + '. ', options: { bold: true, fontSize: 8.5, color: C.ink } }, { text: v + '\n', options: { fontSize: 8.5, color: C.ink2 } }]), { text: '→ Ese resultado, sumado a la caja acumulada, pagó la segunda planta sin deuda.', options: { fontSize: 9, color: C.dec, bold: true } }] as any, 1290, 496, 490, 300, {});
  txt(s, '* $1,5M por año que las fuentes no desagregan. 48,9% es el "margen sobre ingresos" que informa el simulador (49%).', 1270, 830, 530, 110, { fontSize: 8, color: C.mute });
  notes(s, 'cuenta');
}

function ppCashFlow() {
  const t: Theme = 'graphite';
  const s = base(t, { acc: 'Acto 3', rest: 'Finanzas · cash flow' }, 'Planillas de cash flow D3–D5 (filas 7–40) · Informes 2 y 5 §3f · Planes 2 y 5');
  title(s, t, 'Dos fábricas, dos formas de pagarlas:', 'de dónde vino la plata y adónde fue.');
  const sx = 900 / 132;
  const years: [string, string, string, [string, number, string][], [string, number, string][], string][] = [
    ['2027', 'PRIMERA FÁBRICA · CON PRÉSTAMO', C.risk, [['Ventas (fila 7 de la planilla)', 77.79, C.cyan], ['Préstamo LP', 20.0, C.risk]], [['Operación', 63.34, '4A5168'], ['Fábrica + implantación', 32.19, C.dec], ['Impuestos, calidad y amortización', 3.5, C.muteD], ['Dividendos', 2.21, C.beta], ['Intereses', 0.87, C.risk]], 'saldo planilla 5,72 → 1,41 (−4,31)'],
    ['2030', 'SEGUNDA FÁBRICA · CON CAJA PROPIA', C.cyan, [['Ventas (fila 7 de la planilla)', 113.67, C.cyan]], [['Operación', 85.37, '4A5168'], ['Fábrica + implantación', 32.19, C.dec], ['Impuestos, calidad y amortización', 8.58, C.muteD], ['Dividendos', 2.6, C.beta], ['Intereses', 1.19, C.risk]], 'saldo planilla 16,69 → 0,42 (−16,27)'],
  ];
  years.forEach(([y, lab, c, f, u, v], yi) => {
    const y0 = 330 + yi * 230;
    txt(s, [{ text: y + '  ', options: { color: C.white, bold: true, fontSize: 17 } }, { text: lab, options: { color: c, fontSize: 8, charSpacing: 1.5 } }], 120, y0, 1000, 40, {});
    ([['Fuentes', f], ['Usos', u]] as [string, [string, number, string][]][]).forEach(([k, segs], j) => {
      const yy = y0 + 50 + j * 50; let x = 210;
      txt(s, k, 120, yy + 6, 90, 26, { fontSize: 8.5, color: C.muteD });
      segs.forEach(([nm, val, col]) => { const w = val * sx; rect(s, x, yy, w - 2, 38, col); const full = `${nm} ${dec(val, 1)}`; const lab = full.length * 8.6 + 16 <= w ? full : dec(val, 1).length * 8.6 + 16 <= w ? dec(val, 1) : ''; if (lab) txt(s, lab, x + 4, yy, w - 6, 38, { fontSize: 8, color: col === C.cyan ? C.night : 'FFFFFF', valign: 'middle', margin: 2 }); x += w; });
    });
    const leg = [...f, ...u].filter(([nm, val]) => `${nm} ${dec(val, 1)}`.length * 8.6 + 16 > val * sx).map(([nm, val, col]) => [{ text: '■ ', options: { color: col } }, { text: `${nm} ${dec(val, 1)}    `, options: { color: C.muteD } }]).flat();
    txt(s, leg as any, 210, y0 + 148, 1000, 40, { fontSize: 8 });
    txt(s, '$M · ' + v, 210, y0 + 188, 900, 22, { fontSize: 8, color: C.muteD });
  });
  tableRows(s, t, [['EFECTO ($M)', '2027', '2030'], ['Caja (balance)', '10,1 → 12,1', '39,4 → 31,3'], ['Préstamo LP', '4,0 → 23,8', '19,9 → 18,2'], ['Patrimonio', '46,8 → 53,4', '≈69,5 → 85,7'], ['Endeudamiento', '0,22 → 0,61', '0,42 → 0,35'], ['Gastos financieros', '0,26 → 0,87', '1,30 → 1,19'], ['Resultado neto', '+99,5%', '+44,7%']], 1260, 330, [230, 150, 160], { fontSize: 9, rowH: 46 });
  txt(s, '2027: el préstamo sumó $20M de pasivo y los intereses llegaron a $1,42M en 2028. 2030: la planta salió de la caja propia; el pasivo pasó de $29,4M a $30,4M y el endeudamiento bajó a 0,35.', 1260, 670, 540, 60, { fontSize: 9, color: 'C8CCD6' });
  hline(s, 120, 830, 1680, '2A3248', 0.75);
  txt(s, [{ text: 'Resultado y caja no coinciden. ', options: { bold: true, color: C.white } }, { text: 'En 2030 OMEGA ganó $18,8M y su caja bajó $8,1M: pagó la planta ($31,5M) con fondos propios, amortizó $1,76M del préstamo y distribuyó $2,6M de dividendos. La planilla de la cátedra cierra en $0,42M porque descuenta la depreciación incluida en fabricación.', options: { color: 'C8CCD6' } }], 120, 846, 1000, 110, { fontSize: 9.5 });
  txt(s, '2030 · caja $31,3M · endeudamiento 0,35 · ROE 21,9%\n2027 · caja $12,1M · endeudamiento 0,61 · ROE 16,6%', 1180, 846, 620, 80, { fontSize: 8.5, color: C.muteD });
  notes(s, 'cashflow');
}

function ppInterdependencia() {
  const t: Theme = 'graphite';
  const s = base(t, { acc: 'Acto 3', rest: 'Interdependencia' }, 'Informes 1–5 §3–§4 · Planes 2–5');
  title(s, t, 'Una decisión mueve toda la empresa:', 'ninguna área decide sola.');
  const nodes = ['Marketing', 'Demanda', 'Producción', 'Ventas', 'Costos', 'Rentabilidad', 'Cash flow', 'Inversión', 'Valor'];
  const cw = 1680 / nodes.length;
  nodes.forEach((nd, i) => { rect(s, 120 + i * cw, 318, cw - 4, 40, i % 2 ? '1D2640' : '232D4B'); txt(s, nd.toUpperCase(), 120 + i * cw, 318, cw - 4, 40, { fontSize: 8, color: C.white, align: 'center', valign: 'middle' }); });
  ([['P1', 'Más marca no vende si no hay capacidad', 'La marca subió de 55 a 79, pero TP y PE estaban al 99%: solo DomoHogar, con planta libre, vendió +28,1%.', [0, 1, 2, 3]],
    ['P3', 'Producir más baja el costo… si hay demanda', 'Cargar DomoHogar en USA de 10.000 a 17.000 u. bajó el costo de $431 a $377. Sin demanda habría sido inventario (OMEGA lo mantuvo en ≈5%).', [2, 3, 4, 5]],
    ['P4', 'Precio: margen contra competitividad', 'Subir 3–5% llevó el margen de 48% a 50%, pero PE a 74 (Delta 72) perdió 14,9% de sus ventas en Japón.', [0, 1, 3, 5]],
    ['P2', 'Crecer con deuda cuesta valor', 'La fábrica sumó +43% de ingresos, pero el préstamo de $20M subió el endeudamiento a 0,61 y restó 30 puntos en el parámetro de Endeudamiento y Solvencia.', [3, 6, 7, 8]],
    ['P5', 'Las utilidades retenidas financian el crecimiento', 'Dividendos de 50% a 20% y caja de $39,4M: planta 2030 sin deuda, resultado +44,7% y endeudamiento 0,35.', [5, 6, 7, 8]]] as [string, string, string, number[]][]).forEach(([pp, h, b, on], r) => {
    const y = 390 + r * 118;
    nodes.forEach((_, j) => { const cx = 120 + j * cw + cw / 2, rr = on.includes(j) ? 7 : 3; s.addShape(pptx.ShapeType.ellipse, { x: p(cx - rr), y: p(y + 4 - rr), w: p(2 * rr), h: p(2 * rr), fill: { color: on.includes(j) ? C.cyan : '3A4156' }, line: { type: 'none' } as any }); });
    txt(s, pp, 120, y + 22, 60, 30, { fontSize: 9, color: C.dec });
    txt(s, h, 180, y + 22, 440, 60, { fontSize: 10.5, bold: true, color: C.white });
    txt(s, b, 640, y + 22, 1160, 70, { fontSize: 9.5, color: 'C8CCD6' });
    hline(s, 120, y + 104, 1680, '2A3248', 0.75);
  });
  notes(s, 'interdependencia');
}

/* ================= SLIDES ================= */

// 1 Portada
{
  const t: Theme = 'dark';
  const s = base(t, { acc: 'Simulación Empresarial', rest: 'Examen final · Compañía OMEGA' });
  txt(s, '2025 — 2030', 1500, 84, 300, 30, { fontSize: 10, color: C.muteD, align: 'right', charSpacing: 3 });
  txt(s, 'Ω', 112, 230, 400, 300, { fontSize: 150, bold: true, color: C.white });
  txt(s, [{ text: 'Cinco decisiones.\n', options: { color: C.white } }, { text: 'Una estrategia.', options: { color: C.muteD } }], 120, 520, 960, 260, { fontSize: 52, lineSpacingMultiple: 0.95 });
  txt(s, TEAM.join(' · '), 120, 940, 1000, 30, { fontSize: 12, color: 'C8CCD6' });
  s.addChart(pptx.ChartType.line, [{ name: 'Valor OMEGA', labels: [...SHORT], values: serie.valor }], {
    x: p(1000), y: p(440), w: p(820), h: p(500), lineSize: 2.5, chartColors: [C.omegaD], lineDataSymbol: 'circle', lineDataSymbolSize: 7,
    showValue: false, valAxisMinVal: 3000, valAxisMaxVal: 3900, valAxisHidden: true, ...axisTxt(true), valGridLine: { style: 'none' } as any,
    showTitle: false, showLegend: false,
  });
  txt(s, 'Valor de la compañía: 3.139 → 3.847 puntos', 1010, 950, 800, 24, { fontSize: 8.5, color: C.muteD });
  notes(s, 'portada');
}

ppQueEs();

// 2 Empresa recibida
{
  const t: Theme = 'light';
  const s = base(t, { acc: 'Acto 1', rest: 'El punto de partida · 2025' }, 'Diagnóstico §1, §4, §5 · Plan 1 §0');
  title(s, t, 'Recibimos la marca y la tecnología más altas del sector,', 'en la compañía más chica y con un solo mercado.');
  const f: [string, string, string?][] = [
    ['1', 'mercado: Japón y Corea, el 100% de los ingresos', C.risk], ['2', 'fábricas HighTechnology, las dos en Japón'],
    ['13,0%', 'de las unidades del sector: la más chica', C.risk], ['$48,3M', 'de ingresos · margen 45%, el 2° del sector'],
    ['55', 'valor de marca: la más alta del sector', C.omega], ['7', 'tecnología industrial: la más alta del sector', C.omega],
    ['0,22', 'endeudamiento: el más bajo del sector', C.omega], ['3.139', 'valor de la compañía: igual para las cinco'],
  ];
  f.forEach(([v, l, c], i) => {
    const x = 120 + (i % 4) * 250, y = 370 + Math.floor(i / 4) * 230;
    hline(s, x, y, 222, C.ink, 1.5);
    txt(s, v, x, y + 16, 240, 80, { fontSize: 32, bold: true, color: c ?? C.ink });
    txt(s, l, x, y + 100, 222, 80, { fontSize: 10, color: C.ink2 });
  });
  txt(s, 'QUÉ NECESITÁBAMOS CAMBIAR', 1200, 362, 600, 24, { fontSize: 9, color: C.dec, charSpacing: 2.5 });
  const g: [string, string][] = [
    ['01  Capacidad desbalanceada', 'Ocupación TP 99% · PE 95,7% · DH 66,7%. TecnoPersonal cubría solo el 54% de su demanda: ≈53.000 unidades sin atender.'],
    ['02  Innovación estancada', 'Pequeño Electrodoméstico y DomoHogar en nivel 4, bajo la referencia de Japón (5), con presupuestos debajo del mínimo del manual.'],
    ['03  Un solo mercado, y perdiendo terreno', 'Participación en Japón de 49% a 43%: el mercado creció 19,5% y nuestros ingresos 7,3%. El freno fue la capacidad.'],
  ];
  g.forEach(([h, b], i) => {
    txt(s, h, 1200, 410 + i * 175, 600, 34, { fontSize: 13, bold: true, color: C.ink });
    txt(s, b, 1200, 452 + i * 175, 600, 110, { fontSize: 10, color: C.ink2 });
  });
  notes(s, 'empresa');
}

// 3 Diagnóstico
{
  const t: Theme = 'paper2';
  const s = base(t, { acc: 'Acto 1', rest: 'Diagnóstico estratégico' }, 'Diagnóstico §1 (PESTEL, FODA), §3 (Porter), §6 (5 fuerzas)');
  title(s, t, 'Estrategia de diferenciación:', 'competir con marca, tecnología e innovación, no con precio.');
  const q: [string, string, string[]][] = [
    ['Fortalezas', C.omega, ['Marca 55: la más alta del sector', 'Tecnología 7, dos fábricas HighTechnology', 'Endeudamiento 0,22: el más bajo', 'Resultado antes de impuestos +153% en 2025']],
    ['Oportunidades', C.omega, ['Japón: el sector cubrió solo el 85,2% de la demanda', 'USA y Canadá: renta 40.400 y 24% sin cubrir', 'Innovadores + Conservadores: 43% en Japón', 'Capacidad ociosa en DomoHogar (≈13.700 u.)']],
    ['Debilidades', C.risk, ['100% de los ingresos en Japón y Corea', '13,0% de las unidades: la más chica', 'TecnoPersonal al 99%, DomoHogar al 66,7%', 'Innovación 5,0 sin crecer; capacidades 7,7 → 7,1']],
    ['Amenazas', C.risk, ['Delta más barata (224 / 68 / 680) y margen 49%', 'Beta vende 2,6 veces más unidades', 'Flete caro desde Japón: UE cat. 5, USA cat. 3', 'Referencia de innovación TP ya en 7']],
  ];
  q.forEach(([h, c, it], i) => {
    const x = 120 + (i % 2) * 630, y = 318 + Math.floor(i / 2) * 258;
    rect(s, x, y, 610, 236, C.paper);
    rect(s, x, y, 610, 5, c);
    txt(s, h, x + 24, y + 22, 400, 34, { fontSize: 13.5, bold: true, color: C.ink });
    txt(s, i % 2 ? 'EXTERNO' : 'INTERNO', x + 440, y + 26, 146, 20, { fontSize: 8, color: C.mute, align: 'right', charSpacing: 2 });
    txt(s, it.map((x) => ({ text: x, options: { breakLine: true } })), x + 24, y + 70, 570, 160, { fontSize: 10, color: C.ink, paraSpaceAfter: 5 });
  });
  txt(s, 'Cinco fuerzas', 1420, 318, 380, 34, { fontSize: 13.5, bold: true, color: C.ink });
  const fz: [string, string][] = [['Rivalidad entre competidores', 'Alta'], ['Poder de los proveedores', 'Media-alta'], ['Poder de los compradores', 'Media'], ['Productos sustitutos', 'Baja-media'], ['Nuevos competidores', 'Baja']];
  fz.forEach(([a, b], i) => txt(s, [{ text: a + '\n', options: { color: C.ink } }, { text: b, options: { color: C.omega, bold: true } }], 1420, 372 + i * 76, 380, 64, { fontSize: 10 }));
  txt(s, 'Competir por precio contra Delta, con mejores costos, era perder la ventaja de la marca.', 1420, 760, 380, 90, { fontSize: 9.5, color: C.ink2 });
  const pe: [string, string][] = [['POLÍTICO', 'Toda la operación en Japón: expuesta al proteccionismo'], ['ECONÓMICO', 'Alto poder adquisitivo, pero dependencia del 100%'], ['SOCIAL', 'Más tecnología en los hogares; 43% valora la marca'], ['TECNOLÓGICO', 'IA, IoT y domótica: exige invertir en innovación'], ['ECOLÓGICO', 'Eficiencia energética: favorece a las HighTechnology'], ['LEGAL', 'Regulación e impuestos de cada país donde se produce']];
  hline(s, 120, 886, 1680, C.ink, 1.5);
  pe.forEach(([a, b], i) => txt(s, [{ text: a + '\n', options: { color: C.omega, fontSize: 8, charSpacing: 2 } }, { text: b, options: { color: C.ink2, fontSize: 8.5 } }], 120 + i * 283, 900, 265, 90, {}));
  notes(s, 'diagnostico');
}

ppEstrategia();

// 4 Cinco decisiones
{
  const t: Theme = 'dark';
  const s = base(t, { acc: 'Acto 2', rest: 'Cinco períodos, cinco decisiones' }, 'Informes 1, 2, 3, 5 §3 · Plan 5 §0');
  title(s, t, 'En cada período la demanda de TP y PE superó a nuestra capacidad.', 'Cada decisión fue una forma distinta de resolverlo.', 1720, 56);
  txt(s, 'Punto de partida 2025 · valor 3.139 · 2 fábricas · endeudamiento 0,22', 120, 350, 1200, 24, { fontSize: 9, color: C.muteD });
  hline(s, 120, 420, 1680, C.omegaD, 1.5);
  const cp = [
    ['2026', 'Optimizar antes de expandir', 'Precio, innovación y tecnología en Japón; usar la capacidad ociosa de DomoHogar.', '3.483', '2°', '2', '0,22'],
    ['2027', 'La expansión', 'Fábrica HighTechnology en USA y entrada a USA y Canadá, con un préstamo de $20M.', '3.560', '2°', '3', '0,61'],
    ['2028', 'Consolidar y corregir', 'El mismo gasto, reasignado de promoción a innovación y tecnología.', '3.769', '1°', '3', '0,52'],
    ['2029', 'Rentabilidad y eficiencia', 'Precios +3% a 5%, tecnología a mantenimiento, más utilidades retenidas.', '3.829', '2°', '3', '0,42'],
    ['2030', 'La decisión final', 'Segunda planta en USA pagada con caja propia, sin deuda nueva.', '3.847', '2°', '4', '0,35'],
  ];
  cp.forEach(([y, h, d, v, r, f, e], i) => {
    const x = 120 + i * 336;
    s.addShape(pptx.ShapeType.ellipse, { x: p(x), y: p(412), w: p(16), h: p(16), fill: { color: i === 1 ? C.dec : C.omegaD }, line: { type: 'none' } as any });
    txt(s, [{ text: `0${i + 1}`, options: { color: C.dec, bold: true } }, { text: '  ·  ' + y, options: { color: C.muteD } }], x, 452, 300, 24, { fontSize: 9 });
    txt(s, h, x, 486, 300, 80, { fontSize: 15.5, bold: true, color: C.white });
    txt(s, d, x, 576, 300, 130, { fontSize: 10, color: 'B9BECB' });
    hline(s, x, 724, 300, '2A3248', 0.75);
    txt(s, 'Valor · puesto', x, 744, 300, 20, { fontSize: 8.5, color: C.muteD });
    txt(s, [{ text: v + ' ', options: { color: C.white, fontSize: 29, bold: true } }, { text: r, options: { color: r === '1°' ? C.dec : C.muteD, fontSize: 15, bold: true } }], x, 770, 320, 70, {});
    txt(s, [{ text: `Fábricas ${f} · Deuda `, options: { color: C.muteD } }, { text: e, options: { color: e === '0,61' ? C.risk : C.muteD } }], x, 856, 300, 24, { fontSize: 8.5 });
  });
  notes(s, 'decisiones');
}

// 5 P1 decisión — apertura partida
function rawSlide(color: string) { const s = pptx.addSlide(); s.background = { color }; return s; }
function eyebrowAt(s: S, x: number, runs: PptxGenJS.TextProps[]) { txt(s, runs, x, 84, 900, 30, { fontSize: 10, charSpacing: 3 }); }
function opening(s: S, num: string, label: string, q: string, a: string, bgc: string, numC: string, fg: string = C.white, comp = '') {
  rect(s, 0, 0, 700, 1080, bgc);
  eyebrowAt(s, 120, [{ text: num + '  ', options: { color: numC, bold: true } }, { text: '·  ' + label.toUpperCase(), options: { color: fg } }]);
  txt(s, num, 110, 140, 560, 240, { fontSize: 105, bold: true, color: numC });
  txt(s, q, 120, 380, 500, 200, { fontSize: 21, color: fg });
  txt(s, '→ ' + a.toUpperCase(), 120, 590, 520, 30, { fontSize: 8.5, color: numC, charSpacing: 2 });
  if (comp) txt(s, [{ text: 'COMPETENCIA · ', options: { color: numC, fontSize: 8, charSpacing: 1.5 } }, { text: comp, options: { color: fg, fontSize: 8.5 } }], 120, 640, 500, 80, {});
}
{
  const s = rawSlide(C.paper);
  opening(s, '01', 'Período 1 · 2026', '¿Salir a otro mercado o rentabilizar el que ya teníamos?', 'Rentabilizar Japón', C.night, C.dec, C.white, 'Delta, único rival en Japón, vendía más barato y había pasado de 51% a 57% de las unidades.');
  [['DESCARTADA · ', 'Mercado nuevo ya', 'TP al 99% y PE al 95,7%: no había producto libre.'], ['POSTERGADA · ', 'Fábrica nueva', 'Dónde vender define dónde producir: compramos informes ($70.000).']].forEach(([t, h, x], i) => {
    hline(s, 120, 760 + i * 100, 500, '2A3248', 0.75);
    txt(s, [{ text: t, options: { color: C.muteD, fontSize: 8 } }, { text: h + '\n', options: { color: C.white, bold: true, fontSize: 9.5 } }, { text: x, options: { color: 'B9BECB', fontSize: 8.5 } }], 120, 772 + i * 100, 500, 80, {});
  });
  txt(s, 'Fuente: Plan 1 §1–§9 · Informe 1 §2', 1180, 86, 620, 30, { fontSize: 8, color: C.mute, align: 'right' });
  txt(s, [{ text: 'Cinco palancas, ', options: { color: C.ink } }, { text: 'sin construir nada.', options: { color: C.mute } }], 800, 150, 1000, 80, { fontSize: 26 });
  tableRows(s, 'light', [
    ['PALANCA', 'ANTES → DESPUÉS', 'POR QUÉ'],
    ['Precio TecnoPersonal', '228 → 238', 'Demanda ≈ 2 veces la producción: se sube sin perder unidades'],
    ['Innovación PE / DH', '$430k / $350k → $600k / $850k', 'Superar el mínimo del manual para pasar de nivel 4 a 5'],
    ['Tecnología industrial', '$250k → $750k', 'Nivel 7 → 8 para bajar el costo unitario'],
    ['Promoción', '$3,72M → $4,60M', 'Reforzar las marcas más bajas: PE (52) y DH (55)'],
    ['Producción DomoHogar', '25.000 → 32.000 u.', 'Usar la planta que trabajaba al 66,7%'],
  ], 800, 290, [230, 320, 450], { fontSize: 10, boldCol0: true, rowH: 62, left: true });
  txt(s, [{ text: 'Plan ≠ ejecución: ', options: { color: C.dec, bold: true } }, { text: 'el plan proponía bajar los dividendos a 50%; se mantuvieron en 80%.', options: { color: C.mute } }], 800, 700, 1000, 26, { fontSize: 9 });
  thread(s, 'light', 1, 800);
  notes(s, 'p1-decision');
}

// 6 P1 resultado — número protagonista
{
  const t: Theme = 'light';
  const s = base(t, { num: '01', rest: 'Período 1 · Resultados' }, 'Informe 1 §3a, §3b, §3c, §3g, §4e');
  title(s, t, 'Crecimos sin construir nada,', 'y llegamos al techo de capacidad.', 1100, 46);
  txt(s, 'VALOR DE LA COMPAÑÍA', 120, 300, 600, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2.5 });
  txt(s, '+10,98%', 110, 320, 1000, 260, { fontSize: 112, bold: true, color: C.omega });
  txt(s, '3.139 → 3.483 · 2° del sector, a 30 puntos de Beta · objetivo del manual: 8%', 120, 590, 1000, 30, { fontSize: 12, color: C.ink2 });
  txt(s, 'DEMANDA PROPIA CUBIERTA · 2026 (%)', 120, 690, 900, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2.5 });
  s.addChart(pptx.ChartType.bar, [{ name: 'Cubierta', labels: ['TecnoPersonal (≈38.000 sin atender)', 'Pequeño Electr. (≈72.000)', 'DomoHogar (≈6.000)'], values: [62, 74, 86] }], {
    x: p(110), y: p(720), w: p(960), h: p(200), barDir: 'bar', chartColors: [C.omega], valAxisMaxVal: 100, valAxisMinVal: 0, valAxisHidden: true, showValue: true, dataLabelFormatCode: '0"%"',
    dataLabelColor: C.ink, dataLabelFontSize: 9, ...axisTxt(false), valGridLine: { style: 'none' } as any, catAxisOrientation: 'maxMin', showLegend: false, barGapWidthPct: 60,
  } as any);
  [['Resultado después de impuestos', '+38,5%', '$3,20M → $4,43M'], ['Valor de marca', '55 → 79', 'la más alta del sector'], ['Costo unitario (tecnología 7 → 8)', '−5,0% a −6,3%', 'ahorro ≈ $1,6M por $0,5M invertidos']].forEach(([l, v, n], i) => {
    hline(s, 1200, 300 + i * 150, 600, C.ink, 1.5);
    kpi(s, t, 1200, 314 + i * 150, 600, l, v, n, undefined, 46);
  });
  hline(s, 1200, 760, 600, C.dec, 2);
  txt(s, [{ text: '≈116.000 unidades sin atender. ', options: { color: C.dec, bold: true } }, { text: 'Proyectamos un resultado parecido a 2025 y creció 38,5%: quedarse en Japón ya no alcanzaba.', options: { color: C.ink } }], 1200, 776, 600, 120, { fontSize: 10 });
  thread(s, t, 1);
  notes(s, 'p1-resultado');
}

// 7 P2 selección — apertura ámbar
{
  const s = rawSlide(C.paper);
  opening(s, '02', 'Período 2 · 2027', '¿Dónde crecer y dónde producir?', 'USA y Canadá, con fábrica propia', C.dec, 'FFFFFF', 'FFFFFF', 'en USA, Gama era el único rival y el sector atendía solo el 61–64% de la demanda.');
  txt(s, 'DÓNDE CONSTRUIR · INVERSIÓN', 120, 752, 520, 22, { fontSize: 8, color: 'FFE3D8', charSpacing: 2 });
  ([['HighTechnology · USA ✓', '$31,46M', 'produce donde vende · flete cat. 1'], ['HighTechnology · Japón', '$32,83M', 'más cara; se llenaría con demanda japonesa'], ['Allin One · México', '$16,54M', 'tecnología 0 · impuesto 16%']] as string[][]).forEach(([n, v, x], i) => {
    hline(s, 120, 780 + i * 76, 500, 'FFB39A', 0.75);
    txt(s, [{ text: n + '\n', options: { bold: true, fontSize: 10, color: 'FFFFFF' } }, { text: x, options: { fontSize: 8, color: 'FFE3D8' } }], 120, 788 + i * 76, 380, 60, {});
    txt(s, v, 480, 788 + i * 76, 140, 26, { fontSize: 10, color: 'FFFFFF', align: 'right' });
  });
  txt(s, 'Fuente: Plan 1 §1.2 · Plan 2 §1.1–§1.3', 1180, 86, 620, 30, { fontSize: 8, color: C.mute, align: 'right' });
  txt(s, [{ text: 'El mercado que mejor paga la diferenciación, ', options: { color: C.ink } }, { text: 'con la fábrica en destino.', options: { color: C.mute } }], 800, 150, 1000, 140, { fontSize: 23 });
  tableRows(s, 'light', [
    ['CRITERIO', 'USA Y CANADÁ', 'UE OCCIDENTAL', 'JAPÓN (ACTUAL)'],
    ['Renta per cápita', '40.400', '28.100', '28.570'],
    ['Innovadores + Conservadores', '55%', '44%', '43%'],
    ['Penetración del sector', '61% – 64%', '65% – 82%', '69% – 85%'],
    ['Sin atender TP/PE/DH (miles)', '34,7 / 118,4 / 17,7', '26,8 / 127,4 / 7,3', '57,4 / 96,4 / 11,9'],
    ['Flete desde Japón', 'Categoría 3', 'Categoría 5', 'Categoría 1'],
    ['Competidores', '1 (Gama)', '2', '2 (Omega, Delta)'],
    ['Precio de referencia', '200 / 60 / 650', '215 / 60 / 630', '260 / 70 / 720'],
  ], 800, 340, [280, 240, 220, 260], { fontSize: 9.5, hiCol: 1, rowH: 54 });
  txt(s, 'Fábrica y mercado en el mismo período: la planta abastece USA desde el primer día.', 800, 800, 1000, 26, { fontSize: 9, color: C.mute });
  thread(s, 'light', 2, 800);
  notes(s, 'p2-seleccion');
}

// 8 P2 mapa
{
  const t: Theme = 'light';
  const s = base(t, { num: '02', rest: 'Período 2 · La expansión en marcha' });
  title(s, t, 'Fábrica y mercado en el mismo período:', 'la planta de USA produjo desde el primer día.', 1150);
  s.addShape(pptx.ShapeType.line, { x: p(390), y: p(700), w: p(1010), h: 0, line: { color: C.omega, width: 2.5, beginArrowType: 'triangle' } } as any);
  txt(s, 'USA → Japón · ≈10.000 TP + 41.000 PE', 600, 660, 600, 26, { fontSize: 9.5, color: C.omega, align: 'center' });
  txt(s, 'Japón → USA: flete cat. 3 · producir en destino: cat. 1', 560, 610, 680, 26, { fontSize: 8.5, color: C.mute, align: 'center' });
  rect(s, 260, 674, 52, 52, C.ink); rect(s, 320, 674, 52, 52, C.ink); rect(s, 1414, 674, 52, 52, C.dec);
  txt(s, [{ text: 'Japón y Corea\n', options: { bold: true, fontSize: 15, color: C.ink } }, { text: '2 plantas HighTechnology\n', options: { fontSize: 9, color: C.mute } }, { text: '364.432\n', options: { bold: true, fontSize: 33, color: C.ink } }, { text: 'unidades · +20,3% · 48,9% del mercado', options: { fontSize: 9, color: C.mute } }], 260, 750, 600, 220, {});
  txt(s, [{ text: 'USA y Canadá\n', options: { bold: true, fontSize: 15, color: C.ink } }, { text: 'planta nueva · $31.455.000\n', options: { fontSize: 9, color: C.mute } }, { text: '85.769\n', options: { bold: true, fontSize: 33, color: C.dec } }, { text: 'unidades en el primer año · 18,5% de los ingresos', options: { fontSize: 9, color: C.mute } }], 1414, 750, 420, 220, {});
  s.addShape(pptx.ShapeType.line, { x: p(1380), y: p(118), w: 0, h: p(330), line: { color: C.ink, width: 1.5 } });
  txt(s, 'Fuente: Informe 2 §3b, §3c, §3f', 1410, 118, 400, 20, { fontSize: 8, color: C.mute });
  kpi(s, t, 1410, 150, 400, 'Resultado después de impuestos', '+99,5%', '', undefined, 72);
  txt(s, [{ text: 'Unidades +48,6% · ocupación 96,9%\n', options: { color: C.ink } }, { text: 'Endeudamiento 0,22 → ', options: { color: C.ink } }, { text: '0,61', options: { color: C.risk, bold: true } }], 1410, 300, 440, 120, { fontSize: 12 });
  thread(s, t, 2);
  notes(s, 'p2-mapa');
}

// 9 P2 costo
{
  const t: Theme = 'dark';
  const s = base(t, { num: '02', rest: 'Período 2 · El costo de crecer' }, 'Informes 1 y 2 §3a, §3f · Plan 2 §8');
  title(s, t, 'El resultado se duplicó, pero el valor subió solo 2,19%.', 'Dos parámetros explican la diferencia.');
  txt(s, 'CAMBIO DE PUNTOS POR PARÁMETRO DEL VALOR, 2026 → 2027', 120, 340, 900, 22, { fontSize: 8.5, color: C.muteD, charSpacing: 2.5 });
  s.addChart(pptx.ChartType.bar, [{ name: 'Puntos', labels: ['Resultados Económicos', 'Participación de Mercado', 'Valor de Marca', 'Tecnología Industrial', 'Endeudamiento y Solvencia', 'Innovación de Producto'], values: [99, 27, 19, 10, -30, -61] }], {
    x: p(110), y: p(370), w: p(900), h: p(470), barDir: 'bar', chartColors: [C.omegaD], invertIfNegative: false, showValue: true, dataLabelColor: C.white, dataLabelFontSize: 9,
    ...axisTxt(true), catAxisLabelPos: 'low', catAxisOrientation: 'maxMin', valAxisHidden: true, valGridLine: { style: 'none' } as any, showLegend: false, barGapWidthPct: 45,
  } as any);
  txt(s, 'CÓMO SE PAGÓ LA FÁBRICA ($31,46M PLANTA Y EQUIPOS, SIN IMPLANTACIÓN · $32,19M CON IMPLANTACIÓN)', 1100, 340, 700, 22, { fontSize: 8.5, color: C.muteD, charSpacing: 2.5 });
  rect(s, 1100, 378, 445, 44, C.risk); rect(s, 1548, 378, 252, 44, C.omegaD);
  txt(s, 'Préstamo LP $20M · 64%', 1114, 378, 430, 44, { fontSize: 9.5, color: 'FFFFFF', valign: 'middle' });
  txt(s, 'Propios ≈$11,5M*', 1560, 378, 240, 44, { fontSize: 9.5, color: 'FFFFFF', valign: 'middle' });
  txt(s, [{ text: 'Préstamo al 6,3% a 12 años · dividendos 80% → 50% · ', options: { color: 'B9BECB' } }, { text: 'endeudamiento 0,61, el más alto del sector', options: { color: C.risk } }], 1100, 440, 700, 60, { fontSize: 10 });
  txt(s, '* derivado: inversión − préstamo (con implantación, ≈$12,2M propios)', 1100, 506, 600, 20, { fontSize: 8, color: C.muteD });
  txt(s, 'LO QUE APRENDIMOS', 1100, 580, 700, 22, { fontSize: 8.5, color: C.dec, charSpacing: 2.5 });
  txt(s, [
    { text: 'Innovación premia la mejora, no el nivel. ', options: { bold: true, color: C.white } }, { text: 'Sostener 7 / 5 / 5 costó 61 puntos.', options: { color: 'B9BECB', breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'El préstamo fue más grande de lo necesario. ', options: { bold: true, color: C.white } }, { text: 'Cerramos con $12,1M de caja (estimábamos ≈$5,5M): con $13M a $14M alcanzaba.', options: { color: 'B9BECB' } },
  ], 1100, 616, 700, 260, { fontSize: 11 });
  thread(s, t, 2);
  notes(s, 'p2-costo');
}

// 10 P3 — apertura partida en azul
{
  const s = rawSlide(C.paper);
  opening(s, '03', 'Período 3 · 2028', '¿Cómo seguir creciendo sin gastar más?', 'Mismo presupuesto, mejor repartido', C.omega, 'FFFFFF', 'FFFFFF', 'Gama subió a la referencia (200 / 60 / 650) y quedamos los más baratos de USA sin bajar precio.');
  txt(s, 'PRESUPUESTO ESTRATÉGICO · $M · TOTAL 9,6', 120, 770, 520, 22, { fontSize: 8, color: 'DDE4FF', charSpacing: 2 });
  [['Promoción', '6,90 → 6,40', '−0,50'], ['Innovación', '1,85 → 2,20', '+0,35'], ['Tecnología', '0,85 → 1,00', '+0,15']].forEach(([a, b, c], i) => {
    hline(s, 120, 802 + i * 60, 500, '7F9BFF', 0.75);
    txt(s, a, 120, 814 + i * 60, 170, 30, { fontSize: 10.5, bold: true, color: 'FFFFFF' });
    txt(s, b, 290, 814 + i * 60, 200, 30, { fontSize: 9.5, color: 'DDE4FF' });
    txt(s, c, 500, 812 + i * 60, 120, 30, { fontSize: 12, color: 'FFFFFF', align: 'right' });
  });
  txt(s, 'Fuente: Plan 3 §1–§8 · Informe 3 §2, §3', 1180, 86, 620, 30, { fontSize: 8, color: C.mute, align: 'right' });
  txt(s, [{ text: 'Sacamos promoción donde la marca estaba saturada ', options: { color: C.ink } }, { text: 'y la pusimos en innovación.', options: { color: C.mute } }], 800, 150, 1000, 170, { fontSize: 26 });
  const k: [string, string, string, string?][] = [
    ['Innovación (parámetro)', '498 → 604', '+106 pts · PE y DH de 5 a 6'], ['Tecnología industrial', '9 → 10', 'el máximo de la escala'],
    ['Ventas en USA', '+36,2%', 'marca 26 → 41'], ['Costo DomoHogar USA', '$431 → $377', 'al cargar la planta 10k → 17k'],
    ['Endeudamiento', '0,61 → 0,52', 'sin préstamos · caja $23,7M'], ['Valor de la compañía', '3.769 · 1°', 'Beta penalizada (×0,95)', C.dec],
  ];
  k.forEach(([a, b, c, col], i) => kpi(s, 'light', 800 + (i % 2) * 520, 390 + Math.floor(i / 2) * 150, 480, a, b, c, col, 44));
  txt(s, [{ text: 'La marca en Japón llegó a 100 en las tres líneas con $600.000 menos de promoción. ', options: { color: C.ink2 } }, { text: 'Pendiente: ', options: { bold: true, color: C.ink } }, { text: 'precios sin cambios con la demanda 60% por encima de la capacidad.', options: { color: C.ink2 } }], 800, 850, 1000, 70, { fontSize: 9.5 });
  thread(s, 'light', 3, 800);
  notes(s, 'p3');
}

// 11 P4 decisión — apertura grafito + burbujas
{
  const s = rawSlide(C.paper);
  opening(s, '04', 'Período 4 · 2029', '¿Qué producto deja más plata?', 'Subir precios y llenar las tres líneas', C.graphite, C.cyan, C.white, 'Delta cobraba 250 / 72 / 710 y en USA aparecieron otras dos compañías (198/59/645 y 220/70/700): teníamos espacio para subir.');
  ([['Precios Japón', 'TP 238→250 · DH 685→705'], ['Precios USA', '195→205 · 59→61 · 640→660'], ['Tecnología', '$1,0M → $0,4M (nivel 10)'], ['Promoción', 'Japón −$0,7M · USA +$0,6M'], ['Innovación', 'PE y DH de 6 a 7'], ['Producción', 'DomoHogar completo: 63.000'], ['Dividendos', '50% → 30%']] as string[][]).forEach(([k, v], i) => {
    hline(s, 120, 760 + i * 36, 500, '2A3248', 0.75);
    txt(s, k, 120, 766 + i * 36, 150, 26, { fontSize: 8, bold: true, color: C.white });
    txt(s, v, 270, 766 + i * 36, 350, 26, { fontSize: 8, color: 'B9BECB' });
  });
  txt(s, 'Fuente: Plan 4 §1–§9 · sin Informe 4 (error de la simulación)', 1180, 86, 620, 30, { fontSize: 8, color: C.mute, align: 'right' });
  txt(s, [{ text: 'El producto con más margen porcentual ', options: { color: C.ink } }, { text: 'no es el que más dinero deja.', options: { color: C.mute } }], 800, 150, 1000, 140, { fontSize: 23 });
  const X0 = 900, X1 = 1560, Y0 = 860, Y1 = 400;
  const sx = (v: number) => X0 + ((v - 40) / 26) * (X1 - X0); const sy = (v: number) => Y0 - (v / 340) * (Y0 - Y1);
  [0, 100, 200, 300].forEach((v) => { hline(s, X0, sy(v), X1 - X0, v ? 'E2DDD0' : C.ink, v ? 0.5 : 1); txt(s, '$' + v, X0 - 80, sy(v) - 10, 66, 20, { fontSize: 8, color: C.mute, align: 'right' }); });
  [40, 45, 50, 55, 60, 65].forEach((v) => txt(s, v + '%', sx(v) - 30, Y0 + 12, 60, 20, { fontSize: 8, color: C.mute, align: 'center' }));
  txt(s, 'MARGEN % (2028) →', X1 - 300, Y0 + 40, 300, 20, { fontSize: 8, color: C.mute, align: 'right' });
  txt(s, '↑ MARGEN POR UNIDAD · TAMAÑO = MARGEN BRUTO TOTAL', X0 - 60, Y1 - 44, 760, 20, { fontSize: 8, color: C.mute });
  ([['TecnoPersonal', 52.9, 120, 11.2], ['Pequeño Electrodoméstico', 61.8, 43, 13.5], ['DomoHogar', 43.8, 295, 17.9]] as [string, number, number, number][]).forEach(([n, pc, u, m]) => {
    const r = Math.sqrt(m) * 16; const cx = sx(pc), cy = sy(u); const left = pc > 60;
    s.addShape(pptx.ShapeType.ellipse, { x: p(cx - r), y: p(cy - r), w: p(2 * r), h: p(2 * r), fill: { color: u > 200 ? C.dec : pc > 60 ? C.ink : 'B9B3A6' }, line: { type: 'none' } as any });
    txt(s, [{ text: n + '\n', options: { bold: true, fontSize: 10.5, color: C.ink } }, { text: `${dec(pc, 1)}% · ≈$${u}/u · bruto ≈$${dec(m, 1)}M`, options: { fontSize: 8, color: C.ink2 } }], left ? cx - r - 400 : cx + r + 14, cy - 18, 386, 60, { align: left ? 'right' : 'left' });
  });
  txt(s, 'Cada planta tiene capacidad separada por producto: producir menos PE no libera capacidad para DH.', 800, 930, 1000, 26, { fontSize: 8, color: C.mute });
  thread(s, 'light', 4, 800);
  notes(s, 'p4-decision');
}

// 12 P4 resultado — cara a cara
{
  const t: Theme = 'paper2';
  const s = base(t, { num: '04', rest: 'Período 4 · Resultados' }, 'Plan 5 §0, §4 · Informe 5 §3 (columna 2029) · planilla D4');
  title(s, t, 'Ganamos margen sin perder ventas totales (+0,4%)', 'y quedamos a 5 puntos del primer puesto.', 1560, 46);
  txt(s, 'OMEGA · 2°', 120, 290, 600, 26, { fontSize: 10, color: C.omega, charSpacing: 2.5 });
  txt(s, '3.829', 110, 310, 760, 220, { fontSize: 92, bold: true, color: C.omega });
  txt(s, [{ text: '5\n', options: { fontSize: 58, bold: true, color: C.dec } }, { text: 'PUNTOS DE DIFERENCIA', options: { fontSize: 8.5, color: C.dec, charSpacing: 2 } }], 760, 340, 400, 200, { align: 'center' });
  txt(s, 'BETA · 1°', 1100, 290, 700, 26, { fontSize: 10, color: '9C9588', charSpacing: 2.5, align: 'right' });
  txt(s, '3.834', 1040, 310, 760, 220, { fontSize: 92, bold: true, color: '9C9588', align: 'right' });
  txt(s, 'Lo que nos separó: Endeudamiento y Solvencia, 68 puntos detrás de Beta (Plan 5 §0)', 120, 545, 1680, 26, { fontSize: 9, color: C.mute, align: 'center' });
  hline(s, 120, 630, 1680, C.line, 1);
  kpi(s, t, 120, 660, 250, 'Margen', '48% → 50%', '', C.omega, 40);
  kpi(s, t, 370, 660, 250, 'Resultado neto', '+20,3%', '$12,98M', undefined, 40);
  kpi(s, t, 620, 660, 250, 'Endeudamiento', '0,52 → 0,42', '', undefined, 40);
  kpi(s, t, 870, 660, 250, 'Caja', '$39,4M', 'sin préstamos', undefined, 40);
  txt(s, 'Plan 4 vs. real: resultado antes de impuestos ≈ +$3,3M → +$2,96M · margen ≈ 49% → 50% · endeudamiento ≈ 0,42 → 0,42 · unidades +0,4%', 120, 850, 1000, 50, { fontSize: 8, color: C.mute });
  s.addShape(pptx.ShapeType.line, { x: p(1220), y: p(660), w: 0, h: p(220), line: { color: C.risk, width: 2.5 } });
  txt(s, [{ text: 'EFECTO NO BUSCADO\n', options: { color: C.risk, fontSize: 8.5, charSpacing: 2 } }, { text: '−14,9%\n', options: { color: C.ink, fontSize: 26, bold: true } }, { text: 'Pequeño Electrodoméstico en Japón (234.824 → 199.736 u.): a 74 quedó más caro que Delta (72). Se corrigió en el P5.', options: { color: C.ink2, fontSize: 9.5 } }], 1246, 660, 560, 240, {});
  thread(s, t, 4);
  notes(s, 'p4-resultado');
}

// 13 P5 decisión — apertura invertida (papel sobre oscuro)
{
  const s = rawSlide(C.night);
  opening(s, '05', 'Período 5 · 2030', '¿Invertir en el último período? ¿Con qué fondos?', 'Segunda planta en USA, con caja propia', C.paper, C.omega, C.ink, 'Beta nos sacaba 68 puntos en endeudamiento: no podíamos financiar la planta con deuda.');
  hline(s, 120, 730, 500, C.line, 0.75);
  txt(s, 'Caja disponible $39,4M · inversión $31,46M + implantación estimada $0,73M.', 120, 742, 500, 60, { fontSize: 9.5, color: C.ink2 });
  hline(s, 120, 820, 500, C.line, 0.75);
  txt(s, [{ text: 'Descartado: ', options: { bold: true, color: C.ink } }, { text: 'mercado nuevo (marca cero en el último período, flete cat. 4–5) y préstamo.', options: { color: C.ink2 } }], 120, 832, 500, 80, { fontSize: 9.5 });
  txt(s, 'Fuente: Plan 5 §0–§9 · Informe 5 §2, §3f', 1180, 86, 620, 30, { fontSize: 8, color: C.muteD, align: 'right' });
  txt(s, [{ text: 'Faltaba capacidad y sobraba caja: ', options: { color: C.white } }, { text: 'invertir sin endeudarse.', options: { color: C.muteD } }], 800, 150, 1000, 140, { fontSize: 23 });
  txt(s, 'SIN ATENDER VS. UNA PLANTA NUEVA', 800, 330, 480, 22, { fontSize: 8, color: C.muteD, charSpacing: 2 });
  s.addChart(pptx.ChartType.bar, [
    { name: 'Sin atender (72% / 70% / 73% cubierto)', labels: ['TP', 'PE', 'DH'], values: [36000, 134000, 23000] },
    { name: 'Una HighTechnology', labels: ['TP', 'PE', 'DH'], values: [30000, 100000, 20000] },
  ], { x: p(790), y: p(360), w: p(490), h: p(380), barDir: 'col', chartColors: [C.muteD, C.omegaD], showValue: true, dataLabelFormatCode: '#,##0', dataLabelColor: C.white, dataLabelFontSize: 7.5, ...axisTxt(true), valAxisHidden: true, valGridLine: { style: 'none' } as any, showLegend: true, legendPos: 'b', legendColor: C.muteD, legendFontFace: F, legendFontSize: 7 } as any);
  txt(s, 'PASIVO ÷ PATRIMONIO', 1330, 330, 470, 22, { fontSize: 8, color: C.dec, charSpacing: 2 });
  ([['2029', 29.4, 69.5, '0,42', '≈'], ['2030', 30.4, 85.7, '0,35', '']] as [string, number, number, string, string][]).forEach(([y, pas, pat, r, ap], i) => {
    const y0 = 380 + i * 150; const sb = (v: number) => (v / 100) * 300;
    txt(s, [{ text: y + '\n', options: { color: C.white, bold: true, fontSize: 12 } }, { text: 'ratio ' + r, options: { color: C.muteD, fontSize: 8 } }], 1330, y0, 90, 60, {});
    rect(s, 1420, y0 + 4, sb(pas), 30, C.risk); txt(s, `pasivo $${dec(pas, 1)}M`, 1428 + sb(pas), y0 + 9, 200, 22, { fontSize: 8, color: C.white });
    rect(s, 1420, y0 + 42, sb(pat), 30, C.cyan); txt(s, `${ap}patrimonio $${dec(pat, 1)}M`, 1420, y0 + 78, 300, 22, { fontSize: 8, color: C.muteD });
  });
  txt(s, 'Con caja el pasivo casi no cambió y el patrimonio creció: el ratio bajó.', 1330, 690, 470, 60, { fontSize: 9, color: 'C8CCD6' });
  hline(s, 800, 790, 1000, '2A3248', 0.75);
  txt(s, 'Con préstamo hubiéramos empeorado el único parámetro donde Beta nos sacaba ventaja clara (68 puntos). Además: innovación 7 → 8 en las tres líneas y delegación comercial en USA.', 800, 806, 1000, 80, { fontSize: 9.5, color: 'C8CCD6' });
  thread(s, 'dark', 5, 800);
  notes(s, 'p5-decision');
}

// 14 P5 resultado — pantalla partida
{
  const t: Theme = 'light';
  const s = base(t, { num: '05', rest: 'Período 5 · Resultados' }, 'Informe 5 §3b, §3c, §3e, §4a');
  title(s, t, 'El mejor año de OMEGA,', 'aunque la producción nueva se vendió en Japón y no en USA.', 1560, 46);
  ([['Ingresos', '$113,7M', '+30,4%'], ['Resultado después de imp.', '$18,78M', '+44,7% · plan ≈ +35%'], ['Unidades', '613.882', '+31,3%'], ['Endeudamiento', '0,35', 'sin deuda nueva']] as string[][]).forEach(([l, v, n], i) => kpi(s, t, 120 + i * 420, 300, 400, l, v, n, undefined, 40));
  rect(s, 0, 470, 960, 490, C.night); rect(s, 960, 470, 960, 490, C.paper2);
  txt(s, [{ text: 'JAPÓN Y COREA\n', options: { color: C.cyan, fontSize: 9, charSpacing: 2 } }, { text: '446.785\n', options: { color: C.white, fontSize: 62, bold: true } }, { text: 'unidades · +40,8%\n\n', options: { color: C.cyan, fontSize: 10 } }, { text: 'Ingresos $94,1M (+42,2%) · marca 100 · 49% del mercado. Vendió ≈30.000 TP, 72.000 PE y 29.000 DH por encima de su capacidad: salieron de USA.', options: { color: 'B9BECB', fontSize: 10 } }], 120, 510, 760, 420, {});
  txt(s, [{ text: 'USA Y CANADÁ\n', options: { color: C.dec, fontSize: 9, charSpacing: 2 } }, { text: '167.097\n', options: { color: C.ink, fontSize: 62, bold: true } }, { text: 'unidades · +11,1%\n\n', options: { color: C.dec, fontSize: 10 } }, { text: 'Ingresos $19,6M (−6,9%) · DomoHogar −38,6% con la marca subiendo de 60 a 87. Logística total +78,4% y margen 50% → 49%.', options: { color: C.ink2, fontSize: 10 } }], 1060, 510, 740, 420, {});
  thread(s, t, 5);
  notes(s, 'p5-resultado');
}

// Tablero de decisiones — cierre del Acto 2
{
  const t: Theme = 'light';
  const s = base(t, { acc: 'Acto 2', rest: 'Tablero de decisiones' }, 'Planes 1–5 · Informes 1, 2, 3 y 5 §2 · *P4: Plan 4, confirmado por el punto de partida del Plan 5');
  title(s, t, 'Cinco años de decisiones, área por área:', 'cada hoja del simulador movida con un mismo objetivo.', 1600, 50);
  const head = ['', ...TABLERO_COLS];
  const rows = [head, ...TABLERO.map(([k, v]) => [k, ...v]), ['Valor · puesto', ...TABLERO_RES]];
  s.addTable(rows.map((r, ri) => r.map((c, ci) => ({ text: c, options: {
    fontFace: F, fontSize: ri === 0 ? 8 : 8.5, bold: ci === 0 || ri === rows.length - 1,
    color: ri === 0 ? (ci === 2 || ci === 5 ? C.dec : C.mute) : ri === rows.length - 1 ? (ci === 3 ? C.dec : C.omega) : c.startsWith('Sin ') ? C.mute : C.ink,
    fill: { color: ri === rows.length - 1 ? 'E4E5EC' : bg(t) }, valign: 'top', align: 'left',
    border: [{ type: 'none' }, { type: 'none' }, { pt: ri === 0 ? 1.5 : 0.5, color: ri === 0 ? C.ink : C.line }, { type: 'none' }] as any,
    margin: [0.04, 0.06, 0.04, 0.06],
  } }))) as any, { x: p(120), y: p(300), colW: [190, 298, 298, 298, 298, 298].map(p), rowH: p(58) });
  txt(s, 'Las dos grandes decisiones (columnas destacadas) fueron las fábricas; el resto de las áreas se ajustó cada período para llenarlas, venderlas y pagarlas.', 120, 1000, 1680, 30, { fontSize: 8.5, color: C.mute });
  notes(s, 'tablero');
}

ppMercadoJuega();

// 15 Valor
{
  const t: Theme = 'graphite';
  const s = base(t, { acc: 'Acto 3', rest: 'Valor de la compañía' }, 'Informes 1, 2, 3, 5 §3a · Plan 5 §0');
  title(s, t, 'De 3.139 a 3.847 puntos: +22,6%.', 'Primeros en 2028, segundos al cierre, a 44 puntos de Beta.');
  const order = ['Omega', 'Beta', 'Delta', 'Gama', 'Alfa'];
  s.addChart(pptx.ChartType.line, order.map((c) => ({ name: `${c} ${valorCompetencia[c][5].toLocaleString('es-AR')}`, labels: [...SHORT], values: valorCompetencia[c] })), {
    x: p(110), y: p(360), w: p(1700), h: p(640), chartColors: [C.omegaD, C.beta, '5A6176', '4A5168', '3E4559'], lineSize: 2, lineDataSymbol: 'circle', lineDataSymbolSize: 5,
    valAxisMinVal: 2900, valAxisMaxVal: 4000, valAxisMajorUnit: 300, valAxisLabelFormatCode: '#,##0', ...axisTxt(true), showLegend: true, legendPos: 'r', legendColor: C.white, legendFontFace: F, legendFontSize: 10,
    valAxisTitle: 'puntos', showValAxisTitle: true, valAxisTitleColor: C.muteD, valAxisTitleFontSize: 8,
  } as any);
  txt(s, 'P3: 1° con 3.769 (Beta penalizada ×0,95) · variaciones: +10,98% · +2,19% · +5,87% · +1,59% · +0,45%', 120, 1010, 1600, 24, { fontSize: 9, color: C.dec });
  notes(s, 'valor');
}

ppMarketing();
ppPrecios();

// 17 Comercial
{
  const t: Theme = 'light';
  const s = base(t, { acc: 'Acto 3', rest: 'Evolución comercial' }, 'Informes 1–5 §3b, §3c · Plan 5 §0 · Diagnóstico');
  title(s, t, 'De un mercado a dos,', 'con la marca y la innovación más altas del sector al cierre.');
  s.addChart(pptx.ChartType.bar, [
    { name: 'Japón y Corea', labels: [...SHORT], values: unidadesMercado.japonTotal },
    { name: 'USA y Canadá', labels: [...SHORT], values: unidadesMercado.usaTotal },
  ], { x: p(110), y: p(340), w: p(1000), h: p(540), barDir: 'col', barGrouping: 'stacked', chartColors: [C.ink, C.dec], ...axisTxt(false), valAxisLabelFormatCode: '#,##0', showLegend: true, legendPos: 't', legendFontFace: F, legendFontSize: 9, barGapWidthPct: 45 } as any);
  tableRows(s, t, [['', ...SHORT], ['Part. unidades', ...serie.partUnidades.map((v) => dec(v, 1) + '%')], ['Part. ingresos', ...serie.partIngresos.map((v) => dec(v, 1) + '%')]], 120, 890, [190, ...Array(6).fill(140)], { fontSize: 9, rowH: 30 });
  const sm: [string, number[], string][] = [['Valor de marca', serie.marca, '55 → 96 · empate 1°'], ['Innovación de producto', serie.innovacion, '5,0 → 8,0 · 1° del sector'], ['Tecnología industrial', serie.tecnologia, '7 → 10 · 1° · máximo']];
  sm.forEach(([nm, v, l], i) => {
    const y = 360 + i * 170;
    hline(s, 1180, y, 620, C.ink, 1.5);
    txt(s, [{ text: nm + '\n', options: { bold: true, fontSize: 11 } }, { text: l, options: { fontSize: 15, bold: true, color: C.omega } }], 1180, y + 14, 300, 120, { color: C.ink });
    s.addChart(pptx.ChartType.line, [{ name: nm, labels: [...SHORT], values: v }], { x: p(1470), y: p(y + 6), w: p(330), h: p(150), chartColors: [C.omega], lineSize: 2, lineDataSymbol: 'none', catAxisHidden: true, valAxisHidden: true, valGridLine: { style: 'none' } as any, catAxisLineShow: false, showLegend: false, valAxisMinVal: Math.min(...v) * 0.9 } as any);
  });
  txt(s, 'Posicionamiento: innovación 8 / 8 / 8 frente a referencias de Japón 7 / 6 / 6 y USA 7 / 6 / 5 (referencias usadas en el Plan de Decisiones 5). Esa ventaja, con la marca en 96, sostuvo precios cerca de la referencia (TP Japón 228 → 250).', 1180, 880, 620, 80, { fontSize: 9.5, color: C.ink2 });
  notes(s, 'comercial');
}

// 18 Operativa
{
  const t: Theme = 'paper2';
  const s = base(t, { acc: 'Acto 3', rest: 'Evolución operativa' }, 'Planes 1–5 (capacidad) · Informes 1–5 (unidades, ocupación, costo)');
  title(s, t, 'Duplicamos la capacidad', 'y aun así la demanda de TP y PE fue siempre mayor.');
  s.addChart(pptx.ChartType.bar, [
    { name: 'Capacidad instalada', labels: [...SHORT], values: capacidad.total },
    { name: 'Unidades vendidas', labels: [...SHORT], values: serie.unidades },
  ], { x: p(110), y: p(340), w: p(1000), h: p(540), barDir: 'col', chartColors: ['B9B3A6', C.omega], ...axisTxt(false), valAxisLabelFormatCode: '#,##0', showLegend: true, legendPos: 't', legendFontFace: F, legendFontSize: 9, barGapWidthPct: 40, barOverlapPct: -10 } as any);
  tableRows(s, t, [['', ...SHORT], ['Fábricas', ...serie.fabricas.map(String)], ['Ocupación', ...serie.ocupacion.map((v) => dec(v, 1) + '%')]], 120, 890, [190, ...Array(6).fill(140)], { fontSize: 9, rowH: 30 });
  txt(s, 'DEMANDA PROPIA CUBIERTA', 1180, 340, 620, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2.5 });
  tableRows(s, t, [['', ...SHORT], ...(['TP', 'PE', 'DH'] as const).map((k) => [k, ...capacidad.cobertura[k].map((v) => (v == null ? '—' : v + '%'))])], 1180, 372, [80, ...Array(6).fill(90)], { fontSize: 9.5, boldCol0: true, rowH: 38 });
  txt(s, 'COSTO UNITARIO DE FABRICACIÓN', 1180, 560, 620, 22, { fontSize: 8.5, color: C.mute, charSpacing: 2.5 });
  tableRows(s, t, [['', '2025', '2028 (mín.)', '2030'], ...(['TP', 'PE', 'DH'] as const).map((k) => [k, dec(costoUnitario[k][1], 1), dec(costoUnitario[k][4], 1), dec(costoUnitario[k][6], 1)])], 1180, 592, [80, 180, 180, 180], { fontSize: 9.5, boldCol0: true, hiCol: 2, rowH: 38 });
  txt(s, 'La tecnología (7 → 10) bajó el costo hasta 2028. Con la escala en el máximo, desde 2029 ya no baja. Logística sobre ventas: 1,3% · 1,7% · 2,0% · 1,4% · 1,9% (2026–2030): producir en destino la contiene; enviar de USA a Japón la sube (2027 y 2030).', 1180, 770, 620, 130, { fontSize: 9.5, color: C.ink2 });
  notes(s, 'operativa');
}

// 16 Ingresos y resultados — columna lateral
{
  const s = rawSlide(C.paper);
  rect(s, 680, 0, 1240, 1080, C.paper2);
  eyebrowAt(s, 120, [{ text: 'Acto 3  ', options: { color: C.omega, bold: true } }, { text: '·  INGRESOS Y RESULTADOS', options: { color: C.mute } }]);
  txt(s, 'Fuente: Diagnóstico §4 · Informes 1–5 §3b, §3e · Plan 5 §0', 1180, 86, 620, 30, { fontSize: 8, color: C.mute, align: 'right' });
  txt(s, [{ text: 'Ingresos ×2,35 y resultado ×5,87: ', options: { color: C.ink } }, { text: 'crecimos más en rentabilidad que en tamaño.', options: { color: C.mute } }], 120, 150, 500, 360, { fontSize: 27 });
  txt(s, ['P1 · Precio, tecnología y DomoHogar: resultado +38,5% con 12,4% más de ingresos.', 'P2 · La planta de USA: ingresos +43,3% y resultado +99,5%.', 'P4 · Precio: margen 50%, el más alto de la etapa.', 'P5 · Segunda planta: ingresos +30,4% y resultado +44,7%.'].map((x) => ({ text: x, options: { breakLine: true } })), 120, 540, 480, 400, { fontSize: 9.5, color: C.ink, paraSpaceAfter: 12 });
  s.addChart(pptx.ChartType.bar, [
    { name: 'Ingresos ($M)', labels: [...SHORT], values: serie.ingresos.map((v) => +(v / 1e6).toFixed(1)) },
    { name: 'Resultado después de impuestos ($M)', labels: [...SHORT], values: serie.resNeto.map((v) => +(v / 1e6).toFixed(1)) },
  ], { x: p(720), y: p(300), w: p(1100), h: p(560), barDir: 'col', chartColors: [C.others, C.omega], showValue: true, dataLabelFormatCode: '"$"0.0"M"', dataLabelFontSize: 8, ...axisTxt(false), valAxisLabelFormatCode: '"$"0"M"', showLegend: true, legendPos: 't', legendFontFace: F, legendFontSize: 9, barGapWidthPct: 40 } as any);
  tableRows(s, 'paper2', [['', ...SHORT], ['Margen', ...serie.margen.map((v) => v + '%')], ['Res. op. / ingresos', ...serie.resOperativo.map((r, i) => dec((r / serie.ingresos[i]) * 100, 1) + '%')], ['ROE', ...serie.roe.map((v) => dec(v, 1) + '%')]], 730, 880, [200, ...Array(6).fill(145)], { fontSize: 9, rowH: 30 });
  notes(s, 'ingresos');
}

ppCuenta();
ppCashFlow();

// 19 Financiera
{
  const t: Theme = 'dark';
  const s = base(t, { acc: 'Acto 3', rest: 'Evolución financiera' }, 'Informes 1–5 §3f · Plan 5 §0 · planillas de cash flow');
  title(s, t, 'El préstamo de 2027 financió la expansión;', 'bajamos el ratio con utilidades retenidas, sin pedir más deuda.');
  s.addChart(pptx.ChartType.bar, [
    { name: 'Caja (balance) $M', labels: [...SHORT], values: serie.caja.map((v) => +(v / 1e6).toFixed(1)) },
    { name: 'Préstamo LP $M', labels: [...SHORT], values: serie.prestamoLP.map((v) => +(v / 1e6).toFixed(1)) },
  ], { x: p(110), y: p(340), w: p(1060), h: p(380), barDir: 'col', chartColors: [C.cyan, C.risk], showValue: true, dataLabelFormatCode: '0.0', dataLabelColor: C.white, dataLabelFontSize: 8, ...axisTxt(true), valAxisHidden: true, valGridLine: { style: 'none' } as any, showLegend: true, legendPos: 't', legendColor: C.muteD, legendFontFace: F, legendFontSize: 9 } as any);
  s.addChart(pptx.ChartType.line, [{ name: 'Endeudamiento (pasivo / patrimonio) · el más alto del sector desde 2027', labels: [...SHORT], values: serie.endeudamiento }], { x: p(110), y: p(740), w: p(1060), h: p(250), chartColors: [C.risk], lineSize: 2.5, lineDataSymbol: 'circle', showValue: true, dataLabelFormatCode: '0.00', dataLabelColor: C.white, dataLabelFontSize: 8, dataLabelPosition: 't', ...axisTxt(true), valAxisHidden: true, valGridLine: { style: 'none' } as any, valAxisMinVal: 0, valAxisMaxVal: 0.8, showLegend: true, legendPos: 't', legendColor: C.muteD, legendFontFace: F, legendFontSize: 9 } as any);
  txt(s, 'ENDEUDAMIENTO 2030', 1260, 340, 540, 22, { fontSize: 8.5, color: C.muteD, charSpacing: 2.5 });
  s.addChart(pptx.ChartType.bar, [{ name: 'Ratio', labels: ['Omega', 'Delta', 'Gama', 'Alfa', 'Beta'], values: [0.35, 0.2, 0.15, 0.1, 0.08] }], { x: p(1250), y: p(370), w: p(550), h: p(240), barDir: 'bar', chartColors: [C.risk, '4A5168', '4A5168', '4A5168', '4A5168'], showValue: true, dataLabelFormatCode: '0.00', dataLabelColor: C.white, dataLabelFontSize: 8.5, ...axisTxt(true), valAxisHidden: true, valGridLine: { style: 'none' } as any, catAxisOrientation: 'maxMin', showLegend: false } as any);
  txt(s, [{ text: 'Dividendos (% del resultado anterior)\n', options: { color: C.muteD, fontSize: 8.5 } }, { text: '80 · 50 · 50 · 30 · 20\n\n', options: { color: C.white, fontSize: 12 } }, { text: 'Rentabilidad sobre patrimonio (ROE)\n', options: { color: C.muteD, fontSize: 8.5 } }, { text: '7,1% → 21,9%', options: { color: C.cyan, fontSize: 22, bold: true } }], 1260, 640, 540, 200, {});
  txt(s, 'La planilla de cash flow cierra 2030 en $417.768, pero la caja del balance es de $31,3M: el modelo descuenta la depreciación, que no es salida de dinero.', 1260, 860, 540, 110, { fontSize: 9, color: 'B9BECB' });
  notes(s, 'financiera');
}

ppInterdependencia();

// 20 Ganar vs valer — azul pleno
{
  const s = rawSlide(C.omega);
  eyebrowAt(s, 120, [{ text: 'Acto 4  ', options: { color: 'FFFFFF', bold: true } }, { text: '·  BALANCE ESTRATÉGICO', options: { color: 'DDE4FF' } }]);
  txt(s, 'Fuente: Informes 1, 2, 3, 5 §3a, §3b · Plan 5 §0', 1180, 86, 620, 30, { fontSize: 8, color: 'DDE4FF', align: 'right' });
  txt(s, [{ text: 'Ganar más no es lo mismo ', options: { color: 'FFFFFF' } }, { text: 'que valer más.', options: { color: 'AFC2FF' } }], 120, 140, 1650, 200, { fontSize: 44 });
  s.addChart(pptx.ChartType.bar, [
    { name: 'Resultado después de impuestos', labels: ['P1', 'P2', 'P3', 'P4', 'P5'], values: [38.5, 99.5, 22.1, 20.3, 44.7] },
    { name: 'Valor de la compañía', labels: ['P1', 'P2', 'P3', 'P4', 'P5'], values: [10.98, 2.19, 5.87, 1.59, 0.45] },
  ], { x: p(110), y: p(360), w: p(860), h: p(600), barDir: 'bar', chartColors: ['9DB2FF', 'FFFFFF'], showValue: true, dataLabelFormatCode: '"+"0.0#"%"', dataLabelFontSize: 8.5, dataLabelColor: 'FFFFFF', catAxisLabelColor: 'FFFFFF', valAxisLabelColor: 'DDE4FF', catAxisLabelFontFace: F, valAxisLabelFontFace: F, catAxisLineColor: 'AFC2FF', valGridLine: { color: '5577FF', size: 0.5 }, valAxisMinVal: 0, valAxisMaxVal: 110, valAxisLabelFormatCode: '0"%"', catAxisOrientation: 'maxMin', showLegend: true, legendPos: 't', legendFontFace: F, legendFontSize: 9, legendColor: 'FFFFFF', barGapWidthPct: 50 } as any);
  txt(s, 'Misma escala · objetivo del manual para el valor: 8% por período', 120, 975, 860, 24, { fontSize: 8, color: 'DDE4FF' });
  ([['01', 'Resultados Económicos (41%) es relativo.', 'En P5 el resultado creció 44,7% y el parámetro bajó 19 puntos: Beta ganó $40,5M antes de impuestos; nosotros $25,4M.'],
    ['02', 'Endeudamiento y Solvencia (10%) castigó el préstamo durante cuatro períodos.', 'Desde 2027 tuvimos el ratio más alto del sector. En 2030: 335 puntos contra 394 de Beta, la mayor diferencia.'],
    ['03', 'Innovación de Producto (13%) premia la mejora del período.', 'Sostener los niveles en P2 costó 61 puntos; subir un grado en P3 sumó 106.']] as string[][]).forEach(([n, h, b], i) => {
    const y = 380 + i * 190;
    hline(s, 1040, y, 760, 'AFC2FF', 1.5);
    txt(s, [{ text: n + '  ', options: { color: 'AFC2FF', bold: true } }, { text: h, options: { color: 'FFFFFF', bold: true } }], 1040, y + 16, 760, 70, { fontSize: 12.5 });
    txt(s, b, 1040, y + 90, 760, 90, { fontSize: 10, color: 'E6ECFF' });
  });
  notes(s, 'ganar-valer');
}

// 21 Balance
{
  const t: Theme = 'light';
  const s = base(t, { acc: 'Acto 4', rest: 'Qué aprendimos' }, 'Informes 1–5 §4–§7 · Plan 5');
  title(s, t, 'Lo que haríamos igual', 'y lo que cambiaríamos.');
  const cols: [string, string, [string, string][]][] = [
    ['Funcionó', C.omega, [['Tecnología 7 → 10', 'costo TP 124,2 → 106,6 hasta 2028'], ['Fábrica y mercado juntos', 'ocupación 96,9% el primer año'], ['Reasignar el gasto en P3', '+106 puntos de innovación sin gastar más'], ['Pagar la segunda planta con caja', 'resultado +44,7% y deuda 0,42 → 0,35']]],
    ['Nos costó', C.risk, [['Sostener la innovación en P2', '−61 puntos en el parámetro'], ['Préstamo de $20M', 'bastaban $13M a $14M; el ratio más alto del sector'], ['Precios quietos en P2 y P3', 'con la demanda sobre la capacidad (60% más en 2028): 4° en margen'], ['Producción 2030 vendida en Japón', 'logística +78,4%']]],
    ['Cambiaríamos', C.dec, [['Dimensionar la deuda', 'a la necesidad real, usando primero la caja'], ['Subir precios desde P2', 'mientras la demanda superaba la capacidad'], ['Delegación en USA desde la entrada', 'se instaló recién en P5'], ['Leer antes los parámetros', 'qué mide y cómo se calcula cada uno']]],
  ];
  cols.forEach(([h, c, it], i) => {
    const x = 120 + i * 575;
    rect(s, x, 300, 530, 5, c);
    txt(s, h, x, 318, 530, 36, { fontSize: 13, bold: true, color: C.ink });
    it.forEach(([a, b], j) => txt(s, [{ text: a + '\n', options: { bold: true, color: C.ink, fontSize: 10.5 } }, { text: b, options: { color: C.ink2, fontSize: 9 } }], x, 372 + j * 76, 530, 70, {}));
  });
  const ch: [string, string][] = [['01 · MARKETING →', 'Con la marca en 100 en Japón, más promoción no sumaba: el presupuesto pasó a innovación (P3) y a USA (P4–P5).'], ['02 · PRODUCCIÓN →', 'Las plantas llenas bajaron el costo, pero desde 2027 la demanda siempre superó la capacidad: el límite fue producir, no vender.'], ['03 · FINANZAS →', 'El préstamo de 2027 pesó en el valor hasta 2030; la segunda planta, pagada con caja, mejoró resultado y solvencia a la vez.']];
  rect(s, 120, 740, 1420, 140, C.ink); rect(s, 1540, 740, 260, 140, C.omega);
  ch.forEach(([a, b], i) => txt(s, [{ text: a + '\n', options: { color: C.cyan, fontSize: 8, charSpacing: 2 } }, { text: b, options: { color: 'D6D9E0', fontSize: 9 } }], 146 + i * 473, 758, 430, 120, {}));
  txt(s, [{ text: '= VALOR\n', options: { color: 'FFFFFF', fontSize: 8, charSpacing: 2 } }, { text: 'Cada área decide sobre las demás.', options: { color: 'FFFFFF', fontSize: 9 } }], 1566, 758, 220, 120, {});
  notes(s, 'balance');
}

// 22 Cierre — pantalla partida
{
  const s = rawSlide(C.paper);
  rect(s, 960, 0, 960, 1080, C.night);
  eyebrowAt(s, 120, [{ text: 'Cierre  ', options: { color: C.omega, bold: true } }, { text: '·  2025 → 2030', options: { color: C.mute } }]);
  txt(s, '2025 · LO QUE RECIBIMOS', 120, 170, 780, 24, { fontSize: 9, color: C.mute, charSpacing: 2.5 });
  txt(s, '2030 · LO QUE ENTREGAMOS', 1060, 170, 740, 24, { fontSize: 9, color: C.cyan, charSpacing: 2.5 });
  const rows: [string, string, string, boolean?][] = [['Valor de la compañía', '3.139', '3.847'], ['Mercados', '1', '2'], ['Fábricas', '2', '4'], ['Unidades', '294.412', '613.882'], ['Ingresos', '$48,3M', '$113,7M'], ['Resultado después de impuestos', '$3,2M', '$18,8M'], ['Valor de marca', '55', '96'], ['Innovación', '5,0', '8,0'], ['Endeudamiento', '0,22', '0,35', true]];
  rows.forEach(([k, a, b, r], i) => {
    const y = 236 + i * 64;
    txt(s, k, 120, y, 560, 40, { fontSize: 11, color: C.ink2 });
    txt(s, a, 600, y - 4, 300, 44, { fontSize: 14, color: C.mute, align: 'right' });
    hline(s, 120, y + 50, 780, C.line, 0.75);
    txt(s, b, 1060, y - 10, 740, 54, { fontSize: 22, bold: true, color: r ? C.risk : C.white });
    hline(s, 1060, y + 50, 740, '2A3248', 0.75);
  });
  txt(s, [{ text: 'Ω ', options: { color: C.omegaD } }, { text: 'Ninguna decisión es de un área sola.\n', options: { color: C.white } }, { text: 'La deuda de la expansión fue la mayor diferencia con el primer puesto.', options: { color: C.muteD, fontSize: 9 } }], 1060, 860, 740, 140, { fontSize: 18 });
  txt(s, [{ text: TEAM.join(' · ') + '\n', options: { color: C.ink2, fontSize: 10 } }, { text: 'Fuente: Diagnóstico · Informe 5 §3b, §7', options: { color: C.mute, fontSize: 8 } }], 120, 880, 780, 80, {});
  notes(s, 'cierre');
}

/* ================= ANEXO ================= */
function annex(code: string, ttl: string, src: string, note = '') {
  const t: Theme = 'light';
  const s = base(t, { acc: 'Anexo ' + code, rest: 'Respaldo técnico' }, src);
  txt(s, ttl, 120, 136, 1500, 70, { fontSize: 23, color: C.ink });
  if (note) txt(s, note, 120, 985, 1680, 50, { fontSize: 8, color: C.mute });
  return s;
}
{
  const s = annex('A1', 'Precios por producto y mercado (TP / PE / DH)', 'Diagnóstico · Planes 1–5 · Informes 1–3, 5', `Referencia Japón ${referencia.japon} · referencia USA ${referencia.usa}.`);
  tableRows(s, 'light', [['PERÍODO', 'OMEGA JAPÓN', 'DELTA JAPÓN', 'OMEGA USA', 'COMPETENCIA USA'], ...precios.map((x) => [x.p, x.jp, x.delta, x.usa, x.compUsa])], 120, 240, [240, 300, 300, 300, 540], { fontSize: 10.5, rowH: 56, left: true });
  txt(s, 'Cambios: P1 TP Japón +4,4% (228 → 238). P2 entrada a USA entre Gama y la referencia. P4 subas de 3% a 5% (TP 250, DH 705; USA 205 / 61 / 660). P5 PE Japón 74 → 72 para igualar a Delta.', 120, 660, 1600, 80, { fontSize: 10.5, color: C.ink2 });
}
{
  const s = annex('A2', 'Presupuestos de promoción, innovación, tecnología y capacitación', 'Planes 1–5 · Informes 1, 2, 3, 5 §2', 'Montos en miles de $. Promoción TP / PE / DH. Segmentos = Innovadores / Ahorradores / Conservadores. Delegación USA: solo en P5 ($294.157).');
  tableRows(s, 'light', [['PERÍODO', 'PROMO JAPÓN', 'PROMO USA', 'PROMO TOTAL', 'INNOVACIÓN', 'INNOV. TOTAL', 'NIVELES', 'TECNOLOGÍA', 'CAPACIT.', 'SEGMENTOS'], ...presupuestos.map((x, i) => [x.p, x.promoJp, x.promoUsa, n(x.promo), x.innov, n(x.innovT), nivelesInnov[i], n(x.tec), n(x.capac), x.seg])], 120, 240, [90, 220, 210, 140, 220, 140, 130, 140, 140, 150], { fontSize: 9.5, rowH: 52 });
  txt(s, 'Mínimos del manual (Plan 1): innovación TP 392.000 · PE 546.250 · DH 780.000; tecnología 525.000 (630.000 con adicional). Techo de gasto P1 $9.660.647 · P2 $10.855.502.', 120, 640, 1600, 60, { fontSize: 10, color: C.ink2 });
}
{
  const s = annex('A3', 'Producción, capacidad instalada y cobertura de la demanda', 'Planes 1–5 · Informes 1–5', 'Cobertura = ventas / demanda estimada propia. 2025: TP del Diagnóstico; PE y DH del Plan 1 (95% y 90%).');
  tableRows(s, 'light', [['PERÍODO', 'FÁB.', 'CAPACIDAD TP / PE / DH', 'CARGADO TP', 'CARGADO PE', 'CARGADO DH', 'OCUP.', 'COBERTURA', 'NOTA'], ...produccionCargada.map((x, i) => [x.p, String(serie.fabricas[i]), `${n(capacidad.TP[i])} / ${n(capacidad.PE[i])} / ${n(capacidad.DH[i])}`, x.TP, x.PE, x.DH, dec(serie.ocupacion[i], 1) + '%', (['TP', 'PE', 'DH'] as const).map((k) => capacidad.cobertura[k][i] ?? '—').join(' / '), x.nota])], 120, 240, [170, 60, 270, 170, 200, 170, 100, 150, 390], { fontSize: 9, rowH: 52 });
}
{
  const s = annex('A4', 'Unidades, ingresos y marca por mercado', 'Diagnóstico · Informes 1, 2, 3, 5 §3c', 'Marca TP / PE / DH. Participación de OMEGA en unidades de Japón: 42,9% · 44,5% · 48,9% · 46,8% · 40% · 49%.');
  const rows: string[][] = [['', ...SHORT]];
  (['TP', 'PE', 'DH'] as const).forEach((k) => rows.push(['Japón · ' + k, ...unidadesMercado.japon[k].map(n)]));
  rows.push(['Japón · total', ...unidadesMercado.japonTotal.map(n)]);
  (['TP', 'PE', 'DH'] as const).forEach((k) => rows.push(['USA · ' + k, ...unidadesMercado.usa[k].map((v) => (v ? n(v) : '—'))]));
  rows.push(['USA · total', ...unidadesMercado.usaTotal.map((v) => (v ? n(v) : '—'))]);
  rows.push(['Ingresos Japón', ...unidadesMercado.ingresosJapon.map(money)]);
  rows.push(['Ingresos USA', ...unidadesMercado.ingresosUSA.map((v) => (v ? money(v) : '—'))]);
  rows.push(['Marca Japón', ...marcaLinea.japon]);
  rows.push(['Marca USA', ...marcaLinea.usa]);
  tableRows(s, 'light', rows, 120, 230, [300, ...Array(6).fill(230)], { fontSize: 9.5, rowH: 52 });
}
{
  const s = annex('A5', 'Resultados económicos, costo unitario y margen por producto', 'Diagnóstico §4 · Informes 1–5 §3 · Plan 5 §0', 'Resultado después = antes × 0,74 en los seis años. Los informes llaman "resultado neto" al resultado antes de impuestos en las comparaciones del sector.');
  tableRows(s, 'light', [['', ...SHORT], ['Ingresos', ...serie.ingresos.map(money)], ['Resultado operativo', ...serie.resOperativo.map(money)], ['Resultado antes de impuestos', ...serie.resAntesImp.map(money)], ['Resultado después de impuestos', ...serie.resNeto.map(money)], ['Margen sobre ingresos', ...serie.margen.map((v) => v + '%')], ['ROE', ...serie.roe.map((v) => dec(v, 1) + '%')], ['Costo unitario TP / PE / DH', ...SHORT.map((_, i) => `${dec(costoUnitario.TP[i + 1], 1)} / ${dec(costoUnitario.PE[i + 1], 1)} / ${dec(costoUnitario.DH[i + 1], 1)}`)], ['Margen TP / PE / DH (%)', ...SHORT.map((_, i) => `${dec(margenProducto.TP[i], 1)} / ${dec(margenProducto.PE[i], 1)} / ${dec(margenProducto.DH[i], 1)}`)]], 120, 230, [380, ...Array(6).fill(216)], { fontSize: 9.5, rowH: 54 });
  txt(s, 'Margen por unidad 2028 (Plan 4 §1): TP ≈ $120 · PE ≈ $43 · DH ≈ $295. DomoHogar 2030: $56.053.455 (49% de los ingresos).', 120, 760, 1600, 50, { fontSize: 10, color: C.ink2 });
}
{
  const s = annex('A6', 'Cash flow (planilla de la cátedra) y caja del balance', 'CASH_FLOW_OMEGA_DESPUES_DE_DECISION_5.xlsx · hoja Cash Flow Detallado · columnas C–G', 'La planilla es un modelo contable: descuenta la depreciación dentro de fabricación y la implantación estimada ($733.125). Por eso difiere de la caja real del balance.');
  tableRows(s, 'light', [['CONCEPTO', ...cashflow.anios], ...cashflow.filas.map((f) => [f.k, ...f.v.map((v) => (v ? n(v) : '—'))]), ['Flujo del año (33)', ...cashflow.flujo.map(n)], ['Préstamo largo plazo (39)', ...cashflow.prestamo.map((v) => (v ? n(v) : '—'))], ['Saldo final planilla (40)', ...cashflow.saldoFinal.map(n)], ['Caja real del balance', ...cashflow.cajaBalance.map(n)]], 120, 220, [560, ...Array(5).fill(224)], { fontSize: 9, rowH: 46, hiRow: 15 });
}
{
  const s = annex('A7', 'Endeudamiento, inversiones, financiamiento y dividendos', 'Informes 1–5 §3f · Plan 2 §1.2, §8 · Plan 5 §1, §8', 'Préstamo y patrimonio 2029 derivados (≈): préstamo 2028 − amortización 2029 ($1.656.436, planilla F20); patrimonio 2030 / 1,233.');
  tableRows(s, 'light', [['', ...SHORT], ['Ratio de endeudamiento', ...serie.endeudamiento.map((v) => dec(v, 2))], ['Caja (balance)', ...serie.caja.map(money)], ['Préstamo largo plazo', ...serie.prestamoLP.map((v, i) => (i === 4 ? '≈' : '') + money(v))], ['Patrimonio neto', ...serie.patrimonio.map((v, i) => (v == null ? '—' : i === 4 ? '≈$69,5M' : money(v)))], ['Gastos financieros', ...serie.gastosFin.map(money)], ['Dividendos (% s/ resultado previo)', ...serie.dividendos.map((v) => v + '%')]], 120, 230, [380, ...Array(6).fill(216)], { fontSize: 10, rowH: 52, hiRow: 1 });
  txt(s, 'Inversión P2 (2027): HighTechnology USA $31.455.000 (Planta y Equipos 80.666.404 → 112.121.404). Préstamo LP $20.000.000 al 6,3% a 12 años (tope $25M). Alternativas: HT Japón $32.833.202 · Allin One México $16.537.500.\nInversión P5 (2030): segunda HT USA $31.455.000 (→ 143.576.404) con caja propia. Implantación estimada $733.125. Dividendos 30% → 20%.', 120, 640, 1680, 160, { fontSize: 10, color: C.ink2 });
}
{
  const s = annex('A8', 'Competencia y parámetros del Valor de la Compañía', 'Informes 1, 2, 3, 5 §3a, §3d · Plan 5 §0', 'Beta penalizada en 2028 (×0,95) y 2030 (×0,99). La suma simple de los parámetros no coincide exactamente con el valor informado.');
  tableRows(s, 'light', [['VALOR', ...SHORT], ...Object.entries(valorCompetencia).map(([c, v]) => [c, ...v.map(n)])], 120, 230, [150, ...Array(6).fill(110)], { fontSize: 9.5, rowH: 44, hiRow: 1 });
  tableRows(s, 'light', [['SECTOR 2030', 'INGRESOS', 'RES. ANTES IMP.', 'MARGEN', 'DEUDA'], ...competencia2030.map((c) => [c.cia, money(c.ingresos), money(c.resultado), c.margen == null ? '—' : c.margen + '%', dec(c.deuda, 2)])], 120, 540, [150, 230, 230, 110, 90], { fontSize: 9.5, rowH: 44 });
  tableRows(s, 'light', [['PARÁMETRO (PESO)', 'P1', 'P2', 'P3', 'P4', 'P5', 'BETA P5'], ...parametros.map((x) => [`${x.nombre} (${x.peso}%)`, ...x.omega.map(n), n(x.beta2030)])], 990, 230, [330, 75, 75, 75, 75, 75, 105], { fontSize: 9.5, rowH: 44 });
}

{
  const s = annex('A9', 'Cuenta de resultados reconstruida 2025–2030', 'Diagnóstico §4 (2025) · planillas D3–D5 filas 14–22 · Informes 1–5 §3b', 'Margen sobre ingresos = margen bruto ÷ ingresos. Gastos operativos incluyen $1,5M anuales no desagregados. Calidad 2026–2028 derivada (fila 20 − impuestos − amortización).');
  const f = (v: number | null) => (v == null ? '—' : n(v));
  const rows: [string, (number | null)[]][] = [['Ingresos por ventas', cuenta.ingresos], ['  Fabricación', cuenta.fabricacion], ['  Logística', cuenta.logistica], ['  Calidad y pérdidas', cuenta.calidad], ['Costo de ventas', cuenta.costoVentas], ['Margen bruto', cuenta.margenBruto], ['Gastos operativos', cuenta.gastosOp], ['Resultado operativo', cuenta.resOperativo], ['Gastos financieros', cuenta.gastosFin], ['Resultado antes de impuestos', cuenta.resAntesImp], ['Impuestos', cuenta.impuestos], ['Resultado después de impuestos', cuenta.resNeto], ['Amortización del préstamo (caja, no gasto)', cuenta.amortizacionPrestamo]];
  tableRows(s, 'light', [['CONCEPTO', ...cuenta.anios], ...rows.map(([k, v]) => [k, ...v.map(f)]), ['Margen bruto / ingresos', ...cuenta.margenBruto.map((m, i) => dec((m / cuenta.ingresos[i]) * 100, 1) + '%')]], 120, 220, [470, ...Array(6).fill(200)], { fontSize: 8.5, rowH: 50, hiRow: 14 });
}

const out = path.resolve(process.argv[2] ?? '../entregables/V3_FINAL/OMEGA_V3_FINAL.pptx');
await pptx.writeFile({ fileName: out });
const capitulos = SLIDES.map((sl, i) => (sl.curtain ? i + 1 : 0)).filter(Boolean).join(',');
execFileSync('python3', ['-I', path.resolve('scripts/add_transitions.py'), out, capitulos]);
console.log('PPTX:', out);
