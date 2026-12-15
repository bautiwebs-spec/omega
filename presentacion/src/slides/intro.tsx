// Acto 1 · Presentación de la compañía (pedido explícito de la profesora: empezar presentando la empresa).
import { Box, Eyebrow, Source, Title } from '../components/ui';
import { lineas2025, mill, n, segmentos } from '../data';

const d = (k: number) => ({ ['--d' as string]: k });
const upper = { textTransform: 'uppercase' as const, letterSpacing: '.12em' };

function SegBar({ label, s }: { label: string; s: { innov: number; ahorr: number; cons: number } }) {
  const parts: [string, number, string, string][] = [['Innovadores', s.innov, '#2F5BFF', '#fff'], ['Ahorradores', s.ahorr, '#CFC9BA', '#0E1424'], ['Conservadores', s.cons, '#0E1424', '#fff']];
  return (
    <div style={{ marginTop: 14 }}>
      <div className="lbl" style={{ fontSize: 15 }}>{label}</div>
      <div style={{ display: 'flex', height: 34, marginTop: 6 }}>
        {parts.map(([k, v, bg, fg]) => (
          <div key={k} style={{ width: `${v}%`, background: bg, color: fg, font: '500 14px var(--mono)', display: 'flex', alignItems: 'center', paddingLeft: 8 }}>{v}%</div>
        ))}
      </div>
    </div>
  );
}

/* 2 · Qué es OMEGA */
export function QueEsOmega() {
  return (
    <>
      <Eyebrow acc="Acto 1" rest="La compañía" />
      <Source>Diagnóstico §1, §5 (Canvas) · Plan 1 §1.2 · Informes 2 y 5</Source>
      <Title w={1600}>OMEGA fabrica y vende productos tecnológicos para el hogar, <span className="sub">diferenciados por marca, tecnología e innovación.</span></Title>
      <Box x={120} y={316} w={1680} className="rv" d={1}>
        <div className="lbl" style={upper}>Qué vende · tres líneas de producto (2025)</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, marginTop: 14 }}>
          {lineas2025.map((l, i) => (
            <div key={l.n} style={{ borderTop: `4px solid ${i === 2 ? 'var(--decision)' : 'var(--ink)'}`, paddingTop: 14 }}>
              <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-.02em' }}>{l.n}</div>
              <div className="mono" style={{ fontSize: 17, marginTop: 8, color: '#3D3C38' }}>{mill(l.ing)} · {n(l.u)} u. · precio {l.precio}</div>
              {i === 2 && <div className="lbl" style={{ marginTop: 6, color: 'var(--decision)' }}>la línea que más factura</div>}
              {i === 1 && <div className="lbl" style={{ marginTop: 6 }}>la de más unidades</div>}
              {i === 0 && <div className="lbl" style={{ marginTop: 6 }}>cubría solo el 54% de su demanda</div>}
            </div>
          ))}
        </div>
      </Box>
      <Box x={120} y={560} w={520} className="rv" d={2}>
        <div className="lbl" style={upper}>Dónde opera</div>
        <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', rowGap: 14, marginTop: 16, fontSize: 20, lineHeight: 1.35 }}>
          <span className="mono muted">2025</span><span><b>Japón y Corea</b> · 2 fábricas HighTechnology en Japón</span>
          <span className="mono hl">2030</span><span><b>Japón y Corea + USA y Canadá</b> · 4 HighTechnology (2 en Japón, 2 en USA)</span>
        </div>
        <div className="lbl" style={{ marginTop: 18 }}>Sector: 5 compañías (Alfa, Beta, Delta, Gama, Omega) que arrancan con el mismo valor: 3.139 puntos.</div>
      </Box>
      <Box x={700} y={560} w={520} className="rv" d={3}>
        <div className="lbl" style={upper}>A quién le vende · segmentos</div>
        <SegBar label="Japón y Corea" s={segmentos.japon} />
        <SegBar label="USA y Canadá (Ahorradores derivado)" s={segmentos.usa} />
        <div style={{ display: 'flex', gap: 18, marginTop: 12 }} className="lbl">
          <span><span style={{ color: '#2F5BFF' }}>■</span> Innovadores</span><span><span style={{ color: '#B9B3A6' }}>■</span> Ahorradores</span><span><span style={{ color: '#0E1424' }}>■</span> Conservadores</span>
        </div>
        <div style={{ fontSize: 18, marginTop: 12, lineHeight: 1.4 }}>Prioridad <b className="mono">{segmentos.prioridad}</b>: más peso a quienes valoran marca y tecnología.</div>
      </Box>
      <Box x={1280} y={560} w={520} className="rv" d={4}>
        <div className="lbl" style={upper}>Cómo genera valor</div>
        <div style={{ fontSize: 20, lineHeight: 1.42, marginTop: 16 }}>Vender con precio respaldado por la marca, en segmentos poco sensibles al precio, con plantas llenas y deuda controlada.</div>
        <div className="mono" style={{ fontSize: 15, marginTop: 16, lineHeight: 1.7, color: '#3D3C38' }}>
          Valor de la compañía = Resultados 41% · Participación 13% · Marca 13% · Innovación 13% · Endeudamiento 10% · Tecnología 10%
        </div>
        <div className="lbl" style={{ marginTop: 10 }}>Meta del manual: +8% de valor por período.</div>
      </Box>
    </>
  );
}

