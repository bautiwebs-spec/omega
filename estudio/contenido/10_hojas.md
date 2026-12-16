<!-- corto: X · Las hojas del simulador -->
# Bloque X — Todas las hojas del simulador

La profesora dijo que va a preguntar por **todas las hojas del simulador**. Este bloque describe cada pantalla de decisión y cada pantalla de resultados **tal como aparecen en nuestros planes e informes** (no tuvimos el manual completo ni capturas de pantalla: la descripción se reconstruye de los documentos, que citan reglas del manual).

Para cada hoja: **1** qué representa · **2** para qué sirve · **3** qué información muestra · **4** qué variables se modifican · **5** qué decidimos · **6** por qué · **7** qué indicadores mirar · **8** consecuencias de moverla · **9** relación con otras hojas · **10** qué podría preguntar la profesora.

## Mapa de las hojas

| Grupo | Hojas |
|---|---|
| **Decisión** | Estratégicas · Producción · Precios · Promoción · Innovación de producto · Tecnología industrial · Capacitación · Financiación · Informes del consultor |
| **Resultados** | Valor de la compañía (parámetros) · Cuenta de resultados · Balance · Indicadores clave · Resultados por producto y mercado (Excel de resultados) · Comparación con la competencia |
| **Herramienta de la cátedra** | Planilla de cash flow (Excel «Cash Flow Detallado») |

:::dato Orden de carga que usamos (Planes 2 y 5)
1. **Estratégicas** → construir fábrica → guardar (queda bloqueada).
2. **Producción** → verificar que aparezcan las filas de la planta nueva y cargar unidades (si quedan vacías, la planta produce cero).
3. **Estratégicas** → introducir mercado nuevo (si aplica) → **Precios** del mercado nuevo en el mismo período.
4. **Promoción** (presupuestos, segmentos, delegación) → **Innovación** → **Tecnología** → **Capacitación**.
5. **Financiación** (préstamos, dividendos).
6. Verificar en **Estratégicas** que el total de promoción + innovación + tecnología no supere el **techo**. Guardar en cada pestaña.
:::

## Estratégicas

1. **Representa** las decisiones de largo plazo: estructura productiva y mercados.
2. **Sirve** para construir fábricas, entrar a mercados nuevos y controlar el **techo de gasto**.
3. **Muestra** tipos de fábrica y su inversión por ubicación, mercados disponibles y el recuadro con el total de promoción + innovación + tecnología frente al techo.
4. **Variables**: construcción de nuevas fábricas (tipo y país), introducción de nuevos mercados. Reglas citadas del manual: **hasta una fábrica y dos mercados nuevos por período**; límite de fábricas compradas en la simulación; descuento de hasta **50% del coste de implantación** si ya hay una fábrica similar en el país.
5. **Decidimos**: P2 HighTechnology USA ($31.455.000) + entrada a USA y Canadá; P5 segunda HighTechnology USA. P1, P3 y P4 sin expansión.
6. **Por qué**: ver Bloque II (capacidad al límite, demanda sin atender, producir en destino).
7. **Indicadores**: cobertura de demanda, ocupación, caja disponible, endeudamiento.
8. **Consecuencias**: una fábrica suma capacidad **el mismo período** si se le carga producción, sube el activo y la depreciación, y exige financiamiento; un mercado nuevo arranca con **marca cero** y obliga a cargar precios ese período.
9. **Relación**: condiciona Producción (filas nuevas), Precios (mercado nuevo), Financiación (cómo se paga), Tecnología (la planta hereda el nivel de su tipo) y Capacitación (logística).
10. **Preguntas**: ¿Por qué HighTechnology y no Allin One? ¿Por qué fábrica y mercado en el mismo período? ¿Qué es el techo y cómo lo usaron?

