// Material de estudio para el examen oral: guía de exposición, mapa temático, números clave,
// lectura de la cuenta de resultados y del cash flow, hojas del simulador y banco de preguntas.
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { SLIDES, TEMAS, slideNum } from '../src/slides/index';
import { HOJAS } from '../src/slides/annex';
import { PREGUNTAS } from '../src/preguntas';
import { TEAM } from '../src/data';

const out = path.resolve(process.argv[2] ?? '../entregables/V3_FINAL/OMEGA_Material_de_estudio_V3_FINAL.docx');
const md = out.replace(/\.docx$/, '.md');
const esc = (s: string) => s.replace(/\|/g, '\\|');
const ref = (ids: string[]) => ids.map((id) => {
  const k = slideNum(id); const s = SLIDES[k - 1];
  return s ? (s.annex ? s.name.split(' · ')[0] : `Diap. ${k}`) + ` (${s.annex ? s.name.split(' · ').slice(1).join(' · ') : s.name})` : id;
}).join(' · ');
const rango = (a: string, b: string) => `${slideNum(a)}–${slideNum(b)}`;

const L: string[] = [];
L.push('---', 'title: "OMEGA · Material de estudio para el final oral"', 'subtitle: "Simulación Empresarial · UCES"', `author: "${TEAM.join(', ')}"`, 'lang: es', 'toc-title: "Índice"', '---', '');

L.push('# Cómo usar este material', '');
L.push('La profesora pidió **explicar, no leer**: presentar la compañía, su estrategia de desarrollo, la competencia y sus movimientos, y poder responder sobre cada hoja del simulador (producción, precios, marketing, cash flow…). La nota es **individual**, así que todos tienen que poder responder sobre todas las áreas.');
L.push('');
L.push('En la versión web: **T** abre el índice por temas (para saltar durante las preguntas), **G** la grilla de diapositivas y **A** el anexo.');
L.push('');

L.push('# Guía de exposición: cuatro bloques', '');
L.push('La división propuesta (empresa · marketing y competencia · producción · economía y finanzas) es la más conveniente porque coincide con las áreas sobre las que preguntan. Como el Acto 2 es cronológico, cada integrante **narra el período que corresponde a su tema** y después **profundiza su área** en el Acto 3. El orden de la presentación no cambia.');
L.push('');
L.push('| Bloque | Tema | Diapositivas (en orden de exposición) | Duración sugerida |', '|---|---|---|---|');
L.push(`| A | La compañía, diagnóstico, estrategia y P1 | ${rango('portada', 'p1-resultado')} | 5–6 min |`);
L.push(`| B | Expansión (P2), competencia, marketing y precios | ${rango('p2-seleccion', 'p2-costo')} y luego ${rango('mercado-juega', 'comercial')} | 6–7 min |`);
L.push(`| C | Consolidación (P3), rentabilidad (P4) y producción | ${rango('p3', 'p4-resultado')} y luego ${slideNum('operativa')} | 4–5 min |`);
L.push(`| D | Decisión final (P5), economía, cash flow, finanzas y balance | ${rango('p5-decision', 'tablero')} y luego ${rango('ingresos', 'cierre')} | 7–8 min |`);
L.push('');
L.push('Recomendaciones: (1) A presenta al equipo y anuncia los cuatro bloques. (2) En cada cambio de turno, una frase puente ("esta expansión cambió la competencia en USA, que explica…"). (3) El bloque C es más corto: que esa persona tome además las preguntas de innovación, tecnología y hojas del simulador (sección «Hojas del simulador» de este documento y el Tablero de decisiones de la presentación). (4) Asignen los nombres a cada bloque según el tema que cada uno domine mejor.');
L.push('');

L.push('# Mapa temático de la presentación', '');
L.push('| Tema | Dónde está |', '|---|---|');
TEMAS.forEach((t) => L.push(`| ${t.t} | ${esc(ref(t.ids))} |`));
L.push('');

