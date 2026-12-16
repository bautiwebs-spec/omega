<!-- corto: VIII · Finanzas y cash flow -->
# Bloque VIII — Finanzas y cash flow

El objetivo: **poder abrir cualquiera de nuestras tres planillas de cash flow y explicar qué pasó con el dinero de OMEGA**. Y distinguir sin dudar ganancia de caja, costo de gasto, gasto de inversión y liquidez de solvencia.

## Qué es el cash flow y para qué sirve

:::teoria Cash flow (flujo de fondos)
Registro de **entradas y salidas de dinero** en un período. No mide si la empresa gana o pierde (eso es la cuenta de resultados), sino si **tiene plata** para pagar. Sirve para:
- saber si se puede afrontar una inversión;
- anticipar faltantes de caja (y no caer en deuda cara de emergencia);
- decidir cuánto financiamiento pedir y cuántos dividendos pagar.

**Flujo presupuestado**: el que se proyecta antes de decidir. **Flujo real**: el que efectivamente ocurre.

Clasificación usual:
- **Operativo**: cobros a clientes − pagos de la operación (proveedores, sueldos, gastos, impuestos).
- **De inversión**: compra (o venta) de activos fijos: fábricas.
- **De financiamiento**: préstamos recibidos, devolución de deuda, intereses (según el criterio) y dividendos.
:::

## Las tres planillas de la cátedra, fila por fila

Los tres archivos (`CASH_FLOW_OMEGA_DESPUES_DE_DECISION_3/4/5.xlsx`) tienen una única hoja, **«Cash Flow Detallado»**, con columnas 2026 a 2030. Cada archivo agrega un año: **D3** llega a 2028, **D4** a 2029 y **D5** a 2030. Los años ya cargados no cambian entre versiones.

| Fila | Concepto | 2026 | 2027 | 2028 | 2029 | 2030 |
|---|---|---|---|---|---|---|
| 7 | Ingresos por ventas realizadas | 54.277.510 | 77.792.570 | 83.944.565 | 87.202.235 | 113.665.720 |
| 13 | Pago compra nueva fábrica | — | 32.188.125 | — | — | 32.188.125 |
| 14 | Gastos de fabricación | 27.597.497 | 38.961.213 | 41.397.497 | 42.250.876 | 55.720.300 |
| 15 | Logística | 712.954 | 1.287.485 | 1.674.093 | 1.216.968 | 2.171.586 |
| 16 | Marketing | 4.670.000 | 6.900.000 | 6.475.000 | 6.350.000 | 7.294.157 |
| 17 | Personal | 4.307.060 | 4.615.272 | 4.726.730 | 4.861.532 | 4.980.378 |
| 18 | I+D | 2.600.000 | 2.700.000 | 3.200.000 | 2.950.000 | 3.650.000 |
| 19 | Generales | 6.442.201 | 8.873.249 | 8.815.565 | 9.076.179 | 11.559.820 |
| 20 | Otros gastos (calidad + impuestos + amortización del préstamo) | 1.979.184 | 3.498.157 | 6.126.878 | 6.380.201 | 8.584.687 |
| 21 | Dividendos | 2.559.213 | 2.214.523 | 4.416.949 | 3.236.348 | 2.595.175 |
| 22 | Gastos financieros | 256.840 | 867.421 | 1.416.798 | 1.297.040 | 1.190.189 |
| 24 | **Total egresos** | 51.124.949 | 102.105.445 | 78.249.510 | 77.619.144 | 129.934.417 |
| 33 | **Flujo del año** (la planilla dice «del Mes») | 3.152.561 | −24.312.875 | 5.695.055 | 9.583.091 | −16.268.697 |
| 39 | Préstamo largo plazo | — | 20.000.000 | — | — | — |
| 29 | Saldo inicial | 2.568.633 | 5.721.194 | 1.408.319 | 7.103.374 | 16.686.465 |
| 40 | **Saldo final** | 5.721.194 | 1.408.319 | 7.103.374 | 16.686.465 | **417.768** |

:::dato Fórmulas que conviene saber
- Fila 13 = **31.455.000 + 733.125** (inversión + coste de implantación), en 2027 y en 2030. La profesora recordó que en la fila 13 va la **inversión más la implantación**.
- Fila 20 de 2029 = 164.674 (calidad) + 4.559.091 (impuestos) + 1.656.436 (amortización del préstamo). 2030 = 224.442 + 6.597.460 + 1.762.785.
- Fila 33 = ingresos − total egresos. Fila 40 = saldo inicial + flujo + préstamos (± crédito extraordinario y préstamos de corto plazo, que en OMEGA quedaron en 0).
- Dividendos verificados: 2026 = 80% × 3.199.016; 2027 = 50% × 4.429.045; 2028 = 50% × 8.833.897; 2029 = 30% × 10.787.827; 2030 = 20% × 12.975.875.
- La hoja indica: «Verificar el flujo con datos de cobros y pagos reales, no solo con ventas contables».
:::