/* 5 · Tres niveles de estrategia */
export function Estrategia() {
  const ansoff: [string, string, string][] = [
    ['2026', 'Penetración', 'rentabilizar Japón con los mismos productos'],
    ['2027', 'Desarrollo de mercado', 'USA y Canadá, con fábrica propia'],
    ['2028', 'Consolidación', 'mismo gasto, mejor repartido'],
    ['2029', 'Rentabilidad', 'precio y eficiencia'],
    ['2030', 'Ampliación de capacidad', 'segunda planta en USA, con fondos propios'],
  ];
  const func: [string, string][] = [
    ['Marketing', 'Priorizar Innovadores y Conservadores (7/6/8), sostener la marca más alta y mover la promoción a donde todavía rinde.'],
    ['Producción', 'Plantas HighTechnology, producir donde se vende, cargar a capacidad y bajar el costo con tecnología.'],
    ['Finanzas', 'Deuda baja, préstamo a largo plazo solo para invertir, retener utilidades y nunca Crédito Extraordinario.'],
  ];
  return (
    <>
      <Eyebrow acc="Acto 1" rest="Estrategia" />
      <Source>Diagnóstico §3 · Planes 1–5 · lectura de crecimiento con la matriz de Ansoff (propia)</Source>
      <Title w={1600}>Tres niveles de estrategia: <span className="sub">qué ventaja buscamos, cómo crecemos y cómo lo ejecuta cada área.</span></Title>
      <Box x={120} y={330} w={500} className="rv" d={1} style={{ borderTop: '4px solid var(--cyan)', paddingTop: 18 }}>
        <div className="mono" style={{ fontSize: 15, color: 'var(--cyan)', ...upper }}>1 · Competitiva (Porter)</div>
        <div className="big" style={{ fontSize: 58, marginTop: 14 }}>Diferenciación</div>
        <div style={{ fontSize: 20, lineHeight: 1.45, marginTop: 16, color: '#C8CCD6' }}>Marca, tecnología e innovación por encima del rival, con precio cerca de la referencia.</div>
        <div style={{ fontSize: 18, lineHeight: 1.45, marginTop: 14, color: '#8C93A6' }}>No competir por costo contra Delta (mejor margen del sector) ni por escala contra Beta (2,6 veces nuestras unidades).</div>
      </Box>
      <Box x={680} y={330} w={540} className="rv" d={2} style={{ borderTop: '4px solid var(--decision)', paddingTop: 18 }}>
        <div className="mono" style={{ fontSize: 15, color: 'var(--decision)', ...upper }}>2 · Desarrollo y crecimiento</div>
        {ansoff.map(([y, h, x]) => (
          <div key={y} style={{ display: 'grid', gridTemplateColumns: '70px 1fr', borderBottom: '1px solid rgba(243,240,232,.12)', padding: '10px 0' }}>
            <span className="mono" style={{ fontSize: 16, color: '#8C93A6' }}>{y}</span>
            <span style={{ fontSize: 19 }}><b>{h}</b> <span style={{ color: '#B9BECB' }}>· {x}</span></span>
          </div>
        ))}
        <div style={{ fontSize: 16, marginTop: 12, color: '#8C93A6', lineHeight: 1.4 }}>Crecimiento orgánico: mismos tres productos, plantas propias, sin adquisiciones.</div>
      </Box>
      <Box x={1280} y={330} w={520} className="rv" d={3} style={{ borderTop: '4px solid var(--omega-d)', paddingTop: 18 }}>
        <div className="mono" style={{ fontSize: 15, color: 'var(--omega-d)', ...upper }}>3 · Funcionales</div>
        {func.map(([k, v]) => (
          <div key={k} style={{ marginTop: 16 }}>
            <div style={{ fontSize: 22, fontWeight: 600 }}>{k}</div>
            <div style={{ fontSize: 18, lineHeight: 1.42, marginTop: 4, color: '#C8CCD6' }}>{v}</div>
          </div>
        ))}
      </Box>
      <Box x={120} y={920} w={1680} className="rv lbl" d={5} style={{ fontSize: 16 }}>
        La competitiva define <b style={{ color: '#F3F0E8' }}>cómo</b> ganamos; la de desarrollo, <b style={{ color: '#F3F0E8' }}>dónde y con qué</b> crecemos; las funcionales, <b style={{ color: '#F3F0E8' }}>qué hace cada área</b> para lograrlo.
      </Box>
    </>
  );
}
