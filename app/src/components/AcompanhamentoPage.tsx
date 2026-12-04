import type { CSSProperties } from 'react'
import type { Dashboard } from '../lib/useDashboard'
import {
  contentRows,
  aquisicaoRows,
  aqFaixaCols,
  acompLineCfg,
  aqLineCfg,
  seguidoresRows,
  ACOMP_METRIC_OPTIONS,
  AQ_METRIC_OPTIONS,
  type ContentRow,
  type AquisicaoRow,
  type SeguidorRow,
} from '../lib/acomp'
import { ddmm, addDays } from '../lib/dates'
import ChartCanvas from './ChartCanvas'

const eyebrow: CSSProperties = { fontSize: 11, letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--text-muted)' }
const th: CSSProperties = { fontSize: 10, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600, verticalAlign: 'bottom', lineHeight: 1.3 }
const sectionTitle: CSSProperties = { fontFamily: 'var(--font-sans)', fontWeight: 600, letterSpacing: '-0.01em', fontSize: 22, color: 'var(--text-strong)' }
const selectStyle: CSSProperties = { height: 34, padding: '0 12px', minWidth: 210 }

function LabelCell({ r, onToggle }: { r: ContentRow | AquisicaoRow | SeguidorRow; onToggle: (key: string) => void }) {
  if (r.hasChildren) {
    return (
      <button
        onClick={() => onToggle(r.key)}
        style={{ cursor: 'pointer', background: 'transparent', border: 'none', padding: 0, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--text-strong)', display: 'inline-flex', alignItems: 'center', gap: 7, marginLeft: r.indent }}
      >
        <span style={{ color: '#771520', fontSize: 10, width: 10 }}>{r.caret}</span>
        {r.label}
      </button>
    )
  }
  return <span style={{ display: 'inline-block', marginLeft: r.indent, paddingLeft: 17, color: 'var(--text-body)' }}>{r.label}</span>
}

export default function AcompanhamentoPage({ dash }: { dash: Dashboard }) {
  const { model: M, state: S, setState } = dash
  const cRows = contentRows(M, S)
  const aRows = aquisicaoRows(M, S)
  const acompLine = acompLineCfg(M, S)
  const aq = aqLineCfg(M, S, (w) => setState({ aqWeek: w }))
  const faixaCols = aqFaixaCols(M, S)
  const aqMetricOptions = AQ_METRIC_OPTIONS.filter((o) => !/^fx_(AB|U)$/.test(o.value) || faixaCols.some((c) => 'fx_' + c.key === o.value))
  const sRows = seguidoresRows(S)
  const toggleCt = (key: string): void => setState((s) => ({ ctExpanded: { ...(s.ctExpanded || {}), [key]: !(s.ctExpanded && s.ctExpanded[key]) } }))
  const toggleAq = (key: string): void => setState((s) => ({ aqExpanded: { ...(s.aqExpanded || {}), [key]: !(s.aqExpanded && s.aqExpanded[key]) } }))
  const toggleSeg = (key: string): void => setState((s) => ({ segExpanded: { ...(s.segExpanded || {}), [key]: !(s.segExpanded && s.segExpanded[key]) } }))
  const tdLabel: CSSProperties = { textAlign: 'left', padding: '10px 5px 10px 4px', fontSize: 13, color: 'var(--text-strong)', whiteSpace: 'nowrap' }
  const tdNum: CSSProperties = { textAlign: 'right', padding: '10px 5px', fontSize: 12, color: 'var(--text-strong)' }

  return (
    <div>
      {/* CONTEÚDO */}
      <div style={{ margin: '0 0 16px' }}>
        <div style={sectionTitle}>Conteúdo</div>
      </div>
      <div className="b-card" style={{ padding: '20px 22px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
          <div style={eyebrow}>Por dia de publicação</div>
          <select className="b-select" value={S.acompMetric} onChange={(e) => setState({ acompMetric: e.target.value })} style={selectStyle}>
            {ACOMP_METRIC_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div style={{ height: 190, position: 'relative' }}>{acompLine && <ChartCanvas id="acomp-line" config={acompLine} />}</div>
      </div>
      <div className="b-card" style={{ padding: '20px 22px', marginBottom: 30 }}>
        <div style={{ overflowX: 'auto', margin: '0 -4px' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 640 }}>
            <thead>
              <tr style={{ textAlign: 'right' }}>
                <th style={{ ...th, textAlign: 'left', padding: '0 10px 10px 4px' }}>Período</th>
                <th style={{ ...th, padding: '0 10px 10px' }}>Reels · alcance méd.</th>
                <th style={{ ...th, padding: '0 10px 10px' }}>Reels · plays méd.</th>
                <th style={{ ...th, padding: '0 10px 10px' }}>Carrossel · salv. méd.</th>
                <th style={{ ...th, textAlign: 'right', padding: '0 4px 10px 10px' }}>Carrossel · compart. méd.</th>
              </tr>
            </thead>
            <tbody>
              {cRows.map((r) => (
                <tr key={r.key} style={{ textAlign: 'right', borderTop: '1px solid var(--border-soft)' }}>
                  <td style={{ ...tdLabel, padding: '10px 10px 10px 4px', fontSize: 13 }}>
                    <LabelCell r={r} onToggle={toggleCt} />
                  </td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '10px 10px', fontSize: 12.5, fontWeight: 600, color: '#771520' }}>{r.reelsReach}</td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '10px 10px', fontSize: 12.5 }}>{r.reelsPlays}</td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '10px 10px', fontSize: 12.5 }}>{r.carrSave}</td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '10px 4px 10px 10px', fontSize: 12.5 }}>{r.carrShare}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AQUISIÇÃO */}
      <div style={{ margin: '0 0 16px' }}>
        <div style={sectionTitle}>Aquisição</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 5 }}>Clique no mês para abrir as semanas, e na semana para abrir os dias.</div>
      </div>
      <div className="b-card" style={{ padding: '20px 22px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {S.aqWeek && (
              <button
                onClick={() => setState({ aqWeek: null })}
                style={{ height: 28, padding: '0 10px', fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, cursor: 'pointer', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'transparent', color: '#771520' }}
              >
                ← semanas
              </button>
            )}
            <div style={eyebrow}>{S.aqWeek ? 'Semana ' + ddmm(S.aqWeek) + '–' + ddmm(addDays(S.aqWeek, 6)) + ' · por dia' : 'Por semana · clique em uma semana para ver os dias'}</div>
          </div>
          <select className="b-select" value={S.aqMetric} onChange={(e) => setState({ aqMetric: e.target.value })} style={selectStyle}>
            {aqMetricOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div style={{ height: 190, position: 'relative' }}>{aq.cfg && <ChartCanvas id="aq-line" config={aq.cfg} />}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 10, letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: 4 }}>Fonte</span>
        {[['all', 'Todos'], ['meta', 'Meta'], ['respondi', 'Respondi']].map(([k, label]) => {
          const on = (S.aqSrc || 'all') === k
          return (
            <button
              key={k}
              onClick={() => setState({ aqSrc: k })}
              style={{ height: 30, padding: '0 14px', fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, cursor: 'pointer', borderRadius: 999, border: `1px solid ${on ? '#771520' : 'var(--border-strong)'}`, background: on ? '#771520' : 'transparent', color: on ? '#fff' : 'var(--text-muted)' }}
            >
              {label}
            </button>
          )
        })}
      </div>
      <div className="b-card" style={{ padding: '20px 22px' }}>
        <div style={{ overflowX: 'auto', margin: '0 -4px' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', tableLayout: 'fixed', minWidth: 980 }}>
            <thead>
              <tr style={{ textAlign: 'right' }}>
                <th style={{ ...th, textAlign: 'left', width: 172, padding: '0 6px 10px 4px' }}>Período</th>
                <th style={{ ...th, padding: '0 5px 10px' }}>Leads gerados</th>
                <th className="tt" data-tip='Qualificado (MQL) = faturamento declarado ≥ R$ 15 mil/mês e área de atuação diferente de "outro". Leads de Médica, Biomédica Esteta, Dentista, HOF, Micropigmentadora/Designer de Sobrancelhas, Fisioterapeuta Dermatofuncional e Dermatologista contam mesmo quando a área é "outro".' style={{ ...th, padding: '0 5px 10px', cursor: 'help', overflowWrap: 'anywhere' }}>Leads qualificados</th>
                <th style={{ ...th, padding: '0 5px 10px' }}>Custo/lead qualif.</th>
                <th style={{ ...th, textAlign: 'right', padding: '0 5px 10px' }}>% MQL</th>
                <th className="tt" data-tip="Leads marcados em laranja na planilha (em análise do comercial para agendamento)." style={{ ...th, textAlign: 'right', padding: '0 5px 10px', cursor: 'help' }}>Análise comercial</th>
                {faixaCols.map((fc) => (
                  <th key={fc.key} className="tt" data-tip={fc.tip} style={{ ...th, textAlign: 'right', padding: '0 5px 10px', cursor: 'help', overflowWrap: 'anywhere', hyphens: 'auto' }}>{fc.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {aRows.map((r) => (
                <tr key={r.key} style={{ textAlign: 'right', borderTop: '1px solid var(--border-soft)' }}>
                  <td style={tdLabel}>
                    <LabelCell r={r} onToggle={toggleAq} />
                  </td>
                  <td data-keepcase="1" style={tdNum}>{r.leads}</td>
                  <td data-keepcase="1" style={{ ...tdNum, fontWeight: 600, color: '#771520' }}>{r.qual}</td>
                  <td data-keepcase="1" style={{ ...tdNum, whiteSpace: 'nowrap' }}>{r.custo}</td>
                  <td data-keepcase="1" style={{ ...tdNum, fontWeight: 600, color: '#771520' }}>{r.pct}</td>
                  <td data-keepcase="1" style={tdNum}>{r.ag}</td>
                  {r.fx.map((x, i) => (
                    <td key={i} data-keepcase="1" style={tdNum}>{x.v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SEGUIDORES QUALIFICADOS */}
      <div style={{ margin: '30px 0 16px' }}>
        <div style={sectionTitle}>Seguidores qualificados</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 5, lineHeight: 1.5 }}>
          Classificação da base por @ + biografia (profissão dentro do ICP). Dado extraído manualmente — outubro 01–31/10, novembro 01–29/11.
          Clique no mês para abrir as semanas, e na semana para abrir os dias.
        </div>
      </div>
      <div className="b-card" style={{ padding: '20px 22px', marginBottom: 16 }}>
        <div style={{ overflowX: 'auto', margin: '0 -4px' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 520 }}>
            <thead>
              <tr style={{ textAlign: 'right' }}>
                <th style={{ ...th, textAlign: 'left', padding: '0 6px 10px' }}>Período</th>
                <th style={{ ...th, padding: '0 6px 10px' }}>Novos seguidores</th>
                <th style={{ ...th, padding: '0 6px 10px' }}>Qualif.</th>
                <th style={{ ...th, padding: '0 6px 10px' }}>% Qualif.</th>
                <th style={{ ...th, padding: '0 6px 10px' }}>% Estética</th>
                <th style={{ ...th, padding: '0 6px 10px' }}>% Não qualif.</th>
                <th style={{ ...th, padding: '0 6px 10px' }}>% Sem id.</th>
              </tr>
            </thead>
            <tbody>
              {sRows.map((r) => (
                <tr key={r.key} style={{ textAlign: 'right', borderTop: '1px solid var(--border-soft)' }}>
                  <td style={{ ...tdLabel, padding: '9px 6px 9px 4px', fontSize: 12.5 }}>
                    <LabelCell r={r} onToggle={toggleSeg} />
                  </td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '9px 6px' }}>{r.tot}</td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '9px 6px', fontWeight: 600, color: '#771520' }}>{r.qual}</td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '9px 6px', fontWeight: 600, color: '#771520' }}>{r.pQ}</td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '9px 6px', color: 'var(--text-muted)' }}>{r.pE}</td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '9px 6px', color: 'var(--text-muted)' }}>{r.pNq}</td>
                  <td data-keepcase="1" style={{ ...tdNum, padding: '9px 6px', color: 'var(--text-muted)' }}>{r.pS}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5 }}>
          * Novembro até 29/11 (último dia da exportação de seguidores). "Qualificada" = profissão do ICP identificada por @ + bio (não é o MQL do funil, que exige também
          faturamento ≥ R$ 15 mil). "Estética" = do ramo, não qualificada específica. "Não qualif." = profissão fora do nicho. "Sem id." = sem
          sinal de profissão.
        </div>
      </div>
    </div>
  )
}
