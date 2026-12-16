# OMEGA V3 FINAL: correcciones aplicadas según la auditoría

**Base:** `entregables/V3/OMEGA_Cinco_decisiones_V3.html`. Ese archivo no se modificó: es idéntico byte a byte al auditado.
**Resultado:** `entregables/V3_FINAL/OMEGA_V3_FINAL.html`, más el `.pdf` y el `.pptx` regenerados desde los mismos datos.
**Referencia:** `Auditoria_final_OMEGA_V3.md` (hallazgos H1–H5 y M1–M14).

Se conservaron el diseño, la identidad visual, las 31 diapositivas, los 9 anexos, las animaciones, las transiciones y la navegación.

## Correcciones obligatorias

| ID | Diapositiva | Antes | Ahora |
|---|---|---|---|
| H1 | 18 · fila P1 | «Delta subió sus tres precios (242 / 70 / 710)…» / «Subimos TP solo a 238 y quedamos más baratos…» | «Al decidir, Delta vendía a 224 / 68 / 680; durante el período subió a 242 / 70 / 710…» / «Subimos solo TP (228 → 238); con la suba de Delta quedamos más baratos que ella en TP y DH.» |
| H1 | 18 · fila P5 | Competencia: «Beta: $40,5M y endeudamiento 0,08. Delta subió a 258 / 73 / 720» (resultados de 2030) | Competencia: «Al decidir (2029): Delta tenía PE en 72, debajo de nuestro 74, y Beta nos sacaba 68 puntos en Endeudamiento y Solvencia». Los datos de 2030 pasaron a la columna Efecto: «Resultado +44,7%; Beta ganó $40,5M y Delta subió a 258/73/720: 2° a 44 pts». |
| H2 | 21 · criterio 02 | «Diferenciados, pero debajo de la referencia de cada mercado…» | «Cerca de la referencia: debajo en TP y DH de Japón; PE y USA apenas por encima, sostenidos por la marca.» |
| H3 | 28 · fila P2 | «…restó 30 puntos de valor.» | «…restó 30 puntos en el parámetro de Endeudamiento y Solvencia.» |
| H4 | 31 · Cierre | «La deuda de la expansión fue lo que nos separó del primer puesto.» | «La deuda de la expansión fue la mayor diferencia con el primer puesto.» |
| H5 | 13 · apertura P4 | «…en USA había dos rivales nuevos…» | «…en USA aparecieron otras dos compañías (198/59/645 y 220/70/700)…» |
| H5 | 18 · fila P3 | «Gama retrocedía (−7 a −12% en 2027) y entraron dos rivales nuevos…» | «Al decidir, Gama había vendido 7–12% menos unidades en USA (2027). En 2028 aparecieron en USA otras dos compañías (198/59/645 y 220/70/700)…» Es el texto del Informe 3; no se identifica a las compañías. |
| M3 | 26 | «Cobros por ventas» | «Ventas (fila 7 de la planilla)» |
| M4 | 26 · gráfico | Etiquetas cortadas («…32» sin «,2»), «Préstamo LP 20,0» desbordado, tres segmentos sin rótulo | Cada segmento muestra la etiqueta completa si entra, si no solo el valor; debajo hay una leyenda con color, nombre y valor de todos los segmentos que no se rotulan completos (Préstamo LP 20,0 · Fábrica + implantación 32,2 · Impuestos, calidad y amortización 3,5 / 8,6 · Dividendos 2,2 / 2,6 · Intereses 0,9 / 1,2). |

## Mejoras de redacción

| ID | Diapositiva | Cambio |
|---|---|---|
| M1 | 6 y 23 (títulos) | «la demanda superó a nuestra capacidad» → «la demanda **de TP y PE** superó…» / «…fue siempre mayor» |
| M2 | 11 | «Cómo se pagó la fábrica ($31,46M **sin implantación · $32,19M con implantación**)»; nota: «* derivado: inversión − préstamo (con implantación, ≈$12,2M propios)» |
| M5 | 14 (título) | «Ganamos margen sin perder ventas **totales (+0,4%)**…» |
| M6 | 30 | «Precios quietos en P2 y P3: con la demanda **sobre la capacidad (60% más en 2028)**: 4° en margen» |
| M7 | 23 y A3 | Cobertura de 2025 completada: TP 54% · **PE 95% · DH 90%** (Plan 1 §2 y §3). La nota de A3 ya no dice «solo se informa TP». |
| M8 | 17 · Tablero | Informes: P2 «(plan: $60k)»; P3 «**Planificados:** USA, demanda y comparativa (plan: $40k)» |
| M9 | 27 (título) | «lo licuamos con utilidades retenidas» → «**bajamos el ratio** con utilidades retenidas» |
| M13 | 2 | «Valor de la compañía = Resultados 41%…» → «El valor de la compañía **se compone de seis parámetros**: Resultados 41%…» |

