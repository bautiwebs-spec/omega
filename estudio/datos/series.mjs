// Series para gráficos. Todas las cifras salen de las fuentes originales
// (Diagnóstico, Planes 1–5, Informes 1, 2, 3 y 5, planillas de cash flow D3–D5).
// [D] = derivado por cálculo propio.

export const ANIOS = ['2025', 'P1·26', 'P2·27', 'P3·28', 'P4·29', 'P5·30'];

export const valor = {
  Omega: [3139, 3483, 3560, 3769, 3829, 3847],
  Beta: [3139, 3513, 3767, 3732, 3834, 3891],
  Delta: [3139, 3393, 3336, 3560, 3698, 3606],
  Gama: [3139, 3207, 3203, 3442, 3476, 3359],
  Alfa: [3139, 3454, 3444, 3654, 2993, 3055],
};

export const ingresos = [48.30, 54.28, 77.79, 83.94, 87.20, 113.67];
export const resNeto = [3.20, 4.43, 8.83, 10.79, 12.98, 18.78];
export const resOperativo = [4.59, 6.24, 12.81, 15.99, 18.83, 26.57];
export const margen = [45, 47, 48, 48, 50, 49];
export const endeudamiento = [0.22, 0.22, 0.61, 0.52, 0.42, 0.35];
export const caja = [2.57, 10.12, 12.06, 23.69, 39.42, 31.29];
export const prestamo = [4.22, 4.00, 23.76, 21.58, 19.92, 18.16];
export const planillaSaldo = [2.57, 5.72, 1.41, 7.10, 16.69, 0.42];
export const unidadesJapon = [294412, 302896, 364432, 349145, 317269, 446785];
export const unidadesUSA = [0, 0, 85769, 116775, 150431, 167097];
export const capacidad = [309000, 312000, 472500, 472500, 472500, 630000];
export const costoTP = [124.2, 116.4, 111.6, 106.6, 105.9, 107.4];
export const costoPE = [30.3, 28.8, 27.6, 26.9, 27.2, 27.6];
export const costoDH = [426.4, 405.1, 390.5, 379.2, 383.3, 389.6];
export const precioTP = { Omega: [228, 238, 238, 238, 250, 250], Delta: [224, 242, 250, 250, 250, 258], Referencia: [260, 260, 260, 260, 260, 260] };
export const precioPE = { Omega: [74, 74, 74, 74, 74, 72], Delta: [68, 70, 72, 72, 72, 73], Referencia: [70, 70, 70, 70, 70, 70] };
export const marcaJP = { TP: [64, 89, 100, 100, 99, 100], PE: [52, 76, 87, 100, 100, 100], DH: [55, 81, 95, 100, 100, 100] };
export const marcaUSA = [null, null, 26, 41, 60, 84];
export const innov = [5.0, 5.7, 5.7, 6.3, 7.0, 8.0];
export const paramInnov = [null, 559, 498, 604, 617, 621];
export const paramEndeud = [null, 342, 312, 314, 323, 335];
export const paramResult = [null, 1248, 1347, 1441, 1455, 1436];

// Comparación sectorial 2030 (Informe 5 §3d). Resultado = antes de impuestos.
export const sector2030 = [
  { cia: 'Beta', ing: 120.02, rai: 40.50, margen: 58, deuda: 0.08, unid: 1506560 },
  { cia: 'Omega', ing: 113.67, rai: 25.37, margen: 49, deuda: 0.35, unid: 613882 },
  { cia: 'Delta', ing: 105.37, rai: 25.18, margen: 58, deuda: 0.20, unid: 697198 },
  { cia: 'Alfa', ing: 97.28, rai: 23.41, margen: 50, deuda: 0.10, unid: 686466 },
  { cia: 'Gama', ing: 53.53, rai: 4.14, margen: null, deuda: 0.15, unid: null },
];

// Cascada de la cuenta de resultados 2030 ($M) — reconstrucción (ver Bloque VII).
export const cascada2030 = [
  ['Ingresos', 113.67, 'tot'], ['Costo de ventas', -58.12], ['Margen bruto', 55.55, 'tot'],
  ['Gastos operativos', -28.98], ['Resultado operativo', 26.57, 'tot'], ['Gastos financieros', -1.19],
  ['Res. antes de imp.', 25.37, 'tot'], ['Impuestos', -6.60], ['Res. después de imp.', 18.78, 'tot'],
];