:::dato El techo de gasto
Promoción + innovación + tecnología no pueden superar un porcentaje (8% a 20%) de los **ingresos del año anterior**. En nuestros planes el techo fue exactamente el 20%: P1 $9.660.647 (20% de $48.303.235) y P2 $10.855.502 (20% de $54.277.510). OMEGA usó el 75% (P1), 88% (P2), 9,6M en P3, 9,25M en P4 y 10,65M en P5 (61% del techo estimado de $17,44M). Capacitación, informes, delegación y fábricas quedan **fuera** del techo.
:::

## Producción

1. **Representa** el plan de fabricación de cada planta.
2. **Sirve** para decidir cuántas unidades de cada producto fabrica cada fábrica.
3. **Muestra** filas por **fábrica × producto** con capacidad y lo cargado antes.
4. **Variables**: unidades a producir por fila; casilla «Cesar producción». La **flexibilidad** de las HighTechnology permite producir hasta **16%** más si la demanda responde. Plantas del mismo tipo en el mismo país se cargan en las **mismas filas** (P5: las filas de USA duplicaron su capacidad).
5. **Decidimos**: TP y PE siempre a capacidad; DH ajustado a la demanda (25.000 → 32.000 → 51.000 → 59.000 → 63.000 → 84.000).
6. **Por qué**: TP y PE con demanda muy superior; DH con capacidad ociosa al principio y planta de USA a media carga en 2027 para no generar capacidad ociosa.
7. **Indicadores**: ocupación, inventario sobre ventas, unidades perdidas, costo unitario por planta, cobertura de demanda.
8. **Consecuencias**: producir de más → inventario; de menos → capacidad ociosa y costo unitario más alto (DH USA $431 en 2027).
9. **Relación**: con Estratégicas (capacidad), Promoción y Precios (demanda), Tecnología (costo y algo de capacidad), Cuenta de resultados (costo de ventas).
10. **Preguntas**: ¿Por qué no bajaron PE para producir más DH? (la capacidad es por línea). ¿Qué pasa al 100%? ¿Qué es la flexibilidad?

## Precios

1. **Representa** el precio de venta de cada producto en cada mercado.
2. **Sirve** para fijar ingresos por unidad y posición frente a la referencia y los rivales.
3. **Muestra** precio actual, **precio de referencia** del mercado y (en los informes) precios de los competidores.
4. **Variables**: un precio por producto y mercado. Regla clave: **el precio de un mercado nuevo se carga en el período de entrada**; si no, el simulador no deja agregarlo después.
5. **Decidimos**: ver la historia completa en el Bloque V.
6. **Por qué**: demanda frente a capacidad, competencia, posicionamiento.
7. **Indicadores**: unidades vendidas, cobertura, margen por producto, participación frente al rival.
8. **Consecuencias**: subir con demanda sobrante sube el margen sin perder unidades; subir sin demanda deja stock; quedar arriba del rival en una línea sensible pierde ventas (PE 2029).
9. **Relación**: con Producción (capacidad), Promoción (marca que sostiene el precio), Innovación (valor percibido), Cuenta de resultados.
10. **Preguntas**: ¿Cómo aplican la diferenciación en los precios? ¿Por qué Japón y USA tienen precios distintos? ¿Por qué bajaron PE?

## Promoción

