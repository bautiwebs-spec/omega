# OMEGA · Versión 3: cambios y control de contenido

Base: la V2 auditada (30 diapositivas + anexo de 10). La V2 y la V1 quedan intactas en `entregables/V2/` y `entregables/V1/`. La V3 está en `entregables/V3/`, con el mismo formato de archivos y el sufijo `_V3`.

## 1. Qué se quitó (solo apoyo teórico y respuestas preparadas)

| Dónde | Qué se quitó | Por qué |
|---|---|---|
| Diapositivas 3, 7, 9, 11 y 15 | Franjas «CONCEPTOS · …» (análisis interno, capacidad instalada, segmentación, apalancamiento, estructura de capital, etc.) | Son etiquetas de teoría, no datos de OMEGA. |
| Estrategia (5) | «(Porter)», la mención a la matriz de Ansoff y la frase que definía cada nivel de estrategia | Es una definición académica genérica. |
| Cuenta de resultados (25) | Recuadro «Si cae el resultado bruto, ¿es costo o gasto?» con su respuesta | Era una respuesta preparada para una pregunta de examen. |
| Cash flow (26) | «Económico ≠ financiero», definiciones de liquidez, solvencia y rentabilidad, y la frase general sobre préstamo y caja | Eran definiciones. |
| Precios (21) | Criterios escritos como reglas generales («si sobra demanda, el precio sube…») | Se reescribieron en primera persona con lo que hizo OMEGA. |
| Balance (30) | Lecciones genéricas de la banda inferior | Se reemplazaron por las lecciones con datos de OMEGA. |
| Anexo A0 · Hojas del simulador | Diapositiva completa | Funcionaba como guía teórica. La explicación de cada hoja pasó **solo** al Material de estudio. Los datos y decisiones de cada hoja pasaron al Tablero de decisiones y a los capítulos. |
| Notas del orador del PPTX | «Conceptos» y «Preguntas probables» | Eran respuestas preparadas. Siguen en los documentos aparte (Notas de exposición y Material de estudio). |

## 2. Qué se agregó o integró

- **Tablero de decisiones (diapositiva 17, cierre del Acto 2):** las nueve hojas del simulador (estrategia, producción, precios, promoción, innovación, tecnología, capacitación, financiación e informes) en los cinco períodos, con el valor y el puesto de cada año. Cada celda se verificó contra los Planes 1–5 y el dossier `01_investigacion_omega.md`. P4 se marca con asterisco: sale del Plan 4 y está confirmado por el punto de partida del Plan 5.
- **Hilo de secciones en Actos 1 y 3:** el encabezado de cada diapositiva muestra las secciones del acto y resalta la actual. En el Acto 1: la compañía · punto de partida · diagnóstico · estrategia. En el Acto 3: competencia · marketing y precios · producción · economía y finanzas · síntesis.
- **Integraciones nuevas, con datos de OMEGA:**
  - *Marketing → precios:* Precios cierra con el posicionamiento 2030. En Japón, marca 100 y TP al 96% de la referencia; en USA, marca de 82 a 87 y precios apenas sobre la referencia.
  - *Innovación → posicionamiento:* Comercial ahora muestra la innovación 8/8/8 frente a las referencias de Japón (7/6/6) y de USA (7/6/5).
  - *Producción → logística:* Operativa suma la logística sobre ventas año por año (1,3% · 1,7% · 2,0% · 1,4% · 1,9%) y la explica.
  - *Resultados → caja → inversión:* la Cuenta de resultados ahora tiene «Qué movió el resultado entre 2029 y 2030»: volumen, costo unitario, logística, margen bruto y gastos operativos. Además, un puente: ese resultado, sumado a la caja acumulada, pagó la segunda planta sin deuda.
  - *Financiamiento → valor:* Cash flow detalla los efectos de 2027 y 2030 (pasivo, intereses, caja, endeudamiento, ROE). También explica por qué el resultado y la caja no coinciden en 2030.
  - *Estrategia:* una frase final une los tres niveles. La marca y la innovación justificaron el precio, las plantas llenas bajaron el costo y la caja retenida pagó la planta.
- **Material de estudio:** la sección «Hojas del simulador» explica cómo funciona cada hoja y remite al Tablero. El banco de 61 preguntas y la guía de cuatro bloques se mantienen, con los números de diapositiva actualizados.

## 3. Control de pérdida de contenido (V2 → V3)

Método: se extrajo el texto visible de las 40 diapositivas de V2 y de V3 (incluidos los rótulos de los gráficos). Se listaron las líneas de V2 que ya no están en V3 y se compararon todas las cifras.

- **Cifras:** de todos los números visibles en V2, solo uno no aparece en V3: **$200.000**. Es el mínimo de la delegación comercial que fija el manual, una regla del simulador y no un dato de OMEGA. Quedó en el Material de estudio. El monto que OMEGA pagó por la delegación ($294.157) sigue en la presentación.
- **Líneas ausentes:** todas corresponden a alguno de estos casos:
  1. encabezados reemplazados por el hilo de secciones;
  2. las franjas de conceptos;
  3. definiciones o respuestas preparadas (punto 1);
  4. frases reescritas con el mismo dato y mayor contexto, por ejemplo el criterio de precios «USA 205 / 61 / 660 (referencia 200 / 60 / 650)», que ahora dice «Entrada 195 / 59 / 640; P4 205 / 61 / 660 (ref. 200 / 60 / 650)»;
  5. el anexo A0, cuyos datos de OMEGA están en el Tablero (presupuestos, niveles, préstamo, dividendos, informes y techo de gasto usado: 75% en P1 y 88% en P2) y cuya explicación de las hojas está en el Material de estudio.
- **Cantidad de diapositivas:** se mantiene en 40 (31 principales + 9 de anexo, frente a 30 + 10 en V2).

## 4. Verificación técnica

- Web: 26 de 26 controles de navegación, escala, uso sin conexión, movimiento reducido e índice por temas. Además, 7 de 7 controles en dispositivos (iPad, iPhone, Android y iframe sin permisos).
- PPTX: 40 diapositivas en el mismo orden que la web, con transiciones; notas del orador sin preguntas ni conceptos.
- PDF: 40 páginas.