## Reclasificación: operativo, inversión y financiamiento [D]

Reordenando las filas de la planilla (operativo = ingresos − filas 14 a 19 − calidad − impuestos; inversión = fila 13; financiamiento = préstamo − amortización − dividendos − intereses):

| $ millones | 2026 | 2027 | 2028 | 2029 | 2030 |
|---|---|---|---|---|---|
| Flujo operativo | +6,19 | +11,20 | +13,70 | +15,77 | +21,47 |
| Flujo de inversión | 0 | **−32,19** | 0 | 0 | **−32,19** |
| Flujo de financiamiento | −3,03 | **+16,67** | −8,01 | −6,19 | −5,55 |
| **Flujo total (= fila 33 + fila 39)** | +3,15 | −4,31 | +5,70 | +9,58 | −16,27 |

:::razonar Cómo leerlo
- El **flujo operativo crece todos los años** (6,2 → 21,5): el negocio genera cada vez más dinero.
- Las dos fábricas se ven en **inversión** (−32,2M cada una).
- En **2027** la inversión se cubrió con **financiamiento** (+16,7M netos: préstamo de $20M menos dividendos, amortización e intereses).
- En **2030** el financiamiento fue **negativo** (se devolvió deuda y se pagaron dividendos): la fábrica se pagó con el flujo operativo del año y con la caja acumulada.
:::

## Saldo de la planilla vs. caja real del balance

{{chart:cajaPlanilla}}

| $ | 2026 | 2027 | 2028 | 2029 | 2030 |
|---|---|---|---|---|---|
| Variación de la caja del balance | +7,55M | +1,94M | +11,63M | +15,73M | −8,13M |
| Flujo de la planilla | +3,15M | −4,31M | +5,70M | +9,58M | −16,27M |
| **Diferencia [D]** | 4,39M | 6,25M | 5,93M | 6,15M | 8,14M |

:::razonar ¿Por qué la planilla cierra 2030 en $417.768 si la caja real es $31,3M?
Porque la planilla descuenta como pago **todo el gasto de fabricación**, que **incluye la depreciación** de las plantas, y la depreciación **no es salida de dinero**. La diferencia anual crece justo cuando se suman plantas: ≈ $4,4M con dos plantas, ≈ $6M con tres y ≈ $8,1M con cuatro (en 2030 la depreciación acumulada subió $10.071.760; el capital de trabajo —cuentas por cobrar +30,4%, inventarios +33,0%, proveedores +29,6%— y la implantación estimada explican el resto). Año tras año, esa diferencia se acumula.

**Frase para el oral:** «La planilla es un modelo contable que trata la depreciación como si fuera un pago. Por eso cierra 2030 casi en cero, mientras la caja real del balance es de 31,3 millones. Lo habíamos anticipado en el Plan 5: proyectamos un saldo de planilla entre −2 y +1 millón y una caja real de unos 28; salió 0,4 y 31,3.»
:::

{{chart:cajaDeuda}}

## Balance: activos, pasivos y patrimonio

:::teoria Ecuación patrimonial
**Activo = Pasivo + Patrimonio neto.**
- **Activo**: lo que la empresa tiene (caja, cuentas por cobrar, inventarios, plantas y equipos).
- **Pasivo**: lo que debe a terceros (préstamos, proveedores, deudas fiscales).
- **Patrimonio neto**: lo que es de los dueños (capital + reservas + resultados no distribuidos).
El resultado del año que **no se reparte** como dividendo **aumenta el patrimonio** (retención de utilidades).
:::

:::omega Partidas de OMEGA que aparecen en las fuentes
| | 2025 | 2026 | 2027 | 2028 | 2029 | 2030 |
|---|---|---|---|---|---|---|
| Caja | 2.568.633 | 10.116.118 | 12.056.880 | 23.686.921 | 39.417.991 | 31.287.506 |
| Planta y equipos (bruto) | — | 80.666.404 | 112.121.404 | 112.121.404 | 112.121.404 | 143.576.404 |
| Préstamo largo plazo | 4.218.075 | 4.000.804 | 23.756.679 | 21.580.856 | 19.924.420 [D] | 18.161.635 |
| Pasivo total | 9.808.701 | ≈ 10,3M [D] | ≈ 32,6M [D] | ≈ 31,1M [D] | ≈ 29,4M | ≈ 30,4M |
| Patrimonio neto | ≈ 44,9M [D] | 46.754.445 | 53.373.820 | 59.744.698 | ≈ 69,5M [D] | 85.666.437 |
| Endeudamiento | 0,22 | 0,22 | 0,61 | 0,52 | 0,42 | 0,35 |