1. **Representa** la inversión comercial.
2. **Sirve** para construir marca y demanda.
3. **Muestra** presupuesto por producto y mercado, prioridad de segmentos y opción de delegación comercial.
4. **Variables**: (a) presupuesto por producto y mercado; (b) **priorización de segmentos** Innovadores / Ahorradores / Conservadores (**suma 21**); (c) **delegación comercial** (1,5% de los ingresos del mercado, mínimo $200.000).
5. **Decidimos**: $3,7M → $4,6M → $6,9M → $6,4M → $6,3M → $7,0M; prioridad 7/6/8; delegación USA solo en P5 ($294.157).
6. **Por qué**: fortalecer la marca donde estaba más baja (P1), lanzar USA (P2), mover presupuesto desde la marca saturada (P3–P4), apoyar la producción nueva en USA (P5).
7. **Indicadores**: valor de marca por línea y mercado, unidades, participación, gasto de marketing / ingresos (8,9% en 2027).
8. **Consecuencias**: más promoción sube marca y demanda; si no hay capacidad, solo sube el gasto; con marca saturada el retorno es casi nulo.
9. **Relación**: con Producción (¿hay producto para la demanda que genero?), Precios (la marca sostiene el precio), Valor (parámetro de marca con tope) y Cuenta de resultados (gasto de marketing).
10. **Preguntas**: ¿Por qué no el mismo presupuesto en todos los mercados? ¿Qué pasa si sube la promoción sin capacidad? ¿Por qué 7/6/8?

## Innovación de producto

1. **Representa** la inversión en mejorar los productos.
2. **Sirve** para subir el **nivel de innovación** de cada línea.
3. **Muestra** nivel actual por producto, referencia de cada mercado y presupuesto.
4. **Variables**: presupuesto por línea. Reglas citadas: hay un **mínimo** para subir de grado (más un adicional recomendado, 15–20%); el gasto es **acumulativo**; cada grado más alto exige más; si el nivel ya existe en el mercado, alcanzarlo cuesta un poco menos; con menor **capacidad organizacional de Innovación** el gasto rinde menos; más innovación **encarece los componentes hasta 28%**.
5. **Decidimos**: 1,16M → 1,85M → 1,85M → 2,2M → 2,55M → 3,15M; niveles 7/4/4 → 8/8/8.
6. **Por qué**: P1 corregir líneas debajo del mínimo; P2 sostener (error); P3–P5 subir un grado por período porque el parámetro premia la mejora.
7. **Indicadores**: nivel por línea vs. referencia, parámetro Innovación de Producto, costo unitario (componentes).
8. **Consecuencias**: sube valor percibido y el parámetro (si mejora); sube el costo de componentes.
9. **Relación**: con Precios (justifica precio), Promoción (segmentos Innovadores), Producción (costo unitario y rendimiento de la planta: HT rinde 100% con innovación 8–10), Capacitación (capacidad de Innovación), Valor (13%).
10. **Preguntas**: ¿Por qué cayó 61 puntos el parámetro en 2027 si el nivel no bajó? ¿Por qué no subieron TP a 8 en P1?

{{chart:paramInnov}}

## Tecnología industrial

1. **Representa** la inversión en procesos productivos por **tipo de fábrica**.
2. **Sirve** para subir el nivel tecnológico de las plantas.
3. **Muestra** nivel de tecnología por tipo de fábrica y presupuesto.
4. **Variables**: presupuesto por tipo de fábrica (HighTechnology hasta **10**; Allin One hasta **8**). Mínimos citados: 525.000 (630.000 con adicional) para HT en P1.
5. **Decidimos**: 250k → 750k → 850k → 1.000k (nivel 10) → 400k → 500k (mantenimiento).
6. **Por qué**: bajar el costo unitario (7 → 8 ahorró ≈ $1,6M contra +$500.000); al llegar al máximo, el retorno marginal es casi nulo → mantenimiento.
7. **Indicadores**: nivel, costo unitario, fiabilidad, capacidad, parámetro Tecnología Industrial.
8. **Consecuencias**: baja el costo y suma algo de capacidad (≈ 1% por año); en el máximo, seguir invirtiendo no suma.
9. **Relación**: con Producción y Cuenta de resultados (costo de ventas), con Estratégicas (la planta nueva hereda el nivel del tipo), con Capacitación (capacidad de Tecnología Industrial).
10. **Preguntas**: ¿Por qué bajaron la tecnología en P4? ¿Por qué el parámetro de Tecnología quedó último en 2026 si OMEGA tenía el nivel más alto?

## Capacitación

