// Mapas de causa y consecuencia. Cada rama es una cadena: un paso lleva al siguiente.
export const MAPAS = {
  diferenciacion: {
    decision: 'Estrategia de diferenciación',
    ramas: [
      { area: 'Segmentación', pasos: ['Prioridad 7 / 6 / 8', 'Más peso a Innovadores y Conservadores', 'Clientes menos sensibles al precio'] },
      { area: 'Producto', pasos: ['Innovación igual o arriba de la referencia', '7/4/4 → 8/8/8', 'Más valor percibido'] },
      { area: 'Marca', pasos: ['Promoción sostenida', 'Marca 55 → 96', 'Preferencia frente al rival'] },
      { area: 'Precio', pasos: ['Valor percibido alto', 'Precio cerca de la referencia sin perder ventas', 'Margen 45% → 49%'] },
      { area: 'Mercado', pasos: ['Buscar quien valore la marca', 'USA: 55% Innov. + Conserv.', 'Desarrollo de mercado'] },
    ],
    omega: 'la demanda superó a la capacidad casi todos los años: la diferenciación funcionó comercialmente, y el límite fue producir.',
    riesgos: ['El precio relativo se aleja del rival en un segmento sensible (PE en Japón 2029: −15%).', 'Los rivales alcanzan la marca o la innovación (2030: Beta y Gama con marca 96).', 'No se cobra la diferenciación con precio cuando sobra demanda (P2–P3).'],
  },
  resultadoBruto: {
    decision: 'Baja el «resultado bruto»',
    ramas: [
      { area: '1 · Aclarar', pasos: ['¿Margen bruto (ingresos − costo de ventas)?', '¿O resultado operativo, que el simulador llama «(bruto)»?'] },
      { area: 'Si es margen bruto: ingresos', pasos: ['¿Bajó el precio?', '¿Bajaron las unidades? (capacidad, demanda, rival)', '¿Cambió la mezcla? (menos DH)'] },
      { area: 'Si es margen bruto: costos', pasos: ['¿Subió el costo unitario? (innovación, escala, depreciación)', '¿Subió la logística? (envíos entre mercados)', '¿Subieron calidad y pérdidas?'] },
      { area: 'Si es resultado operativo', pasos: ['Todo lo anterior', '+ gastos: marketing, personal, I+D, generales', 'Mirar gastos ÷ ingresos'] },
    ],
    omega: '2030: margen bruto 50% → 49% por **costos** (depreciación de la planta nueva y logística +78,4%), pero +$12M en pesos por volumen. Los gastos no tocan el margen bruto.',
    riesgos: ['Confundir monto con porcentaje: el margen puede bajar en % y subir en pesos.', 'Atribuir a «gastos» una baja del margen bruto.'],
  },
  hojas: {
    decision: 'Las hojas no se deciden por separado',
    ramas: [
      { area: 'Estratégicas', pasos: ['Fábrica nueva', 'Producción: filas nuevas', 'Financiación: cómo se paga', 'Tecnología: hereda nivel'] },
      { area: 'Promoción', pasos: ['Marca', 'Demanda', '¿Hay capacidad en Producción?', 'Ventas o demanda insatisfecha'] },
      { area: 'Precios', pasos: ['Ingreso por unidad', 'Demanda frente al rival', 'Margen en la cuenta de resultados'] },
      { area: 'Innovación', pasos: ['Valor percibido', 'Permite precio', 'Sube costo de componentes'] },
      { area: 'Capacitación', pasos: ['Capacidades de organización', 'Rinde más el gasto de cada hoja'] },
      { area: 'Informes', pasos: ['Información', 'Mejores decisiones el período siguiente'] },
    ],
    omega: 'la regla de oro de OMEGA fue **decidir capacidad, mercado, precio y promoción juntos** (P2) y mover presupuesto entre hojas según retorno (P3).',
    riesgos: ['Subir promoción sin capacidad.', 'Entrar a un mercado sin cargar precios.', 'Construir sin cargar producción (la planta produce cero).'],
  },
  promocion: {
    decision: 'Aumentar la promoción',
    ramas: [
      { area: 'Marketing', pasos: ['Sube la marca', 'Sube la demanda'] },
      { area: 'Producción', pasos: ['¿Hay capacidad libre?', 'Sí: se produce y vende más', 'No: demanda insatisfecha'] },
      { area: 'Resultados', pasos: ['Sube el gasto de marketing', 'Baja el resultado operativo', 'Si se vende más: sube el margen bruto en pesos'] },
      { area: 'Caja', pasos: ['Salida de dinero ese año', 'Entrada si hay ventas extra'] },
      { area: 'Valor', pasos: ['Parámetro Marca (13%, con tope)', 'Participación (si se vende más)', 'Resultados (si el margen extra supera el gasto)'] },
    ],
    omega: 'P1: +$885.000 en PE y DH → marca +24/+26 y DH +28,1% (tenía capacidad); TP con planta al 99% no vendió más. P3–P4: Japón con marca en 100 → se recortó sin perder marca.',
    riesgos: ['Marca saturada (Japón en 100).', 'Sin capacidad para vender la demanda nueva.', 'Precio relativo peor que el rival (P5: USA con marca 87 y DH −38,6%).'],
  },
  precio: {
    decision: 'Aumentar precios',
    ramas: [
      { area: 'Margen', pasos: ['Sube el margen por unidad (más que el precio en %)', 'Sube el margen bruto %'] },
      { area: 'Demanda', pasos: ['¿La demanda supera a la capacidad?', 'Sí: las unidades no caen', 'No: caen según la elasticidad'] },
      { area: 'Posicionamiento', pasos: ['Coherente con marca alta', 'Arriesgado si supera la referencia sin respaldo'] },
      { area: 'Competencia', pasos: ['El rival puede quedar más barato', 'Puede ganar los Ahorradores'] },
      { area: 'Rentabilidad y valor', pasos: ['Resultados (41%) sube si el margen extra > unidades perdidas', 'Participación (13%) baja si caen las unidades'] },
    ],
    omega: 'P4: +3–5% con demanda 60% mayor → margen 48% → 50%, resultado +20,3%. Pero PE en Japón quedó a 74 contra 72 de Delta → −15% en esa línea.',
    riesgos: ['Capacidad igual a la demanda (P5: subir dejaba stock).', 'Línea sensible al precio (PE, Ahorradores).', 'Mercado con rivales al mismo precio y marca nueva.'],
  },
  fabrica: {
    decision: 'Construir una fábrica',
    ramas: [
      { area: 'Producción', pasos: ['+ capacidad (HT: 30.000 / 100.000 / 20.000)', 'Produce el mismo período si se carga', 'Si no se llena: costo unitario alto'] },
      { area: 'Balance', pasos: ['+ activo fijo ($31,5M)', 'Con préstamo: + pasivo', 'Con caja: − caja'] },
      { area: 'Resultados', pasos: ['+ depreciación (≈ $2,1M/año, en el costo de fabricación)', '+ generales e implantación', '+ intereses si hay préstamo', '+ margen por las unidades extra'] },
      { area: 'Finanzas', pasos: ['Endeudamiento ↑ (préstamo) o = (caja)', 'Liquidez ↓', 'Riesgo ↑ con deuda'] },
      { area: 'Valor', pasos: ['Resultados y Participación ↑ si se vende', 'Endeudamiento ↓ si se financia con deuda'] },
    ],
    omega: '2027: con préstamo → resultado +99,5% pero endeudamiento 0,22 → 0,61 (−30 en el parámetro). 2030: con caja → resultado +44,7% y endeudamiento 0,42 → 0,35.',
    riesgos: ['Construir antes de tener mercado («ir partido a partido»).', 'Pedir más deuda de la necesaria.', 'Que la producción se venda donde el flete es caro (2030).'],
  },
  dividendos: {
    decision: 'Reducir los dividendos',
    ramas: [
      { area: 'Caja', pasos: ['Menos salida de dinero', 'Más caja disponible'] },
      { area: 'Patrimonio', pasos: ['Más reservas (utilidades retenidas)', 'Patrimonio ↑'] },
      { area: 'Endeudamiento', pasos: ['Pasivo ÷ patrimonio ↓', 'Parámetro Endeudamiento ↑'] },
      { area: 'Crecimiento', pasos: ['Autofinanciamiento', 'Inversiones sin deuda nueva'] },
    ],
    omega: '80% → 50% → 50% → 30% → 20%. Retener permitió pagar la segunda planta con caja y bajar el ratio de 0,61 a 0,35.',
    riesgos: ['Accionistas que esperan retorno.', 'Caja ociosa si no hay en qué invertirla (2029: $39,4M).'],
  },
  innovacion: {
    decision: 'Aumentar la innovación',
    ramas: [
      { area: 'Posicionamiento', pasos: ['Producto superior a la referencia', 'Atrae Innovadores'] },
      { area: 'Demanda', pasos: ['Más valor percibido', 'Más demanda o más precio posible'] },
      { area: 'Costos', pasos: ['Componentes hasta +28%', 'Costo unitario ↑'] },
      { area: 'Resultados', pasos: ['Gasto de I+D ↑ (resultado operativo ↓)', 'Margen ↑ si se cobra en precio'] },
      { area: 'Valor', pasos: ['Parámetro Innovación (13%)', 'Premia la mejora del período'] },
    ],
    omega: 'P2 sostener 7/5/5 → parámetro −61. P3 subir PE y DH a 6 → +106 con el mismo gasto total. P5 8/8/8 → primera del sector.',
    riesgos: ['Presupuesto debajo del mínimo: no sube el grado (2025).', 'Línea sin capacidad para vender más (TP en P1).', 'Rivales que ya empatan: el parámetro sube poco (2030: +4).'],
  },
};
