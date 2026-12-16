// Numeración de la presentación V3 (solo como referencia de estudio; no hay vínculos).
const T = {
  1: 'Portada', 2: 'Qué es OMEGA', 3: 'La empresa que recibimos', 4: 'Diagnóstico estratégico', 5: 'Tres niveles de estrategia',
  6: 'Cinco decisiones', 7: 'P1 · Optimizar antes de expandir', 8: 'P1 · Resultados', 9: 'P2 · Por qué USA', 10: 'P2 · La expansión',
  11: 'P2 · El costo de crecer', 12: 'P3 · Consolidar y corregir', 13: 'P4 · Rentabilidad y eficiencia', 14: 'P4 · Resultados',
  15: 'P5 · La decisión final', 16: 'P5 · Resultados', 17: 'Tablero de decisiones', 18: 'El mercado también juega', 19: 'Evolución del valor',
  20: 'Marketing: las 4P', 21: 'Precios: criterios', 22: 'Evolución comercial', 23: 'Producción y capacidad', 24: 'Ingresos y resultados',
  25: 'Cuenta de resultados', 26: 'Cash flow: fuentes y usos', 27: 'Evolución financiera', 28: 'Interdependencia entre áreas',
  29: 'Ganar más no es valer más', 30: 'Qué aprendimos', 31: 'Cierre',
  A1: 'Anexo A1 · Precios', A2: 'Anexo A2 · Presupuestos', A3: 'Anexo A3 · Producción y capacidad', A4: 'Anexo A4 · Mercados y marca',
  A5: 'Anexo A5 · Resultados y márgenes', A6: 'Anexo A6 · Cash flow', A7: 'Anexo A7 · Endeudamiento e inversiones',
  A8: 'Anexo A8 · Competencia y parámetros', A9: 'Anexo A9 · Cuenta de resultados reconstruida',
};
export const S = (...ns) => ns.map((n) => (typeof n === 'number' ? `${n} · ${T[n]}` : T[n])).join(' — ');
