# OMEGA · Cinco decisiones. Una estrategia.

Presentación para el examen final oral de Simulación Empresarial: la evolución de la compañía OMEGA en cinco períodos (2025 → 2030).

## Entregables (`entregables/`)

Cada versión queda en su carpeta; ninguna se sobrescribe. **La vigente es `entregables/V3_FINAL/`.**

| Carpeta | Contenido |
|---|---|
| `V1/` | Primera versión (22 diapositivas). |
| `V2/` | Versión auditada (30 + anexo de 10), con conceptos teóricos en pantalla y anexo A0 de hojas del simulador. |
| `V3/` | **Versión final.** Misma base que V2, sin apoyo teórico en pantalla, con las hojas del simulador integradas a los capítulos y un Tablero de decisiones. Ver `docs/05_v3_cambios.md`. |
| `V3_FINAL/` | **Versión para el examen.** V3 con las correcciones de la auditoría final (ver `docs/06_v3_final_cambios.md`): `OMEGA_V3_FINAL.html`, `.pdf` y `.pptx`. |

| Archivo V3 | Para qué |
|---|---|
| `OMEGA_Cinco_decisiones_V3.html` | **Presentación principal.** Un solo archivo: se abre con doble clic en Chrome, Edge o Safari y funciona sin internet. |
| `OMEGA_Cinco_decisiones_V3.pptx` | Versión editable en PowerPoint con gráficos nativos; las notas del orador tienen objetivo, qué decir y datos (sin preguntas ni teoría). |
| `OMEGA_Cinco_decisiones_V3.pdf` | Respaldo idéntico a la versión web (40 páginas: 31 principales + 9 de anexo). |
| `OMEGA_Notas_de_exposicion_V3.docx` | Documento aparte: por diapositiva, qué decir, datos, conceptos y preguntas probables. Al final, trazabilidad y contradicciones. |
| `OMEGA_Material_de_estudio_V3.docx` | Documento aparte (no accesible desde la presentación): guía de los 4 integrantes, mapa temático, números clave, cómo funcionan las hojas del simulador y banco de 61 preguntas. |

### Teclas de la versión web

| Tecla | Acción |
|---|---|
| → · espacio · PageDown · Enter | siguiente (compatible con presentadores inalámbricos) |
| ← · PageUp | anterior |
| F | pantalla completa |
| T | índice por temas (competencia, marketing, precios, producción, economía, cash flow…) |
| G | grilla con todas las diapositivas |
| A | ir al anexo / volver a la diapositiva donde estabas |
| Inicio · Fin | primera / última diapositiva principal |

**En tablet o celular (iPad, Android, iPhone):** deslizar el dedo hacia la izquierda avanza y hacia la derecha retrocede. Tocar el borde izquierdo de la pantalla retrocede y el resto avanza. Al tocar o mover el mouse aparece una barra con ‹ ›, Temas, Índice, Anexo y pantalla completa; se oculta sola a los pocos segundos.
**Teclado externo en iPad:** tocá la diapositiva una vez para que la página tenga el foco; después las flechas funcionan.
La URL guarda el número de diapositiva (`#/12`) cuando el navegador lo permite.
Con "reducir movimiento" activado en el sistema, todo aparece sin animaciones.

### Sobre el PowerPoint

Usa Arial para verse igual en cualquier computadora. La versión web y el PDF usan la tipografía Geist (embebida).

## Material de estudio para el oral (independiente)

`entregables/ESTUDIO/` contiene el **Centro de estudio** (`OMEGA_Centro_de_estudio.html`, interactivo y sin conexión) y su versión completa en PDF. Es un material aparte, **sin ningún vínculo con la presentación**. Fuentes y regeneración en `estudio/README.md`.

## Estructura V3 (31 diapositivas + anexo de 9)

1. **Acto 1 · La compañía (1–6):** portada, qué es OMEGA, la empresa que recibimos, diagnóstico, tres niveles de estrategia, mapa de decisiones.
2. **Acto 2 · Cinco decisiones (7–17):** cada período abre con su pregunta y el movimiento de la competencia que la condicionó; cierra con el Tablero de decisiones (las nueve hojas del simulador × cinco períodos).
3. **Acto 3 · Las áreas de la empresa (18–28):** competencia, valor, marketing (4P), precios, comercial, producción, ingresos, cuenta de resultados, cash flow, finanzas, interdependencia.
4. **Acto 4 · Balance (29–30):** "ganar más no es valer más", qué funcionó / qué costó / qué cambiaríamos.
5. **Acto 5 · Cierre (31):** 2025 vs. 2030.
6. **Anexo A1–A9:** precios, presupuestos, producción, mercados, resultados, cash flow, endeudamiento, competencia y cuenta de resultados reconstruida.

**Período 4:** no hay Informe 4 por un error de la simulación. Las decisiones salen del Plan 4; los resultados 2029, del Plan 5 (§0) y de las columnas 2029 del Informe 5.

## Fuentes y control de datos

- `docs/01_investigacion_omega.md` — reconstrucción completa de la etapa, proyectado vs. realizado y registro de contradicciones.
- `presentacion/src/data.ts` — fuente única de cifras (web, PPTX y anexo); cada bloque indica su documento de origen.
- `presentacion/src/notes.ts` — notas de exposición, matriz de trazabilidad y contradicciones.

## Regenerar los entregables

```bash
cd presentacion
npm install
npm run all          # web + PDF + PPTX + notas + material de estudio en ../entregables/V3_FINAL
node scripts/qa.mjs  # auditoría de navegación, escalado, offline y movimiento reducido
npm run dev          # servidor local para editar
```