1. **Representa** la formación del personal.
2. **Sirve** para subir las **capacidades de organización**, que hacen que el gasto en cada área rinda más.
3. **Muestra** nivel de capacidad por área y prioridades.
4. **Variables**: presupuesto total y **prioridad de siete áreas (suma 21)**: Sistemas de Dirección, Marketing-Comercialización, Innovación de Producto, Tecnología Industrial, Logística Internacional, Compras-Aprovisionamiento y Gestión del Talento. Un área con prioridad 2 tiende a **caer**.
5. **Decidimos**: $580k → $700k → $900k (P2 a P5).

| Período | Prioridades (en orden de la lista) | Lógica |
|---|---|---|
| P1 | 2 / 4 / 5 / 3 / 2 / 3 / 2 | Recuperar Innovación (6,5) y Marketing (7,7) |
| P2 | 3 / 3 / 3 / 3 / 4 / 2 / 3 | Logística primero (planta y mercado nuevos); Compras en 2 |
| P3 | 3 / 4 / 3 / 2 / 4 / 3 / 2 | Finanzas, logística y comercial (pedido de la profesora) |
| P4 | 3 / 4 / 4 / 2 / 3 / 3 / 2 | Compras (eficiencia), Marketing (USA), Innovación (grado) |
| P5 | 3 / 4 / 3 / 2 / 4 / 3 / 2 | Logística (cuarta planta), Marketing e Innovación |

6. **Por qué**: priorizar lo que más se iba a usar cada período.
7. **Indicadores**: capacidades de organización (7,1 → 7,5 → 8,4 → 8,1 → 8,1 → 7,7) y nivel de cada área.
8. **Consecuencias**: las áreas en 2 caen (2026: Dirección 7,3 → 5,6, Logística 6,5 → 5,0, Talento 6,6 → 5,0).
9. **Relación**: con todas las hojas: es el «rendimiento» de los demás presupuestos.
10. **Preguntas**: ¿Por qué bajaron las capacidades al final? (cuatro plantas con el mismo presupuesto de $900.000: punto a revisar).

## Financiación

1. **Representa** las decisiones de estructura de capital.
2. **Sirve** para conseguir fondos y decidir el reparto de resultados.
3. **Muestra** préstamos vigentes, opciones de préstamo y porcentaje de dividendos.
4. **Variables**: préstamo de **corto plazo**, préstamo de **largo plazo** (en P2: 6,3%, 12 años, tope $25M), **% de dividendos** sobre el resultado del año anterior. Si la caja queda negativa, el simulador otorga **Crédito Extraordinario**, la deuda más cara. **No hay opción de cancelar anticipadamente** el préstamo (Plan 4).
5. **Decidimos**: un único préstamo LP de $20M (P2); dividendos 80% → 50% → 50% → 30% → 20%.
6. **Por qué**: la fábrica de 2027 no se podía pagar con caja; retener utilidades para bajar el endeudamiento y pagar la segunda planta.
7. **Indicadores**: caja, endeudamiento, gastos financieros, ROE, parámetro Endeudamiento y Solvencia.
8. **Consecuencias**: préstamo → más caja y más pasivo e intereses; dividendos altos → menos caja y menos patrimonio.
9. **Relación**: con Estratégicas (inversiones), con el cash flow y el balance, con el valor (10%).
10. **Preguntas**: ¿Por qué $20M? ¿Por qué no cancelaron la deuda con la caja? ¿Por qué bajaron los dividendos?

## Informes del consultor