Pasivo derivado = endeudamiento × patrimonio. 2029 y 2030 citados en el Informe 5 («el pasivo total casi no cambió: $29,4M a $30,4M»). **Activo total 2030 ≈ $116,1M** [D: 85,67 + 30,4].

Reservas: +$639.803 (2026, el 20% retenido), +$2.214.522 (2027, 50%), +$4.416.948 (2028, 50%); Capital + Reservas +$10.380.700 en 2030 (80% del resultado 2029).
:::

## Liquidez, solvencia, endeudamiento y riesgo

:::teoria Definiciones
- **Liquidez**: capacidad de pagar **en el corto plazo** (¿hay caja o activos que se conviertan rápido en caja?).
- **Solvencia**: capacidad de pagar **todas** las deudas con los activos; estructura sana a largo plazo.
- **Endeudamiento** (en el simulador): **pasivo ÷ patrimonio**. 0,35 = por cada $1 de los dueños, $0,35 de terceros.
- **Riesgo financiero**: más deuda → intereses fijos que hay que pagar aunque caigan las ventas → resultado más volátil. **Apalancamiento**: la deuda puede **subir el ROE** si el negocio rinde más que la tasa de interés, pero sube el riesgo.
- **Capital de trabajo**: activos corrientes − pasivos corrientes (caja, cuentas por cobrar e inventarios menos proveedores y deudas de corto plazo). Crece cuando crecen las ventas: inmoviliza dinero.
:::

:::omega En OMEGA
- **Liquidez**: siempre alta desde 2026 (caja 10 → 39 millones); nunca se usó Crédito Extraordinario (la deuda de emergencia más cara, que OMEGA había usado en 2024: $5.799.853).
- **Solvencia**: muy buena en ratio absoluto (0,35 es bajo en cualquier análisis), pero **la más débil del sector** en términos relativos desde 2027 (2030: Delta 0,20, Gama 0,15, Alfa 0,10, Beta 0,08). Y el simulador puntúa en relación al sector.
- **Apalancamiento**: el préstamo de 2027 financió una planta que duplicó el resultado; el ROE pasó de 9,5% a 16,6%. Pero costó **30 puntos** en el parámetro de Endeudamiento ese año.
:::

{{chart:endeud}}

## Préstamos, intereses, amortización y dividendos

- **Préstamo de largo plazo de OMEGA**: $20.000.000 en 2027, **al 6,3% y a 12 años**; tope del banco $25M. Antes había un préstamo menor heredado ($4.218.075 en 2025).
- **Intereses**: gasto financiero (cuenta de resultados) y salida de caja.
- **Amortización**: devolución del capital; salida de caja, **no** gasto. Reduce el pasivo.
- **Dividendos**: reparto del resultado a los accionistas; **salida de caja**, **no gasto**; reduce el patrimonio que se habría retenido. Política de OMEGA: **80% → 50% → 50% → 30% → 20%**.
- **Retención de utilidades** y **autofinanciamiento**: financiar el crecimiento con el resultado que no se reparte. La segunda planta fue 100% autofinanciada.

## Las diferencias que hay que dominar

| Par | Diferencia | Ejemplo OMEGA |
|---|---|---|
| **Ganancia vs. caja** | La ganancia es económica (devengada); la caja es dinero disponible | 2030: ganancia $18,8M, caja **−$8,1M** |
| **Ingreso económico vs. financiero** | Económico: se gana al vender (aunque no se cobre). Financiero: entra dinero (cobro, préstamo, aporte) | El préstamo de $20M es ingreso financiero, no económico |
| **Costo vs. gasto** | Costo: ligado a producir lo vendido (costo de ventas). Gasto: ligado al período y la estructura | Fabricación = costo; promoción = gasto |
| **Gasto vs. inversión** | El gasto se consume en el período; la inversión crea un activo que dura años y se deprecia | La fábrica ($31,5M) es inversión; su depreciación (≈ $2,1M/año) es el gasto |
| **Liquidez vs. solvencia** | Corto plazo (pagar ya) vs. largo plazo (estructura de deudas) | 2029: liquidez altísima ($39,4M) y aun así el peor ratio de solvencia del sector |
| **Rentabilidad vs. liquidez** | Ganar mucho no garantiza tener caja; tener caja no garantiza ganar | 2027: ROE 16,6% con la caja casi igual (+$1,9M) por la fábrica |
| **Endeudamiento vs. gastos financieros** | Endeudamiento es un **stock** (cuánto se debe); gastos financieros son el **costo anual** de esa deuda | 2030: el ratio bajó a 0,35 y los intereses a $1,19M |
| **Resultado económico vs. cash flow** | La cuenta de resultados incluye depreciación y excluye inversiones, préstamos y dividendos; el cash flow al revés | 2030: resultado +$18,8M; flujo de la planilla −$16,3M |

