# OMEGA · Cinco decisiones. Una estrategia.

Presentación para el examen final oral de Simulación Empresarial: la evolución de la compañía OMEGA en cinco períodos (2025 → 2030).

## Entregables (`entregables/`)

| Archivo | Para qué |
|---|---|
| `OMEGA_presentacion.html` | **Presentación principal.** Un solo archivo: se abre con doble clic en Chrome, Edge o Safari y funciona sin internet. |
| `OMEGA_Cinco_decisiones.pptx` | Versión editable en PowerPoint con gráficos nativos y notas del orador en cada diapositiva. |
| `OMEGA_Cinco_decisiones.pdf` | Respaldo idéntico a la versión web (40 páginas: 30 principales + 10 de anexo). |
| `OMEGA_Notas_de_exposicion.docx` | Por diapositiva: qué decir, datos, conceptos y preguntas probables con respuesta. Al final, la matriz de trazabilidad y el registro de contradicciones. |
| `OMEGA_Material_de_estudio.docx` | Guía de exposición para los 4 integrantes, mapa temático, números clave, cómo leer la cuenta de resultados y el cash flow, hojas del simulador y banco de 61 preguntas con respuesta oral y repregunta. |
| `OMEGA_Auditoria.docx` | Auditoría académica: matriz de cumplimiento antes y después, puntajes y temas pendientes. |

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

**En tablet o celular (iPad, Android, iPhone):** deslizar el dedo hacia la izquierda avanza y hacia la derecha retrocede. Tocar el borde izquierdo de la pantalla retrocede y el resto avanza. Al tocar o mover el mouse aparece una barra con ‹ ›, Índice, Anexo y pantalla completa; se oculta sola a los pocos segundos.
**Teclado externo en iPad:** tocá la diapositiva una vez para que la página tenga el foco; después las flechas funcionan.
La URL guarda el número de diapositiva (`#/12`) cuando el navegador lo permite.
Con "reducir movimiento" activado en el sistema, todo aparece sin animaciones.

### Sobre el PowerPoint

Usa Arial para verse igual en cualquier computadora. La versión web y el PDF usan la tipografía Geist (embebida).

## Estructura (30 diapositivas + anexo de 10)

1. **Acto 1 · La compañía (1–6):** portada, qué es OMEGA, la empresa que recibimos, diagnóstico, tres niveles de estrategia, mapa de decisiones.
2. **Acto 2 · Cinco decisiones (7–16):** cada período abre con su pregunta y el movimiento de la competencia que la condicionó.
3. **Acto 3 · Las áreas de la empresa (17–27):** competencia, valor, marketing (4P), precios, comercial, producción, ingresos, cuenta de resultados, cash flow, finanzas, interdependencia.
4. **Acto 4 · Balance (28–29):** "ganar más no es valer más", qué funcionó / qué costó / qué cambiaríamos.
5. **Acto 5 · Cierre (30):** 2025 vs. 2030.
6. **Anexo A0–A9:** hojas del simulador, precios, presupuestos, producción, mercados, resultados, cash flow, endeudamiento, competencia y cuenta de resultados reconstruida.

**Período 4:** no hay Informe 4 por un error de la simulación. Las decisiones salen del Plan 4; los resultados 2029, del Plan 5 (§0) y de las columnas 2029 del Informe 5.

## Fuentes y control de datos

- `docs/01_investigacion_omega.md` — reconstrucción completa de la etapa, proyectado vs. realizado y registro de contradicciones.
- `presentacion/src/data.ts` — fuente única de cifras (web, PPTX y anexo); cada bloque indica su documento de origen.
- `presentacion/src/notes.ts` — notas de exposición, matriz de trazabilidad y contradicciones.

## Regenerar los entregables

```bash
cd presentacion
npm install
npm run all          # web + PDF + PPTX + notas + material de estudio en ../entregables
node scripts/qa.mjs  # auditoría de navegación, escalado, offline y movimiento reducido
npm run dev          # servidor local para editar
```