1. **Representa** la compra de información.
2. **Sirve** para decidir con datos propios. **Llegan el período siguiente** a la compra.
3. **Muestra** catálogo de informes y costo.
4. **Variables**: informes de **mercado** ($20.000 cada uno: Japón y Corea, USA y Canadá, UE Occidental…) e **internos** ($10.000: Análisis Demanda Estimada vs Ventas, Inversión en Promoción, Comparativa de Resultados entre compañías).
5. **Decidimos**: P1 $70.000 (USA, UE, Japón, demanda); P2 $60.000 (USA, Japón, demanda, promoción); P3 $40.000 (USA, demanda, comparativa); P4 $50.000 (Japón, USA, demanda); P5 ninguno.
6. **Por qué**: la profesora pidió **anticiparse a los informes**; en P5 no servían (llegarían después del final).
7. **Indicadores**: cobertura de demanda (el informe interno más útil), precios y unidades de rivales.
8. **Consecuencias**: gasto chico (va a marketing) que mejora mucho las decisiones.
9. **Relación**: con Estratégicas (elegir mercado), Producción (cargar según demanda), Precios (espacio para subir).
10. **Preguntas**: ¿Qué informes compraron para decidir USA? ¿Por qué no compraron en P5?

## Valor de la compañía (pantalla de resultados)

| Parámetro | Peso | Qué parece medir (según nuestros resultados) |
|---|---|---|
| Resultados Económicos | 41% | Resultado **relativo al sector** (2030: resultado +44,7%, parámetro −19) |
| Participación de Mercado | 13% | Participación en el sector |
| Valor de Marca | 13% | Marca, **con tope** (2026: cuatro empatadas en 637 con marcas distintas) |
| Innovación de Producto | 13% | **Mejora del período** (2027 sostener: −61; 2028 subir un grado: +106) |
| Endeudamiento y Solvencia | 10% | Ratio de endeudamiento relativo (OMEGA el peor desde 2027) |
| Tecnología Industrial | 10% | Mejora o esfuerzo relativo (2026: Beta con nivel 2 tuvo el mejor puntaje) |

Otras reglas observadas: **penalización por no tomar todas las decisiones** (Beta 0,95 en 2028 y 0,99 en 2030); el manual sugiere **+8% de valor por período**; la suma simple de parámetros no coincide con el valor.

:::razonar Lo que la profesora puede querer que entiendas
El valor **no es el resultado**: mide seis cosas y casi todas **contra el resto del sector**. Por eso OMEGA pudo ganar 44,7% más y crecer 0,45% en valor; y por eso Beta, con niveles de tecnología muy bajos, sumaba más puntos al mejorarlos.
:::

## Cuenta de resultados, balance e indicadores

- **Cuenta de resultados**: ingresos; costes de fabricación, logística y calidad y pérdidas (costo de ventas); margen bruto; gastos de marketing, personal, I+D y generales; resultado operativo; gastos financieros; resultado antes y después de impuestos. Detalle en el Bloque VII.
- **Balance**: caja, cuentas por cobrar, inventarios, planta y equipos (y depreciación acumulada), préstamos, proveedores, capital y reservas. Detalle en el Bloque VIII.
- **Indicadores clave** (tabla de los informes): unidades, participación en unidades e ingresos, ingresos, margen sobre ingresos, **resultado operativo (bruto)**, resultado después de impuestos, ratio de endeudamiento, número y ocupación de fábricas, inventario sobre ventas, valor de marca, innovación, tecnología, capacidades de organización y rentabilidad sobre patrimonio.
- **Resultados por producto y mercado** (Excel de resultados): unidades y marca por línea y mercado, costo unitario por planta, margen medio por producto, análisis de demanda estimada vs. ventas.
- **Comparación con la competencia**: ingresos, «resultado neto» (antes de impuestos), margen, endeudamiento, unidades, marca, innovación, tecnología, precios.

## Planilla de cash flow de la cátedra

Herramienta externa al simulador para **presupuestar y verificar la caja**. Se completa con egresos en positivo; la fila 13 lleva inversión + implantación; la fila 20 agrupa calidad, impuestos y amortización del préstamo. Su saldo difiere de la caja del balance porque trata la depreciación (dentro de fabricación) como pago. Detalle fila por fila en el Bloque VIII.

## Cómo se conectan todas las hojas

{{mapa:hojas}}