## Primera fábrica con deuda vs. segunda fábrica con caja

| Efecto | 1ª fábrica (2027, préstamo de $20M) | 2ª fábrica (2030, caja propia) |
|---|---|---|
| **Caja** | $10,1M → $12,1M (+$1,9M): el préstamo y el resultado la sostuvieron | $39,4M → $31,3M (**−$8,1M**) |
| **Activos** | Planta y equipos +$31.455.000 | Planta y equipos +$31.455.000 |
| **Pasivos** | Préstamo $4,0M → $23,8M; pasivo ≈ $10,3M → ≈ $32,6M [D] | Pasivo $29,4M → $30,4M (casi igual) |
| **Patrimonio** | $46,8M → $53,4M (+14,2%) | ≈ $69,5M → $85,7M (+23,3%) |
| **Endeudamiento** | **0,22 → 0,61** (el más alto del sector) | **0,42 → 0,35** |
| **Rentabilidad (ROE)** | 9,5% → 16,6% | 18,7% → 21,9% |
| **Gastos financieros** | $0,26M → $0,87M (y $1,42M en 2028) | $1,30M → $1,19M |
| **Riesgo** | Sube: intereses fijos por 12 años | Baja: sin deuda nueva; menos colchón de caja |
| **Valor de la compañía** | Endeudamiento y Solvencia **−30**; valor +2,19% | Endeudamiento y Solvencia **+12**; valor +0,45% (Resultados −19, relativo) |
| **Resultado** | +99,5% | +44,7% |

:::clave Conclusión
**Las dos fábricas fueron buenas inversiones** (cada una se llenó desde el primer año). La diferencia estuvo en **cómo se pagaron**: la primera **no podía pagarse sin deuda** (la caja era $10,1M para una planta de $32,2M), pero el préstamo fue **más grande de lo necesario** ($13–14M alcanzaban, ratio ≈ 0,5) y su efecto en el parámetro de Endeudamiento duró hasta 2030. La segunda, **autofinanciada**, mejoró resultado y solvencia a la vez. La segunda fue la decisión de financiamiento más conveniente; la primera era necesaria pero mal dimensionada.
:::

## Ejercicios numéricos resueltos [D]

### Ejercicio 1 — ¿Y si la planta de 2030 se pagaba con préstamo?
Supuesto: préstamo por $32.188.125 al 6,3%, sin pagar nada de caja.
- Pasivo: $30,4M + $32,2M = **$62,6M**. Patrimonio ≈ $85,7M (un poco menos por los intereses).
- Endeudamiento ≈ 62,6 / 85,7 = **0,73** (contra 0,35 real): el doble, y el peor parámetro de OMEGA habría empeorado.
- Intereses anuales ≈ 32,19 × 6,3% = **$2,03M** → resultado antes de impuestos −$2,03M → después de impuestos ≈ −$1,50M (con 26%).
- Caja al cierre ≈ $31,3M + $32,2M − $1,5M de intereses netos ≈ **$62M ociosos**.
**Conclusión:** con $39,4M de caja, pedir deuda solo empeoraba el ratio y el resultado.

### Ejercicio 2 — ¿Y si en 2027 se pedían $14M en vez de $20M?
- Préstamo al cierre ≈ $23,76M − $6M = $17,76M; pasivo ≈ $32,6M − $6M = $26,6M.
- Endeudamiento ≈ 26,6 / 53,4 = **0,50** (el Informe 2 lo estima en «cerca de 0,5»).
- Caja al cierre ≈ $12,06M − $6M = **$6,06M**: positiva, sin Crédito Extraordinario.
- Intereses ≈ $0,38M menos por año [D: 6M × 6,3%].

