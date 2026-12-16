# OMEGA · Centro de estudio

Material para preparar el examen final oral de Simulación Empresarial. **Es independiente de la presentación**: no tiene vínculos con ella y no la modifica.

## Entregables (`../entregables/ESTUDIO/`)

| Archivo | Qué es |
|---|---|
| `OMEGA_Centro_de_estudio.html` | Centro de estudio interactivo. Un solo archivo, funciona sin internet, en computadora, tablet y celular. |
| `OMEGA_Material_de_estudio_completo.pdf` | Versión completa para leer en el celular o imprimir: los 15 bloques, el banco de preguntas con respuestas, las tarjetas y el cuestionario con soluciones. |

## Qué incluye

- **15 bloques de contenido**: I Conocer OMEGA · II Los cinco períodos · III Estrategia · IV Marketing · V Precios · VI Producción y costos · VII Economía y cuenta de resultados · VIII Finanzas y cash flow · IX Competencia · X Hojas del simulador · XI Relación entre áreas · XII Cómo usar el banco · XIII Situaciones hipotéticas · XIV Repaso rápido · Fuentes e inconsistencias.
- **113 preguntas** en cinco niveles (conceptual, aplicación, interpretación de datos, pensamiento crítico, integradoras), cada una con respuesta oral, explicación, aplicación a OMEGA, datos, repregunta, errores a evitar y diapositiva relacionada.
- **92 tarjetas de memoria**, **50 preguntas de opción múltiple**, **simulador de examen oral** con reloj y autoevaluación, **buscador**, mapas de causa y consecuencia, gráficos y **seguimiento del progreso** (se guarda solo en el navegador).

## Convenciones

- Cajas grises **«Teoría general»**: conceptos de la materia, no datos de OMEGA. No se contó con la bibliografía oficial de la cátedra.
- **[D]**: dato derivado por cálculo propio a partir de las fuentes.
- No hay Informe 4: los datos de 2029 salen del Plan 4, del Plan 5 §0 y del Informe 5.

## Regenerar

```bash
cd estudio
npm install
npm run all   # HTML interactivo + PDF en estudio/dist
```

El contenido está en `contenido/*.md`; las preguntas, tarjetas, cuestionario y mapas en `datos/`.
