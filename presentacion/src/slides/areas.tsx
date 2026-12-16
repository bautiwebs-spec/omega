// Acto 3 · Las áreas de la empresa (agregadas en la auditoría académica).
import { Box, Eyebrow, Source, Title, lin } from '../components/ui';
import { SHORT, cuenta, dec, preciosTP, sector, segmentos } from '../data';

const M = 'Geist Mono';
const d = (k: number) => ({ ['--d' as string]: k });
const upper = { textTransform: 'uppercase' as const, letterSpacing: '.12em' };
const mm = (v: number) => (v / 1e6).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* El mercado también juega */
export function MercadoJuega() {
  const rows: [string, string, string, string][] = [
    ['2025', 'Delta, único rival en Japón, vendía más barato (224 / 68 / 680) y pasó de 51% a 57% de las unidades.', 'No competir por precio: diferenciación con marca e innovación.', 'Punto de partida: 43% de Japón'],
    ['P1', 'Al decidir, Delta vendía a 224 / 68 / 680; durante el período subió a 242 / 70 / 710. Otros rivales se expandieron a UE y América Central y Sur.', 'Subimos solo TP (228 → 238); con la suba de Delta quedamos más baratos que ella en TP y DH.', 'Japón: 42,9% → 44,5%'],
    ['P2', 'En USA, Gama era el único rival y el sector atendía solo el 61–64% de la demanda. Luego subió a la referencia.', 'Entrar entre Gama y la referencia (195 / 59 / 640), con fábrica propia.', '85.769 u. y los más baratos de USA'],
    ['P3', 'Al decidir, Gama había vendido 7–12% menos unidades en USA (2027). En 2028 aparecieron en USA otras dos compañías (198/59/645 y 220/70/700). Beta penalizada ×0,95.', 'Mantener precios y vender más en USA en lugar de enviar a Japón.', 'USA +36,2% · OMEGA 1° en valor'],
    ['P4', 'Delta en 250 / 72 / 710. La demanda propia superaba la capacidad: TP 60%, PE 60%, DH 23%.', 'Subir 3–5% sin pasar al más caro. PE quedó en 74, sobre Delta (72).', 'Margen 50% · PE Japón −14,9%'],
    ['P5', 'Al decidir (2029): Delta tenía PE en 72, debajo de nuestro 74, y Beta nos sacaba 68 puntos en Endeudamiento y Solvencia.', 'Invertir con caja (no deuda) e igualar PE a Delta (72).', 'Resultado +44,7%; Beta ganó $40,5M y Delta subió a 258/73/720: 2° a 44 pts'],
  ];
  const bars: [string, number | null, number | null][] = [['P1', 5.99, 9.93], ['P2', 11.94, 25.42], ['P3', 14.58, 26.42], ['P4', 17.53, null], ['P5', 25.37, 40.5]];
  const sx = lin(0, 42, 0, 330);
  return (
    <>
      <Eyebrow acc="Acto 3" sec={0} />
      <Source>Diagnóstico §1 · Informes 1, 2, 3, 5 §3d · Planes 2–5 §3</Source>
      <Title w={1600}>El mercado también juega: <span className="sub">cada decisión respondió a lo que hacían los demás.</span></Title>
      <Box x={120} y={318} w={1180} className="rv" d={1}>
        <div style={{ display: 'grid', gridTemplateColumns: '70px 1fr 1fr 250px', gap: 20, padding: '0 0 10px', borderBottom: '2px solid rgba(243,240,232,.6)' }} className="lbl">
          <span /><span style={upper}>Qué hizo la competencia (observado)</span><span style={upper}>Cómo respondimos</span><span style={upper}>Efecto</span>
        </div>
        {rows.map(([p, a, b, c], i) => (
          <div key={p} className="rv" style={{ ...d(2 + i), display: 'grid', gridTemplateColumns: '70px 1fr 1fr 250px', gap: 20, padding: '11px 0', borderBottom: '1px solid rgba(243,240,232,.12)', fontSize: 17, lineHeight: 1.35 }}>
            <span className="mono" style={{ color: 'var(--decision)', fontSize: 17 }}>{p}</span>
            <span style={{ color: '#C8CCD6' }}>{a}</span>
            <span>{b}</span>
            <span className="mono" style={{ fontSize: 16, color: 'var(--cyan)' }}>{c}</span>
          </div>
        ))}
        <div className="lbl" style={{ marginTop: 12, fontSize: 16 }}>Se muestran movimientos observados en los informes; las intenciones de los rivales no se conocen.</div>
      </Box>
      <Box x={1380} y={318} w={420} className="rv" d={8}>
        <div className="lbl" style={upper}>Resultado antes de impuestos · $M</div>
        <svg width="420" height="330" style={{ marginTop: 16 }}>
          {bars.map(([p, o, b], i) => (
            <g key={p} transform={`translate(0 ${i * 64})`}>
              <text x="0" y="28" fontSize="17" fontFamily={M} fill="#8C93A6">{p}</text>
              <rect className="growx" style={d(9 + i)} x="44" y="4" width={sx(o ?? 0)} height="20" fill="#5B82FF" />
              <text x={50 + sx(o ?? 0)} y="19" fontSize="16" fontFamily={M} fill="#F3F0E8">{dec(o ?? 0, 1)}</text>
              {b != null ? (<>
                <rect className="growx" style={d(10 + i)} x="44" y="28" width={sx(b)} height="20" fill="#B5AE9F" />
                <text x={50 + sx(b)} y="43" fontSize="16" fontFamily={M} fill="#B5AE9F">{dec(b, 1)}</text>
              </>) : <text x="48" y="43" fontSize="16" fontFamily={M} fill="#8C93A6">Beta: sin dato (no hay Informe 4)</text>}
            </g>
          ))}
        </svg>
        <div className="lbl"><span style={{ color: '#5B82FF' }}>■</span> Omega &nbsp; <span style={{ color: '#B5AE9F' }}>■</span> Beta</div>
        <div style={{ fontSize: 18, lineHeight: 1.42, marginTop: 18, color: '#C8CCD6' }}>Crecimos todos los años, pero Beta siempre ganó más y se endeudó menos (0,08 contra 0,35 en 2030). Por eso mejorar no alcanzó para liderar: el valor se mide <b style={{ color: '#F3F0E8' }}>contra los demás</b>.</div>
      </Box>
    </>
  );
}