### Ejercicio 3 — Puente de la ganancia a la caja en 2030
| $ millones | |
|---|---|
| Resultado después de impuestos | +18,78 |
| + Depreciación (no es salida de dinero) | +10,07 |
| − Fábrica + implantación | −32,19 |
| − Dividendos | −2,60 |
| − Amortización del préstamo | −1,76 |
| = Subtotal | −7,70 |
| Capital de trabajo y otros (por diferencia) | −0,43 |
| **Variación real de la caja** | **−8,13** |

### Ejercicio 4 — Dividendos y caja
En 2028 se pagó el 50% del resultado 2027: $4.416.949. Con 20% se habrían pagado ≈ $1,77M: **$2,65M más** de caja y de patrimonio. Con el patrimonio de 2028 eso habría bajado el ratio de 0,52 a ≈ 0,50 [D: 31,1 / (59,7 + 2,65)].

## Preguntas de finanzas que hay que saber responder

:::oral ¿Puede una empresa rentable quedarse sin dinero?
«Sí. La rentabilidad es económica y la caja es financiera. Una empresa puede ganar plata y quedarse sin caja si invierte más de lo que genera, si paga muchos dividendos, si devuelve deuda o si sus clientes tardan en pagar. Nos pasó en la planilla: en 2027 y en 2030 el flujo fue negativo (−24 y −16 millones) en años en que el resultado creció 99% y 45%. Lo que la empresa no puede es quedarse sin caja: el simulador la obliga a tomar Crédito Extraordinario.»
:::

:::oral ¿Qué pasa si compramos una fábrica con caja?
«Baja la caja y sube el activo fijo por el mismo monto: el activo total no cambia y el pasivo tampoco, así que el ratio de endeudamiento no empeora. Lo que se pierde es liquidez. En 2030 la caja bajó de 39,4 a 31,3 millones y el endeudamiento siguió bajando, de 0,42 a 0,35.»
:::

:::oral ¿Y si la financiamos con un préstamo?
«Sube la caja por el préstamo y baja por la compra, y queda un pasivo nuevo: sube el endeudamiento y aparecen intereses por años. En 2027 el ratio pasó de 0,22 a 0,61 y los intereses de 0,26 a 1,42 millones en 2028. Tiene sentido si no hay caja suficiente, como entonces, y si la inversión rinde más que la tasa.»
:::

:::oral ¿Por qué un préstamo aumenta la caja pero no es una ganancia?
«Porque es plata que hay que devolver: entra a la caja y, al mismo tiempo, entra como deuda en el pasivo. El patrimonio no cambia. Ganancia es lo que aumenta el patrimonio por la actividad: ventas menos costos y gastos.»
:::

:::oral ¿Por qué distribuir dividendos afecta la liquidez?
«Porque es una salida de caja hacia los accionistas, y además esa plata ya no queda como reserva en el patrimonio. En 2026, con 80% de dividendos sobre el resultado 2025, habríamos pagado casi toda la caja que teníamos. Por eso en el período de la primera fábrica bajamos a 50% y después a 30 y 20%.»
:::

:::oral ¿Por qué OMEGA decidió retener utilidades?
«Por tres razones: financiar la expansión sin deuda nueva, bajar el endeudamiento —que el valor de la compañía penaliza— y juntar caja para la segunda planta. Al retener, el patrimonio crece y el ratio pasivo sobre patrimonio baja solo. Pasamos de 80% a 20% de dividendos y el ratio de 0,61 a 0,35.»
:::

:::oral ¿Por qué no usaron la caja para cancelar la deuda?
«Primero, porque el simulador no tenía una opción para cancelar el préstamo por adelantado: el ratio solo podía bajar por la amortización normal y por el crecimiento del patrimonio. Segundo, porque esa caja tenía un uso más rentable: la segunda planta, que hizo crecer el resultado 44,7%. Y el préstamo era a largo plazo, al 6,3%: no era deuda cara.»
:::

:::oral ¿Qué decisión de financiamiento fue más conveniente?
«La de 2030, con caja propia: mejoró el resultado y la solvencia a la vez. La de 2027 era necesaria, porque no teníamos caja para pagar la planta, pero pedimos de más: con 13 o 14 millones alcanzaba y el ratio habría quedado cerca de 0,5 en vez de 0,61.»
:::

:::oral ¿Cómo saber si una empresa puede afrontar una inversión?
«Haciendo un cash flow presupuestado: caja inicial, más lo que va a generar la operación, menos la inversión, los dividendos, la amortización de deuda y los intereses, y ver si el saldo queda positivo con un colchón para imprevistos. Lo hicimos en el Plan 2, donde la caja no alcanzaba y calculamos el préstamo, y en el Plan 5, donde la caja sí alcanzaba. Además, la inversión tiene que tener demanda para llenarse rápido.»
:::
