import { P1 } from './preguntas_1.mjs';
import { P2 } from './preguntas_2.mjs';
import { P3 } from './preguntas_3.mjs';

export const NIVELES = [
  { n: 1, t: 'Conceptual' },
  { n: 2, t: 'Aplicación a OMEGA' },
  { n: 3, t: 'Interpretación de datos' },
  { n: 4, t: 'Pensamiento crítico' },
  { n: 5, t: 'Integradora' },
];

export const AREAS = [
  { id: 'empresa', t: 'Empresa y estrategia' },
  { id: 'periodos', t: 'Períodos y decisiones' },
  { id: 'marketing', t: 'Marketing' },
  { id: 'precios', t: 'Precios' },
  { id: 'produccion', t: 'Producción y costos' },
  { id: 'economia', t: 'Economía y cuenta de resultados' },
  { id: 'finanzas', t: 'Finanzas y cash flow' },
  { id: 'competencia', t: 'Competencia' },
  { id: 'hojas', t: 'Hojas del simulador' },
  { id: 'integradoras', t: 'Integradoras' },
];

export const PREGUNTAS = [...P1, ...P2, ...P3];

// Controles de integridad
const ids = new Set();
for (const p of PREGUNTAS) {
  for (const k of ['id', 'area', 'nivel', 'q', 'oral', 'desarrollo', 'omega', 'datos', 'repregunta', 'rr', 'errores', 'slide']) {
    if (p[k] === undefined || p[k] === '') throw new Error(`Pregunta ${p.id || '?'} sin campo ${k}`);
  }
  if (ids.has(p.id)) throw new Error('id repetido ' + p.id);
  ids.add(p.id);
  if (!AREAS.find((a) => a.id === p.area)) throw new Error('área inválida ' + p.id);
}