L.push('# Números que conviene recordar', '');
[
  ['Valor de la compañía', '3.139 → 3.483 → 3.560 → 3.769 (1°) → 3.829 → 3.847 (2°, +22,6%) · Beta 3.891'],
  ['Ingresos', '$48,3M → $113,7M (×2,35)'],
  ['Resultado después de impuestos', '$3,2M → $18,8M (×5,87); P2 +99,5%; P5 +44,7%'],
  ['Margen (bruto/ingresos)', '45% → 47 → 48 → 48 → 50 → 49%'],
  ['Unidades', '294.412 → 613.882; participación 13,0% → 15,8%'],
  ['Fábricas y capacidad', '2 → 4 HighTechnology; 309.000 → 630.000 u.; ocupación 97–99%'],
  ['Endeudamiento', '0,22 → 0,61 (préstamo $20M) → 0,52 → 0,42 → 0,35 · Beta 0,08'],
  ['Caja (balance)', '$2,6M → 10,1 → 12,1 → 23,7 → 39,4 → 31,3'],
  ['Dividendos', '80 → 80 → 50 → 50 → 30 → 20%'],
  ['Marca / innovación / tecnología', '55 → 96 · 5,0 → 8,0 · 7 → 10'],
  ['Precios finales', 'Japón 250 / 72 / 705 · USA 205 / 61 / 660 · Delta 258 / 73 / 720'],
  ['Producto que más deja', 'DomoHogar: ≈$295 por unidad, ≈$17,9M de margen bruto (2028)'],
  ['Cuenta 2030', '113,67 − 58,12 = 55,55 (bruto) − 28,98 = 26,57 (operativo) − 1,19 = 25,37 − 6,60 = 18,78'],
].forEach(([a, b]) => L.push(`- **${a}:** ${b}`));
L.push('');

L.push('# Cómo leer la cuenta de resultados del simulador', '');
L.push('- **Ingresos por ventas** − **Costo de ventas** (fabricación + logística + calidad y pérdidas) = **Margen bruto**. El "margen sobre ingresos" del simulador es margen bruto ÷ ingresos (verificado en los seis años).');
L.push('- **Margen bruto** − **Gastos operativos** (marketing, personal, I+D, generales y ≈$1,5M anuales no desagregados) = **Resultado operativo**. Los informes lo llaman "Resultado operativo (bruto)": si la profesora dice "resultado bruto", aclarar si se refiere al margen bruto o al resultado operativo.');
L.push('- **Resultado operativo** − **Gastos financieros** = **Resultado antes de impuestos**; − **Impuestos** (≈26% efectivo) = **Resultado después de impuestos**.');
L.push('- **Si cae el margen bruto:** revisar precio, unidades, mezcla de productos, costo unitario y logística (costos). **Si cae el resultado operativo con margen estable:** revisar gastos. **Si cae el neto con operativo estable:** intereses o impuestos.');
L.push('- **No confundir:** la fábrica es **inversión** (activo, se deprecia); la depreciación es **costo sin salida de caja**; la amortización del préstamo es **salida de caja sin ser gasto**; los dividendos no son gasto, son distribución de resultado.');
L.push('');

L.push('# Cómo leer el cash flow', '');
L.push('- La planilla de la cátedra (filas 7 a 40) arma un **cash flow presupuestado** con los datos contables de cada año: ingresos (fila 7), compra de fábrica con implantación (13), costos y gastos (14–19), otros: calidad + impuestos + amortización del préstamo (20), dividendos (21), intereses (22), préstamo (39) y saldo final (40).');
L.push('- Como la fila 14 incluye la depreciación (que no es salida de dinero), el saldo de la planilla es **menor** que la caja real del balance: 2030 cierra en $417.768 contra $31,3M de caja real.');
L.push('- **Proyectado vs. efectivo:** el Plan 5 §9 proyectó un saldo de planilla 2030 entre −$2M y +$1M y caja real ≈$28M; resultó $0,42M y $31,3M.');
L.push('- **Fuentes 2027:** ventas $77,8M + préstamo $20M. **Usos:** operación $63,3M, fábrica $32,2M, impuestos/calidad/amortización $3,5M, dividendos $2,2M, intereses $0,9M.');
L.push('- **Fuentes 2030:** ventas $113,7M. **Usos:** operación $85,4M, fábrica $32,2M, impuestos/calidad/amortización $8,6M, dividendos $2,6M, intereses $1,2M.');
L.push('');

