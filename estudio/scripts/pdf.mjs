// Genera el PDF completo a partir de dist/imprimible.html (A4, para leer en el celular o imprimir).
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.resolve(process.argv[2] ?? path.join(root, 'dist/OMEGA_Material_de_estudio_completo.pdf'));
const b = await chromium.launch();
const p = await b.newPage();
await p.goto('file://' + path.join(root, 'dist/imprimible.html'));
await p.emulateMedia({ media: 'print', colorScheme: 'light' });
await p.pdf({
  path: out, format: 'A4', printBackground: true,
  margin: { top: '16mm', bottom: '16mm', left: '15mm', right: '15mm' },
  displayHeaderFooter: true,
  headerTemplate: '<div style="font-size:7px;width:100%;text-align:right;padding-right:15mm;color:#999">OMEGA · Material de estudio</div>',
  footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#999"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
});
await b.close();
console.log('PDF:', out);
