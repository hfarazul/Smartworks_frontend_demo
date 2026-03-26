import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { competitors, financials, annualData, quarters, concallAnalysis, guidanceScorecard, shareholding, getCompetitor } from '../data/seed';

function FinancialsTab({ id }) {
  const [mode, setMode] = useState('quarterly');
  const f = financials[id];
  const annual = annualData[id];
  if (!f) return <div className="empty-state"><p>No financial data available.</p></div>;

  const metrics = [
    { label: 'Revenue', key: 'revenue', fmt: v => `\u20B9${v} Cr` },
    { label: 'EBITDA', key: 'ebitda', fmt: v => `\u20B9${v} Cr` },
    { label: 'EBITDA Margin', key: 'ebitdaMargin', fmt: v => `${v}%` },
    { label: 'Net Profit', key: 'netProfit', fmt: v => `\u20B9${v} Cr` },
    { label: 'Occupancy', key: 'occupancy', fmt: v => `${v}%` },
    { label: 'ARPU', key: 'arpu', fmt: v => `\u20B9${v.toLocaleString('en-IN')}` },
    { label: 'Centers', key: 'centers', fmt: v => v },
    { label: 'Cities', key: 'cities', fmt: v => v },
    { label: 'Capex', key: 'capex', fmt: v => `\u20B9${v} Cr` },
  ];

  return (
    <div>
      <div className="flex-between mb-16">
        <div className="toggle-group">
          <div className={`toggle-item ${mode === 'quarterly' ? 'active' : ''}`} onClick={() => setMode('quarterly')}>Quarterly</div>
          <div className={`toggle-item ${mode === 'annual' ? 'active' : ''}`} onClick={() => setMode('annual')}>Annual</div>
        </div>
      </div>
      {mode === 'quarterly' ? (
        <div className="card" style={{ overflow: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 16, position: 'sticky', left: 0, background: 'var(--bg-surface)' }}>Metric</th>
                {quarters.map(q => <th key={q} className="right">{q}</th>)}
              </tr>
            </thead>
            <tbody>
              {metrics.map(m => (
                <tr key={m.key}>
                  <td style={{ paddingLeft: 16, fontWeight: 500, position: 'sticky', left: 0, background: 'var(--bg-card)' }}>{m.label}</td>
                  {f[m.key].map((v, i) => {
                    const prev = i > 0 ? f[m.key][i-1] : null;
                    const improved = prev !== null && v > prev;
                    const declined = prev !== null && v < prev;
                    return (
                      <td key={i} className="right mono" style={{ color: m.key === 'netProfit' && v < 0 ? 'var(--error)' : improved ? 'var(--success)' : declined ? 'var(--error)' : 'var(--text-primary)' }}>
                        {m.fmt(v)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card" style={{ overflow: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 16 }}>Metric</th>
                <th className="right">FY25</th>
                <th className="right">FY26</th>
                <th className="right">YoY Change</th>
              </tr>
            </thead>
            <tbody>
              {annual && ['revenue','ebitda','ebitdaMargin','netProfit','debt','cash','capex'].map(key => {
                const fy25 = annual.fy25[key];
                const fy26 = annual.fy26[key];
                const change = fy25 ? (((fy26 - fy25) / Math.abs(fy25)) * 100).toFixed(1) : null;
                const labels = { revenue: 'Revenue', ebitda: 'EBITDA', ebitdaMargin: 'EBITDA Margin', netProfit: 'Net Profit', debt: 'Total Debt', cash: 'Cash', capex: 'Capex' };
                const fmt = key === 'ebitdaMargin' ? v => `${v}%` : v => `\u20B9${v} Cr`;
                return (
                  <tr key={key}>
                    <td style={{ paddingLeft: 16, fontWeight: 500 }}>{labels[key]}</td>
                    <td className="right mono">{fmt(fy25)}</td>
                    <td className="right mono" style={{ fontWeight: 600 }}>{fmt(fy26)}</td>
                    <td className="right mono" style={{ color: change > 0 ? (key === 'debt' ? 'var(--error)' : 'var(--success)') : change < 0 ? (key === 'debt' ? 'var(--success)' : 'var(--error)') : 'var(--text-secondary)' }}>
                      {change !== null ? `${change > 0 ? '+' : ''}${change}%` : '\u2014'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {/* Shareholding */}
      {shareholding[id] && (
        <div style={{ marginTop: 24 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Shareholding Pattern</h3>
          <div className="card">
            <table className="data-table">
              <thead><tr><th style={{ paddingLeft: 16 }}>Category</th><th className="right">Q3 FY26</th><th className="right">Q4 FY26</th><th className="right">Change</th></tr></thead>
              <tbody>
                {Object.entries(shareholding[id]).map(([key, [q3, q4]]) => (
                  <tr key={key}>
                    <td style={{ paddingLeft: 16, fontWeight: 500, textTransform: 'uppercase', fontSize: 12, letterSpacing: 0.5 }}>{key}</td>
                    <td className="right mono">{q3}%</td>
                    <td className="right mono" style={{ fontWeight: 600 }}>{q4}%</td>
                    <td className="right mono" style={{ color: (q4-q3) > 0 ? 'var(--success)' : (q4-q3) < 0 ? 'var(--error)' : 'var(--text-secondary)' }}>
                      {(q4-q3) > 0 ? '+' : ''}{(q4-q3).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function ConcallTab({ id }) {
  const data = concallAnalysis[id]?.['Q4 FY26'];
  if (!data) return <div className="empty-state"><h3>No concall data</h3><p>Upload a concall transcript to see analysis.</p></div>;

  return (
    <div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: 1, minWidth: 200, padding: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--text-tertiary)', marginBottom: 8 }}>Overall Tone</div>
          <span className={`badge tone-${data.tone.overall}`} style={{ fontSize: 13, padding: '6px 14px' }}><span className="badge-dot"/>{data.tone.overall.charAt(0).toUpperCase()+data.tone.overall.slice(1)}</span>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 8 }}>QoQ: {data.toneChange.qoq} &bull; YoY: {data.toneChange.yoy}</div>
        </div>
        <div className="card" style={{ flex: 1, minWidth: 200, padding: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--text-tertiary)', marginBottom: 8 }}>Call Details</div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>{data.callDate}</div>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4 }}>{data.duration} &bull; {data.participants}</div>
        </div>
      </div>

      {/* Guidance */}
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Management Guidance</h3>
      <div className="card mb-24" style={{ overflow: 'auto' }}>
        <table className="data-table">
          <thead><tr><th>Topic</th><th>Guidance</th><th style={{ maxWidth: 400 }}>Quote</th><th>Source</th></tr></thead>
          <tbody>
            {data.guidance.map((g, i) => (
              <tr key={i}>
                <td><span className={`badge badge-${g.topic === 'Revenue' ? 'met' : g.topic === 'Expansion' ? 'beat' : g.topic === 'Margins' ? 'changed' : 'pending'}`}>{g.topic}</span></td>
                <td style={{ fontWeight: 500 }}>{g.text}</td>
                <td style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic', maxWidth: 400, lineHeight: 1.5 }}>"{g.quote}"</td>
                <td className="mono" style={{ fontSize: 11 }}>{g.page}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Themes */}
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Strategic Themes</h3>
      <div className="grid-2 mb-24">
        {data.themes.map((t, i) => (
          <div key={i} className="card" style={{ padding: 16 }}>
            <div className="flex-between" style={{ marginBottom: 8 }}>
              <span style={{ fontWeight: 600, fontSize: 13 }}>{t.name}</span>
              <span className={`badge theme-${t.status}`}>{t.status.charAt(0).toUpperCase()+t.status.slice(1)}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: 1.5 }}>"{t.quote}"</div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 8 }}>{t.frequency} mentions</div>
          </div>
        ))}
      </div>

      {/* Analyst Q&A */}
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Analyst Q&A</h3>
      <div className="card mb-24" style={{ overflow: 'auto' }}>
        <table className="data-table">
          <thead><tr><th>Topic</th><th>Analyst</th><th>Question</th><th>Response</th></tr></thead>
          <tbody>
            {data.analystQA.map((qa, i) => (
              <tr key={i}>
                <td><span className={`badge badge-pending`}>{qa.topic}</span></td>
                <td style={{ whiteSpace: 'nowrap' }}><div style={{ fontWeight: 500, fontSize: 12.5 }}>{qa.analyst}</div><div style={{ fontSize: 10.5, color: 'var(--text-tertiary)' }}>{qa.firm}</div></td>
                <td style={{ fontSize: 12.5, lineHeight: 1.5, maxWidth: 300 }}>{qa.question}</td>
                <td style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, maxWidth: 300 }}>{qa.response}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Divergences */}
      {data.divergences.length > 0 && (
        <>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Narrative vs. Metrics</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {data.divergences.map((d, i) => (
              <div key={i} className="callout warning" style={{ borderLeftColor: d.severity === 'notable' ? 'var(--warning)' : 'var(--text-tertiary)' }}>
                <div>
                  <div className="callout-title" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    Claim: "{d.claim}"
                    <span className={`badge badge-${d.severity === 'notable' ? 'changed' : 'pending'}`} style={{ fontSize: 9 }}>{d.severity}</span>
                  </div>
                  <div className="callout-text">{d.actual}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function GuidanceTab({ id }) {
  const items = guidanceScorecard.filter(g => g.competitor === id);
  if (!items.length) return <div className="empty-state"><h3>No guidance data</h3><p>Upload concall transcripts for at least 2 quarters.</p></div>;

  const beat = items.filter(i => i.status === 'beat').length;
  const met = items.filter(i => i.status === 'met').length;
  const missed = items.filter(i => i.status === 'missed').length;

  return (
    <div>
      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        {[['Beat', beat, 'success'], ['Met', met, 'info'], ['Missed', missed, 'error']].map(([label, val, color]) => (
          <div key={label} className="card" style={{ flex: 1, padding: 20, textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 32, fontWeight: 700, color: `var(--${color})` }}>{val}</div>
            <div style={{ fontSize: 12, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginBottom: 12 }}>FY26 Annual Guidance Scorecard</h3>
      <div className="card" style={{ overflow: 'auto' }}>
        <table className="data-table">
          <thead><tr><th style={{ paddingLeft: 16 }}>Topic</th><th>Start-of-FY Guidance</th><th>Full-Year Actual</th><th className="center">Status</th></tr></thead>
          <tbody>
            {items.map((g, i) => (
              <tr key={i}>
                <td style={{ paddingLeft: 16, fontWeight: 500 }}>{g.topic}</td>
                <td className="mono">{g.guidance}</td>
                <td className="mono" style={{ fontWeight: 600 }}>{g.actual}</td>
                <td className="center"><span className={`badge badge-${g.status}`}>{g.status.charAt(0).toUpperCase()+g.status.slice(1)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function CompetitorProfile() {
  const { id } = useParams();
  const [tab, setTab] = useState('financials');
  const comp = competitors.find(c => c.id === id);
  if (!comp) return <div className="page-container"><div className="empty-state"><h3>Competitor not found</h3><Link to="/competitors">Back to list</Link></div></div>;

  const f = financials[id];
  const annual = annualData[id]?.fy26;
  const tabs = [
    { key: 'financials', label: 'Financials' },
    { key: 'concall', label: 'Concall Analysis' },
    { key: 'guidance', label: 'Guidance Tracker' },
  ];

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
        <div className="avatar avatar-lg" style={{ background: comp.colorGradient }}>{comp.initial}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h1 className="page-title" style={{ marginBottom: 0 }}>{comp.fullName}</h1>
            <span className={comp.status === 'listed' ? 'badge-listed' : 'badge-drhp'}>{comp.ticker}</span>
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 8 }}>
            {[
              ['Centers', f?.centers[7]],
              ['Cities', f?.cities[7]],
              ['Revenue', annual ? `\u20B9${annual.revenue.toLocaleString('en-IN')} Cr` : '\u2014'],
              ['Occupancy', f ? `${f.occupancy[7]}%` : '\u2014'],
            ].map(([label, val]) => (
              <div key={label} style={{ fontSize: 12 }}>
                <span style={{ color: 'var(--text-tertiary)' }}>{label}: </span>
                <span style={{ fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
        <Link to="/documents" className="btn btn-secondary">Upload Document</Link>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {tabs.map(t => (
          <div key={t.key} className={`tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>{t.label}</div>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'financials' && <FinancialsTab id={id} />}
      {tab === 'concall' && <ConcallTab id={id} />}
      {tab === 'guidance' && <GuidanceTab id={id} />}
    </div>
  );
}