/* Marketing: las cuatro P */
export function Marketing4P() {
  const P: [string, string, string[]][] = [
    ['Producto', 'Innovación desde P1 ≥ referencia', ['Tres líneas; innovación 7/4/4 → 8/8/8 (la más alta del sector).', 'Marca 55 → 96: el activo que sostiene el precio.']],
    ['Precio', 'Cerca de la referencia, no del más barato', ['Sube donde la demanda supera la capacidad (TP 228 → 250).', 'En USA se entra debajo de la referencia porque la marca arranca en cero.']],
    ['Plaza', 'Producir donde se vende', ['Japón y Corea → + USA y Canadá (renta 40.400, 55% Innov. + Conserv.).', 'Flete local (cat. 1) y delegación comercial en USA (P5, $294.157).']],
    ['Promoción', 'Invertir donde todavía rinde', ['$3,7M → $7,0M. Prioridad de segmentos 7 / 6 / 8.', 'Con la marca en 100 en Japón, el presupuesto se movió a USA.']],
  ];
  return (
    <>
      <Eyebrow acc="Acto 3" sec={1} />
      <Source>Diagnóstico §3, §5 · Planes 1–5 §3–§4 · Informes 1–5 §3c</Source>
      <Title w={1600}>Marketing: la diferenciación aplicada <span className="sub">a producto, precio, plaza y promoción.</span></Title>
      <Box x={120} y={320} w={1060}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {P.map(([k, t, it], i) => (
            <div key={k} className="rv" style={{ ...d(1 + i), background: '#E9E5DA', padding: '20px 24px 18px', minHeight: 268 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <span className="big hl" style={{ fontSize: 54 }}>{k[0]}</span>
                <span style={{ fontSize: 26, fontWeight: 600 }}>{k.slice(1)}</span>
              </div>
              <div className="mono" style={{ fontSize: 16, color: 'var(--decision)', marginTop: 6, ...upper, letterSpacing: '.06em' }}>{t}</div>
              {it.map((x) => <div key={x} style={{ fontSize: 18, lineHeight: 1.38, marginTop: 10, color: '#3D3C38' }}>{x}</div>)}
            </div>
          ))}
        </div>
      </Box>
      <Box x={1240} y={320} w={560} className="rv" d={5}>
        <div className="lbl" style={upper}>Segmentación → elección de mercado</div>
        {([['Japón y Corea', segmentos.japon], ['USA y Canadá', segmentos.usa]] as const).map(([k, s]) => (
          <div key={k} style={{ marginTop: 14 }}>
            <div style={{ fontSize: 18 }}>{k} · <b>{s.innov + s.cons}%</b> Innovadores + Conservadores</div>
            <div style={{ display: 'flex', height: 26, marginTop: 6 }}>
              <div style={{ width: `${s.innov}%`, background: '#2F5BFF' }} /><div style={{ width: `${s.ahorr}%`, background: '#CFC9BA' }} /><div style={{ width: `${s.cons}%`, background: '#0E1424' }} />
            </div>
          </div>
        ))}
        <div style={{ fontSize: 17, marginTop: 12, lineHeight: 1.4, color: '#3D3C38' }}>USA es el mercado donde los segmentos que valoran marca son mayoría: por eso encaja con la diferenciación.</div>
        <div className="lbl" style={{ ...upper, marginTop: 26 }}>Retorno de la promoción</div>
        {[
          ['P1', '+$0,9M en PE y DH → marca +24 y +26 pts; DH vendió +28,1%.'],
          ['P3', '−$0,6M en Japón y la marca llegó igual a 100: estaba saturada.'],
          ['P5', 'USA +$0,7M y delegación → marca +22 a +27, pero ventas USA solo +11,1%.'],
        ].map(([p, x]) => (
          <div key={p} style={{ display: 'grid', gridTemplateColumns: '40px 1fr', borderTop: '1px solid var(--line)', padding: '9px 0', fontSize: 17, lineHeight: 1.35 }}>
            <span className="mono dec">{p}</span><span>{x}</span>
          </div>
        ))}
      </Box>
    </>
  );
}

/* Precios: criterios */
export function Precios() {
  const X0 = 200, X1 = 900, Y0 = 760, Y1 = 380;
  const sx = lin(0, 5, X0, X1); const sy = lin(215, 265, Y0, Y1);
  const line = (v: number[]) => v.map((p, i) => `${sx(i)},${sy(p)}`).join(' ');
  const crit: [string, string, string][] = [
    ['Demanda vs. capacidad', 'Subimos donde la demanda superaba lo que podíamos producir.', 'TP 228 → 238 en P1 (planta al 99%); +3–5% en P4 con demanda 60% mayor.'],
    ['Posicionamiento', 'Cerca de la referencia: debajo en TP y DH de Japón; PE y USA apenas por encima, sostenidos por la marca.', 'Japón 250 / 72 / 705 contra referencia 260 / 70 / 720.'],
    ['Competencia', 'En Pequeño Electrodoméstico, Delta marcó el techo.', 'A 74 con Delta en 72 perdimos 14,9%; en P5 bajamos a 72.'],
    ['Mercado', 'USA se preció distinto: otra referencia, marca nueva y Gama como rival.', 'Entrada 195 / 59 / 640; P4 205 / 61 / 660 (ref. 200 / 60 / 650).'],
    ['Capacidad nueva', 'En P5 no subimos: la segunda planta igualaba capacidad y demanda.', 'Precios quietos salvo PE en Japón.'],
  ];
  return (
    <>
      <Eyebrow acc="Acto 3" sec={1} />
      <Source>Diagnóstico · Planes 1–5 §3–§4 · Informes 1–3, 5 §3d</Source>
      <Title w={1600}>Precio: lo fijamos mirando demanda, competencia y capacidad, <span className="sub">no solo el costo.</span></Title>
      <svg width="1920" height="1080" className="abs" style={{ inset: 0 }} role="img" aria-label="Precio de TecnoPersonal en Japón: Omega, Delta y referencia">
        <text x="120" y="340" fontSize="16" fontFamily={M} fill="#77746C" letterSpacing="2">TECNOPERSONAL · JAPÓN Y COREA ($ POR UNIDAD)</text>
        {[220, 240, 260].map((v) => (
          <g key={v}><line x1={X0} x2={X1} y1={sy(v)} y2={sy(v)} stroke="#0E1424" strokeOpacity=".08" />
            <text x={X0 - 14} y={sy(v) + 5} fontSize="16" fontFamily={M} fill="#77746C" textAnchor="end">{v}</text></g>
        ))}
        <line x1={X0} x2={X1} y1={sy(preciosTP.referencia)} y2={sy(preciosTP.referencia)} stroke="#F2602F" strokeDasharray="6 6" strokeWidth="2" />
        <text x={X0 + 6} y={sy(260) - 10} fontSize="16" fontFamily={M} fill="#F2602F">referencia Japón 260</text>
        <polyline className="draw" style={d(2)} points={line(preciosTP.delta)} fill="none" stroke="#9C9588" strokeWidth="3" />
        <polyline className="draw" style={d(3)} points={line(preciosTP.omega)} fill="none" stroke="#2F5BFF" strokeWidth="5" />
        {preciosTP.omega.map((v, i) => <g key={i}><circle cx={sx(i)} cy={sy(v)} r="7" fill="#2F5BFF" /><text x={i === 0 ? sx(i) - 14 : sx(i)} y={i === 0 ? sy(v) - 14 : sy(v) + 30} fontSize="16" fontFamily={M} fill="#2F5BFF" textAnchor={i === 0 ? 'end' : 'middle'}>{v}</text></g>)}
        {preciosTP.delta.map((v, i) => <text key={i} x={sx(i) + (i === 0 ? 0 : 0)} y={i === 0 ? sy(v) + 48 : sy(v) - 14} fontSize="16" fontFamily={M} fill="#77746C" textAnchor="middle">{i === 0 ? `Delta ${v}` : v}</text>)}
        <text x={X1 + 10} y={sy(250) + 12} fontSize="16" fontFamily={M} fill="#2F5BFF">Omega</text>
        <text x={X1 + 10} y={sy(258) + 5} fontSize="16" fontFamily={M} fill="#77746C">Delta</text>
        {SHORT.map((s, i) => <text key={s} x={sx(i)} y={Y0 + 36} fontSize="16" fontFamily={M} fill="#77746C" textAnchor="middle">{s}</text>)}
      </svg>
      <Box x={120} y={840} w={880} className="rv" d={4} style={{ fontSize: 18, lineHeight: 1.45, color: '#3D3C38' }}>
        En 2025 Delta vendía más barato; desde P1 Omega quedó <b>por debajo de Delta</b> en TecnoPersonal. En 2030: Japón con marca 100 y TP al 96% de la referencia; USA con marca 82–87 y precios apenas sobre la referencia (205 vs. 200).
      </Box>
      <Box x={1100} y={320} w={700} className="rv" d={3}>
        <div className="lbl" style={upper}>Criterios que usamos</div>
        {crit.map(([k, t, e], i) => (
          <div key={k} className="rv" style={{ ...d(4 + i), borderTop: '1px solid var(--line)', padding: '12px 0' }}>
            <div style={{ fontSize: 20, fontWeight: 600 }}><span className="mono dec" style={{ fontSize: 16 }}>0{i + 1} </span>{k}</div>
            <div style={{ fontSize: 17, lineHeight: 1.36, marginTop: 4 }}>{t}</div>
            <div className="mono" style={{ fontSize: 16, marginTop: 4, color: 'var(--omega)' }}>{e}</div>
          </div>
        ))}
      </Box>
    </>
  );
}

/* Cuenta de resultados en cascada */
export function CuentaResultados() {
  const k = 5; // 2030
  const steps: [string, number, 'total' | 'neg'][] = [
    ['Ingresos|por ventas', cuenta.ingresos[k], 'total'],
    ['Costo|de ventas', cuenta.costoVentas[k], 'neg'],
    ['Margen|bruto', cuenta.margenBruto[k], 'total'],
    ['Gastos|operativos', cuenta.gastosOp[k], 'neg'],
    ['Resultado|operativo', cuenta.resOperativo[k], 'total'],
    ['Gastos|financieros', cuenta.gastosFin[k], 'neg'],
    ['Res. antes|de imp.', cuenta.resAntesImp[k], 'total'],
    ['Impuestos|(26%)', cuenta.impuestos[k], 'neg'],
    ['Resultado|neto', cuenta.resNeto[k], 'total'],
  ];
  const base = 860; const sy = lin(0, 120e6, 0, 470);
  const x0 = 150, bw = 96, gap = 26;
  let level = 0;
  return (
    <>
      <Eyebrow acc="Acto 3" sec={3} />
      <Source>Reconstrucción propia: Informe 5 §3b, §3e · planilla D5 filas 14–22 · Diagnóstico §4</Source>
      <Title w={1600}>De cada $100 vendidos quedaron $16,5 de resultado neto: <span className="sub">así se construye.</span></Title>
      <svg width="1920" height="1080" className="abs" style={{ inset: 0 }} role="img" aria-label="Cascada de la cuenta de resultados 2030">
        <line x1={x0 - 10} x2={x0 + steps.length * (bw + gap)} y1={base} y2={base} stroke="#0E1424" strokeOpacity=".5" />
        {steps.map(([lab, v, t], i) => {
          const x = x0 + i * (bw + gap);
          let y1: number, h: number;
          if (t === 'total') { level = v; y1 = base - sy(v); h = sy(v); } else { y1 = base - sy(level); h = sy(v); level -= v; }
          const col = t === 'total' ? (i === 0 ? '#0E1424' : i === steps.length - 1 ? '#2F5BFF' : i === 2 ? '#F2602F' : '#3D4A6B') : '#D9363E';
          const words = lab.split('|');
          return (
            <g key={lab}>
              <rect className={t === 'total' ? 'grow' : 'rv'} style={d(i)} x={x} y={y1} width={bw} height={Math.max(h, 2)} fill={col} fillOpacity={t === 'neg' ? 0.85 : 1} />
              <text x={x + bw / 2} y={y1 - 10} fontSize="16" fontFamily={M} fill="#0E1424" textAnchor="middle">{t === 'neg' ? '−' : ''}{mm(v)}</text>
              <text x={x + bw / 2} y={base + 26} fontSize="16" fill="#0E1424" textAnchor="middle">{words[0]}</text>
              <text x={x + bw / 2} y={base + 46} fontSize="16" fill="#0E1424" textAnchor="middle">{words[1]}</text>
            </g>
          );
        })}
        <text x={x0} y="350" fontSize="16" fontFamily={M} fill="#77746C" letterSpacing="2">$ MILLONES · 2030</text>
        <text x={x0 + 2 * (bw + gap) + bw / 2} y={base - sy(cuenta.margenBruto[k]) + 30} fontSize="16" fontFamily={M} fill="#fff" textAnchor="middle">48,9%</text>
        <text x={x0 + 2 * (bw + gap) + bw / 2} y={base - sy(cuenta.margenBruto[k]) + 50} fontSize="14" fontFamily={M} fill="#fff" textAnchor="middle">"margen"</text>
      </svg>
      <Box x={1270} y={320} w={530} className="rv" d={9}>
        <div className="lbl" style={upper}>Composición 2030 ($M)</div>
        <div style={{ fontSize: 17, lineHeight: 1.45, marginTop: 10 }}>
          <b>Costo de ventas</b> = fabricación 55,72 + logística 2,17 + calidad 0,22.<br />
          <b>Gastos operativos</b> = marketing 7,29 + personal 4,98 + I+D 3,65 + generales 11,56 + otros 1,50*.
        </div>
        <div style={{ marginTop: 22, background: '#E9E5DA', padding: '16px 20px' }}>
          <div style={{ fontSize: 21, fontWeight: 600 }}>Qué movió el resultado entre 2029 y 2030</div>
          {[
            ['Volumen', 'Unidades +31,3% con la segunda planta: ingresos +30,4%.'],
            ['Costo unitario', 'TP 105,9 → 107,4 · PE 27,2 → 27,6 · DH 383,3 → 389,6: la planta nueva sumó depreciación.'],
            ['Logística', '$1,22M → $2,17M: la producción de USA se vendió en Japón.'],
            ['Margen bruto', '50% → 49%, pero +$12,0M en pesos por el volumen.'],
            ['Gastos operativos', '+17,2%, menos que las ventas: el resultado operativo pasó de 21,6% a 23,4% de los ingresos.'],
          ].map(([k, v]) => <div key={k} style={{ fontSize: 16, lineHeight: 1.38, marginTop: 7 }}><b>{k}.</b> {v}</div>)}
        </div>
        <div style={{ fontSize: 16, lineHeight: 1.4, marginTop: 14 }}><b className="dec">→</b> Ese resultado, sumado a la caja acumulada, pagó la segunda planta sin deuda.</div>
        <div className="lbl" style={{ marginTop: 10, fontSize: 16, lineHeight: 1.4 }}>* $1,5M por año que las fuentes no desagregan. 48,9% es el "margen sobre ingresos" que informa el simulador (49%).</div>
      </Box>
    </>
  );
}

/* Cash flow: fuentes y usos de las dos expansiones */
export function CashFlow() {
  const sx = lin(0, 132, 0, 900);
  type Seg = [string, number, string];
  const years: { y: string; t: string; f: Seg[]; u: Seg[]; v: string }[] = [
    { y: '2027', t: 'Primera fábrica · con préstamo', f: [['Ventas (fila 7 de la planilla)', 77.79, '#35D0E8'], ['Préstamo LP', 20.0, '#D9363E']], u: [['Operación', 63.34, '#4A5168'], ['Fábrica + implantación', 32.19, '#F2602F'], ['Impuestos, calidad y amortización', 3.5, '#8C93A6'], ['Dividendos', 2.21, '#B5AE9F'], ['Intereses', 0.87, '#D9363E']], v: 'saldo planilla 5,72 → 1,41 (−4,31)' },
    { y: '2030', t: 'Segunda fábrica · con caja propia', f: [['Ventas (fila 7 de la planilla)', 113.67, '#35D0E8']], u: [['Operación', 85.37, '#4A5168'], ['Fábrica + implantación', 32.19, '#F2602F'], ['Impuestos, calidad y amortización', 8.58, '#8C93A6'], ['Dividendos', 2.6, '#B5AE9F'], ['Intereses', 1.19, '#D9363E']], v: 'saldo planilla 16,69 → 0,42 (−16,27)' },
  ];
  // Etiqueta completa solo si entra en el segmento (mono 16 px ≈ 9,7 px por carácter); si no, solo el valor; si tampoco, va a la leyenda.
  const fits = (txt: string, w: number) => txt.length * 9.7 + 18 <= w;
  const bar = (segs: Seg[], dd: number) => {
    let x = 0;
    return segs.map(([k, v, c], i) => { const w = sx(v); const full = `${k} ${dec(v, 1)}`; const val = dec(v, 1);
      const label = fits(full, w) ? full : fits(val, w) ? val : '';
      const el = (
      <g key={k} className="rv" style={d(dd + i)}>
        <rect x={x} y="0" width={w - 2} height="38" fill={c} />
        {label && <text x={x + 9} y="25" fontSize="16" fontFamily={M} fill={c === '#35D0E8' ? '#0A0F1E' : '#fff'}>{label}</text>}
      </g>); x += w; return el; });
  };
  const legend = (segs: Seg[]) => segs.filter(([k, v]) => !fits(`${k} ${dec(v, 1)}`, sx(v))).map(([k, v, c]) => (
    <span key={k} style={{ marginRight: 22, whiteSpace: 'nowrap' }}><span style={{ color: c }}>■</span> {k} {dec(v, 1)}</span>
  ));
  const tbl: [string, string, string][] = [
    ['Caja (balance)', '10,1 → 12,1', '39,4 → 31,3'],
    ['Préstamo LP', '4,0 → 23,8', '19,9 → 18,2'],
    ['Patrimonio', '46,8 → 53,4', '≈69,5 → 85,7'],
    ['Endeudamiento', '0,22 → 0,61', '0,42 → 0,35'],
    ['Gastos financieros', '0,26 → 0,87', '1,30 → 1,19'],
    ['Resultado neto', '+99,5%', '+44,7%'],
  ];
  return (
    <>
      <Eyebrow acc="Acto 3" sec={3} />
      <Source>Planillas de cash flow D3–D5 (filas 7–40) · Informes 2 y 5 §3f · Plan 2 §8 · Plan 5 §8–§9</Source>
      <Title w={1600}>Dos fábricas, dos formas de pagarlas: <span className="sub">de dónde vino la plata y adónde fue.</span></Title>
      <Box x={120} y={322} w={1060}>
        {years.map((Y, yi) => (
          <div key={Y.y} style={{ marginBottom: 26 }} className="rv">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
              <span className="big" style={{ fontSize: 34 }}>{Y.y}</span>
              <span className="mono" style={{ fontSize: 16, color: yi ? 'var(--cyan)' : 'var(--risk)', ...upper, letterSpacing: '.08em' }}>{Y.t}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', alignItems: 'center', rowGap: 8, marginTop: 10 }}>
              <span className="lbl">Fuentes</span><svg width="900" height="38">{bar(Y.f, 2 + yi * 6)}</svg>
              <span className="lbl">Usos</span><svg width="900" height="38">{bar(Y.u, 4 + yi * 6)}</svg>
            </div>
            <div className="lbl" style={{ marginTop: 8, marginLeft: 90, width: 960, fontSize: 16, lineHeight: 1.5, display: 'flex', flexWrap: 'wrap' }}>{legend([...Y.f, ...Y.u])}</div>
            <div className="lbl" style={{ marginTop: 2, marginLeft: 90, fontSize: 16 }}>$M · {Y.v}</div>
          </div>
        ))}
      </Box>
      <Box x={1260} y={330} w={540} className="rv" d={8}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px 130px', paddingBottom: 10, borderBottom: '2px solid rgba(243,240,232,.5)' }} className="lbl">
          <span>Efecto ($M)</span><span style={{ color: 'var(--risk)' }}>2027</span><span style={{ color: 'var(--cyan)' }}>2030</span>
        </div>
        {tbl.map(([a, b, c]) => (
          <div key={a} style={{ display: 'grid', gridTemplateColumns: '1fr 120px 130px', padding: '9px 0', borderBottom: '1px solid rgba(243,240,232,.12)', fontSize: 17 }}>
            <span>{a}</span><span className="mono" style={{ fontSize: 16 }}>{b}</span><span className="mono" style={{ fontSize: 16 }}>{c}</span>
          </div>
        ))}
        <div style={{ fontSize: 16, lineHeight: 1.42, marginTop: 14, color: '#C8CCD6' }}>2027: el préstamo sumó $20M de pasivo y los intereses llegaron a $1,42M en 2028. 2030: la planta salió de la caja propia; el pasivo pasó de $29,4M a $30,4M y el endeudamiento bajó a 0,35.</div>
      </Box>
      <Box x={120} y={830} w={1680} className="rv" d={12} style={{ borderTop: '1px solid rgba(243,240,232,.16)', paddingTop: 16, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 40 }}>
        <div style={{ fontSize: 18, lineHeight: 1.45, color: '#C8CCD6' }}><b style={{ color: '#F3F0E8' }}>Resultado y caja no coinciden.</b> En 2030 OMEGA ganó $18,8M y su caja bajó $8,1M: pagó la planta ($31,5M) con fondos propios, amortizó $1,76M del préstamo y distribuyó $2,6M de dividendos. La planilla de la cátedra cierra en $0,42M porque descuenta la depreciación incluida en fabricación.</div>
        <div className="mono" style={{ fontSize: 16, lineHeight: 1.8, color: '#8C93A6' }}>2030 · caja $31,3M · endeudamiento 0,35 · ROE 21,9%<br />2027 · caja $12,1M · endeudamiento 0,61 · ROE 16,6%</div>
      </Box>
    </>
  );
}

/* Interdependencia entre áreas */
export function Interdependencia() {
  const nodes = ['Marketing', 'Demanda', 'Producción', 'Ventas', 'Costos', 'Rentabilidad', 'Cash flow', 'Inversión', 'Valor'];
  const cases: [string, string, string, number[]][] = [
    ['P1', 'Más marca no vende si no hay capacidad', 'La marca subió de 55 a 79, pero TP y PE estaban al 99%: solo DomoHogar, con planta libre, vendió +28,1%.', [0, 1, 2, 3]],
    ['P3', 'Producir más baja el costo… si hay demanda', 'Cargar DomoHogar en USA de 10.000 a 17.000 u. bajó el costo de $431 a $377. Sin demanda habría sido inventario (OMEGA lo mantuvo en ≈5%).', [2, 3, 4, 5]],
    ['P4', 'Precio: margen contra competitividad', 'Subir 3–5% llevó el margen de 48% a 50%, pero PE a 74 (Delta 72) perdió 14,9% de sus ventas en Japón.', [0, 1, 3, 5]],
    ['P2', 'Crecer con deuda cuesta valor', 'La fábrica sumó +43% de ingresos, pero el préstamo de $20M subió el endeudamiento a 0,61 y restó 30 puntos en el parámetro de Endeudamiento y Solvencia.', [3, 6, 7, 8]],
    ['P5', 'Las utilidades retenidas financian el crecimiento', 'Dividendos de 50% a 20% y caja de $39,4M: planta 2030 sin deuda, resultado +44,7% y endeudamiento 0,35.', [5, 6, 7, 8]],
  ];
  const colW = 1680 / nodes.length;
  return (
    <>
      <Eyebrow acc="Acto 3" sec={4} />
      <Source>Informes 1–5 §3–§4 · Planes 2–5</Source>
      <Title w={1600}>Una decisión mueve toda la empresa: <span className="sub">ninguna área decide sola.</span></Title>
      <Box x={120} y={318} w={1680} className="rv" d={1}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${nodes.length}, 1fr)` }}>
          {nodes.map((nd, i) => (
            <div key={nd} style={{ textAlign: 'center', position: 'relative' }}>
              <div className="mono" style={{ fontSize: 16, padding: '10px 0', background: i % 2 ? '#1D2640' : '#232D4B', borderRight: '2px solid var(--graphite)', ...upper, letterSpacing: '.04em' }}>{nd}</div>
              {i < nodes.length - 1 && <span className="mono" style={{ position: 'absolute', right: -9, top: 8, fontSize: 18, color: 'var(--cyan)', zIndex: 2 }}>›</span>}
            </div>
          ))}
        </div>
      </Box>
      <Box x={120} y={392} w={1680}>
        {cases.map(([p, t, x, on], i) => (
          <div key={t} className="rv" style={{ ...d(2 + i), position: 'relative', borderBottom: '1px solid rgba(243,240,232,.12)', padding: '14px 0 16px', minHeight: 104 }}>
            <svg width="1680" height="14" style={{ display: 'block' }}>
              <line x1={colW * Math.min(...on) + colW / 2} x2={colW * Math.max(...on) + colW / 2} y1="7" y2="7" stroke="#35D0E8" strokeOpacity=".35" strokeWidth="2" />
              {nodes.map((_, j) => <circle key={j} cx={colW * j + colW / 2} cy="7" r={on.includes(j) ? 6 : 3} fill={on.includes(j) ? '#35D0E8' : '#3A4156'} />)}
            </svg>
            <div style={{ display: 'grid', gridTemplateColumns: '60px 420px 1fr', gap: 18, marginTop: 8, alignItems: 'baseline' }}>
              <span className="mono dec" style={{ fontSize: 17 }}>{p}</span>
              <span style={{ fontSize: 21, fontWeight: 600 }}>{t}</span>
              <span style={{ fontSize: 18, lineHeight: 1.4, color: '#C8CCD6' }}>{x}</span>
            </div>
          </div>
        ))}
      </Box>
    </>
  );
}