L.push('# Hojas del simulador', '');
L.push(`Cómo funciona cada hoja del simulador. Esta explicación queda solo en este documento: en la presentación, las decisiones de cada hoja están integradas en los capítulos de cada período y resumidas en el Tablero de decisiones (diapositiva ${slideNum('tablero')}).`, '');
L.push('| Hoja | Qué se decide | Qué hizo OMEGA | A qué afecta |', '|---|---|---|---|');
HOJAS.forEach(([a, b, c, d]) => L.push(`| ${esc(a)} | ${esc(b)} | ${esc(c)} | ${esc(d)} |`));
L.push('');
L.push('Limitación: las hojas se reconstruyeron desde los planes (incluido el orden de carga) y los informes. No se contó con capturas de las pantallas ni con el manual completo.');
L.push('');

L.push(`# Banco de preguntas (${PREGUNTAS.length})`, '');
L.push('Dificultad: **Básica** (definición o dato), **Media** (explicar una decisión), **Difícil** (interpretar, relacionar áreas o defender un error). Las respuestas están pensadas para decirse en voz alta, no para memorizar.');
L.push('');
const areas = [...new Set(PREGUNTAS.map((p) => p.area))];
let k = 0;
areas.forEach((a) => {
  L.push(`## ${a}`, '');
  PREGUNTAS.filter((p) => p.area === a).forEach((p) => {
    k += 1;
    L.push(`### ${k}. ${p.q}`, '');
    L.push(`*Dificultad: ${p.dif}* · *Apoyo: ${ref(p.slides)}*`, '');
    L.push(`**Respuesta oral.** ${p.r}`, '');
    L.push(`- **Concepto:** ${p.concepto}`);
    L.push(`- **Ejemplo de OMEGA:** ${p.ejemplo}`);
    L.push(`- **Datos:** ${p.datos}`);
    L.push(`- **Repregunta posible:** ${p.repregunta}`);
    L.push(`- **Cómo responderla:** ${p.rr}`, '');
  });
});

L.push('# Temas para seguir estudiando o verificar', '');
[
  'Repasar las PPTs teóricas de la cátedra: este material no las tuvo disponibles, así que no puede asegurar que cubra todas las definiciones que la profesora espera.',
  'Confirmar en el simulador qué incluye exactamente cada línea de la cuenta de resultados y qué son los ≈$1,5M anuales de gastos operativos no desagregados.',
  'Período 4: no hay Informe 4. Los resultados 2029 salen del Plan 5 y del Informe 5; no hay datos de rentabilidad ni márgenes de la competencia de ese año.',
  'La tasa de impuestos: los documentos mencionan 10% para Japón, pero la carga efectiva en los estados de resultados es ≈26%. Saber explicar la diferencia o reconocer que no la conocemos.',
  'Por qué Alfa cayó a 2.993 puntos en 2029: no está explicado en las fuentes.',
  'El límite de fábricas del manual (el Plan 5 lo interpreta como fábricas compradas).',
  'Mecánica del Crédito Extraordinario y del techo de gasto (porcentaje de los ingresos del año anterior).',
].forEach((t) => L.push(`- ${t}`));
L.push('');

writeFileSync(md, L.join('\n'));
execFileSync('pandoc', [md, '-o', out, '--toc', '--toc-depth=2', `--reference-doc=${path.resolve('scripts/reference.docx')}`]);
console.log('ESTUDIO:', out, PREGUNTAS.length, 'preguntas');