## Legibilidad (M11)

- Todos los textos de contenido de 12–15 px pasaron a **16 px** en las 40 diapositivas: etiquetas de aperturas, columna Efecto de la 18, barras de la 26, rótulos de gráficos, notas, leyendas, segmentos de la 2, línea de tiempo y notas de anexos. Los encabezados de tablas pasaron de 14 a 15 px.
- Quedan en 15 px solo las fuentes al pie, el hilo de secciones y los encabezados de tablas.
- En una notebook de 1366×768, el texto de contenido más chico pasa de ~10 px a ~11,4 px; con Windows al 125%, a 12,8 px.
- Dos ajustes de diagramación causados por el aumento: título de la 6 más ancho (vuelve a dos líneas) y barras de pasivo y patrimonio de la 15 corridas 18 px (el rótulo «ratio» ya no queda tapado).
- En el PPTX, los textos de 7–7,5 pt pasaron a 8 pt (equivalente a 16 px).

## Cambios coherentes fuera de las diapositivas

- Notas del orador del PPTX: se aplicaron las mismas dos correcciones de texto (compañías de USA en 2028; «la mayor diferencia» con el primer puesto).
- Los scripts de generación ahora escriben en `entregables/V3_FINAL/`, para que regenerar no sobrescriba la V3.

## Control final

| Control | Resultado |
|---|---|
| Comparación de cifras V3 → FINAL (texto visible de las 40 diapositivas) | **Ninguna cifra correcta se modificó.** La única cifra que dejó de aparecer en un lugar es «0,08» en la fila P5 de la 18 (estaba en la fila cronológicamente equivocada; sigue en el texto de la misma diapositiva). Las 41 cifras agregadas son datos de las fuentes: competidores 198/59/645 y 220/70/700; Delta 224/68/680; PE 72/74; 2028/2029; $32,19M y ≈$12,2M; +0,4%; cobertura 2025 95% y 90%; valores de la leyenda de la 26. |
| Diapositivas con texto cambiado | Exactamente las 15 corregidas: 2, 6, 11, 13, 14, 17, 18, 21, 23, 26, 27, 28, 30, 31 y A3. Las otras 25 conservan su texto (solo cambió el tamaño de letra). |
| Navegación, anexo, grilla, índice por temas, enlaces directos, sin conexión, movimiento reducido | 26 de 26 pruebas OK |
| Dispositivos táctiles e iframe restringido | 7 de 7 OK |
| Pantalla completa, recorrido completo, rendimiento | OK (carga en 126 ms, sin errores ni recursos faltantes) |
| Resoluciones 1024×768 a 2560×1440 (incluidas 1366×768, 1536×864 y 1280×720) | OK, sin scroll ni recortes |
| Textos fuera del lienzo y superposiciones | 0 fuera del lienzo. Quedan las mismas 3 superposiciones menores conocidas: rótulos pegados a cifras grandes en 8 y 14 (intencional) y «Delta 224» junto al eje en 21 (hallazgo B1, no incluido en esta tanda). |
| PDF | 40 páginas, generado desde el HTML final |
| PPTX | 40 diapositivas en el mismo orden, con transiciones; revisadas renderizadas las diapositivas modificadas |

## Hallazgos de la auditoría que no se aplicaron (no estaban en el pedido)

- M10: «60%» en la fila P4 de la 18 (es 60% en TP y PE y 23% en DH).
- M12: nota sobre el método de las variaciones del valor.
- M14: espacio vacío en la 5.
- B1–B12.

Ninguno es un error numérico.
