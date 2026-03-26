import { useState } from 'react';
import { Link } from 'react-router-dom';
import { competitors, briefs, talkingPoints, riskFlags, guidanceScorecard, annualData, financials, concallAnalysis } from '../data/seed';

const steps = ['Review Data', 'Configure', 'Generate', 'View Brief'];

const allSections = [
  'Peer Comparison Table', 'Competitor Highlights', 'Concall Analysis Summary',
  'Guidance Tracker', 'Annual Guidance Scorecard', 'Next-FY Forward Guidance',
  'Analyst Question Trends', 'Narrative Shifts', 'Annual Theme Evolution',
  'Annual Competitive Trajectory', 'Suggested Talking Points', 'Risk Flags & Watch Items',
  'Source References',
];

function GenerateWizard() {
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [sections, setSections] = useState(allSections.map(() => true));

  const progressSteps = [
    'Gathering financial data (quarterly + annual)...',
    'Analyzing concall transcripts...',
    'Comparing peer metrics (quarterly + YoY)...',
    'Tracking quarterly guidance changes...',
    'Scoring annual guidance delivery...',
    'Extracting next-FY forward guidance...',
    'Identifying analyst trends...',
    'Analyzing annual theme evolution...',
    'Assessing competitive trajectories...',
    'Generating talking points (expanded)...',
    'Compiling final brief...',
  ];

  function handleGenerate() {
    setGenerating(true);
    let p = 0;
    const interval = setInterval(() => {
      p++;
      setProgress(p);
      if (p >= progressSteps.length) {
        clearInterval(interval);
        setTimeout(() => { setDone(true); setGenerating(false); }, 500);
      }
    }, 800);
  }

  return (
    <div>
      {/* Step indicators */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {steps.map((s, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ width: '100%', height: 3, borderRadius: 2, background: i <= step ? 'var(--accent)' : 'var(--border-default)', transition: 'background 0.3s' }} />
            <span style={{ fontSize: 11, fontWeight: i === step ? 600 : 400, color: i <= step ? 'var(--accent)' : 'var(--text-tertiary)' }}>{s}</span>
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="animate-in">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 8 }}>Review Data Completeness</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>Ensure all competitor data is uploaded before generating the brief.</p>
          <div className="card mb-24">
            <table className="data-table">
              <thead><tr><th style={{ paddingLeft: 16 }}>Competitor</th><th className="center">Concall</th><th className="center">Financials</th><th className="center">Annual Report</th><th className="center">Status</th></tr></thead>
              <tbody>
                {competitors.map(c => (
                  <tr key={c.id}>
                    <td style={{ paddingLeft: 16 }}><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><div className="avatar avatar-sm" style={{ background: c.colorGradient }}>{c.initial}</div><span style={{ fontWeight: 600 }}>{c.name}</span></div></td>
                    <td className="center"><span className="badge badge-met" style={{ fontSize: 10 }}>Ready</span></td>
                    <td className="center"><span className="badge badge-met" style={{ fontSize: 10 }}>Ready</span></td>
                    <td className="center"><span className="badge badge-met" style={{ fontSize: 10 }}>Ready</span></td>
                    <td className="center"><span className="badge badge-beat" style={{ fontSize: 10 }}>Complete</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="btn btn-primary" onClick={() => setStep(1)}>Continue &rarr;</button>
        </div>
      )}

      {step === 1 && (
        <div className="animate-in">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 8 }}>Configure Brief</h2>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <div style={{ background: 'var(--accent-bg-strong)', border: '1px solid var(--accent-dim)', borderRadius: 'var(--radius-md)', padding: '8px 14px', fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>Q4 FY26 &bull; Annual + Q4</div>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 20 }}>13 sections (9 standard + 4 annual-specific)</p>

          <div className="card mb-24" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, marginBottom: 12 }}>Sections to include:</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {allSections.map((s, i) => (
                <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, cursor: 'pointer', color: sections[i] ? 'var(--text-primary)' : 'var(--text-tertiary)' }}>
                  <input type="checkbox" checked={sections[i]} onChange={() => setSections(prev => prev.map((v, j) => j === i ? !v : v))} style={{ accentColor: 'var(--accent)' }} />
                  {s}
                  {['Annual Guidance Scorecard', 'Next-FY Forward Guidance', 'Annual Theme Evolution', 'Annual Competitive Trajectory'].includes(s) && (
                    <span style={{ fontSize: 9, background: 'var(--accent-bg-strong)', color: 'var(--accent)', padding: '1px 5px', borderRadius: 3, fontWeight: 600 }}>ANNUAL</span>
                  )}
                </label>
              ))}
            </div>
          </div>

          <div className="card mb-24" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>Focus areas <span style={{ fontWeight: 400, color: 'var(--text-tertiary)' }}>(optional)</span></div>
            <textarea placeholder="e.g., Focus on Tier-2 expansion and margin trajectory" style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', padding: 12, fontSize: 13, fontFamily: 'var(--font-body)', resize: 'vertical', minHeight: 60 }} />
            <div style={{ fontWeight: 600, marginBottom: 8, marginTop: 16 }}>Smartworks context <span style={{ fontWeight: 400, color: 'var(--text-tertiary)' }}>(optional)</span></div>
            <textarea placeholder="e.g., We're announcing 85% occupancy and 5 new centers" style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', padding: 12, fontSize: 13, fontFamily: 'var(--font-body)', resize: 'vertical', minHeight: 60 }} />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-secondary" onClick={() => setStep(0)}>&larr; Back</button>
            <button className="btn btn-primary" onClick={() => { setStep(2); handleGenerate(); }}>Generate Annual + Q4 Brief</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-in" style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 8 }}>{done ? 'Brief Generated' : 'Generating Brief...'}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>{done ? 'Your Annual + Q4 FY26 Prep Brief is ready.' : 'Usually takes 4-5 minutes for annual briefs.'}</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left', marginBottom: 32 }}>
            {progressSteps.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: i <= progress - 1 ? 1 : 0.3, transition: 'opacity 0.3s' }}>
                {i < progress ? (
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="var(--success)"><circle cx="8" cy="8" r="8"/><path d="M4.5 8.5l2 2 5-5" stroke="var(--bg-root)" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
                ) : i === progress && generating ? (
                  <svg width="18" height="18" viewBox="0 0 16 16" style={{ animation: 'spin 1s linear infinite' }}><circle cx="8" cy="8" r="6" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="28" strokeDashoffset="8"/></svg>
                ) : (
                  <div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid var(--border-default)' }} />
                )}
                <span style={{ fontSize: 13, color: i < progress ? 'var(--text-primary)' : 'var(--text-tertiary)' }}>{s}</span>
              </div>
            ))}
          </div>

          {done && (
            <button className="btn btn-primary" onClick={() => setStep(3)}>
              View Brief &rarr;
            </button>
          )}
        </div>
      )}

      {step === 3 && <BriefContent />}
    </div>
  );
}

function BriefContent() {
  return (
    <div className="animate-in">
      <div className="flex-between mb-24">
        <div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>Q4 FY26 Annual + Q4 Earnings Prep Brief</h2>
            <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 4, background: 'var(--accent-bg-strong)', color: 'var(--accent)', textTransform: 'uppercase' }}>Annual + Q4</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Generated May 6, 2026 at 2:34 PM &bull; 3 competitors &bull; 13 sections</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary">Export PDF</button>
          <button className="btn btn-secondary">Export DOCX</button>
        </div>
      </div>

      {/* Section: Peer Comparison */}
      <Section title="1. Peer Comparison Table" id="s1">
        <div className="card" style={{ overflow: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr><th style={{ paddingLeft: 16 }}>Company</th><th className="right">Revenue (FY26)</th><th className="right">YoY%</th><th className="right">Occupancy</th><th className="right">ARPU</th><th className="right">EBITDA Margin</th><th className="right">Centers</th><th className="right">Net Profit</th></tr>
            </thead>
            <tbody>
              {[{ id: 'smartworks', name: 'Smartworks', highlight: true }, ...competitors.map(c => ({ ...c, highlight: false }))].map(c => {
                const a = annualData[c.id]?.fy26;
                const f = financials[c.id];
                const prevRev = annualData[c.id]?.fy25?.revenue;
                const yoy = prevRev ? (((a?.revenue - prevRev) / prevRev) * 100).toFixed(1) : null;
                return (
                  <tr key={c.id} style={c.highlight ? { background: 'var(--accent-bg)' } : {}}>
                    <td style={{ paddingLeft: 16, fontWeight: 600, color: c.highlight ? 'var(--accent)' : 'var(--text-primary)' }}>{c.name}</td>
                    <td className="right mono" style={{ fontWeight: 600 }}>{a ? `\u20B9${a.revenue.toLocaleString('en-IN')} Cr` : '\u2014'}</td>
                    <td className="right mono" style={{ color: yoy > 0 ? 'var(--success)' : 'var(--error)' }}>{yoy ? `+${yoy}%` : '\u2014'}</td>
                    <td className="right mono">{f?.occupancy[7]}%</td>
                    <td className="right mono">{'\u20B9'}{f?.arpu[7]?.toLocaleString('en-IN')}</td>
                    <td className="right mono">{a?.ebitdaMargin}%</td>
                    <td className="right mono">{f?.centers[7]}</td>
                    <td className="right mono" style={{ color: a?.netProfit >= 0 ? 'var(--success)' : 'var(--error)' }}>{a ? `\u20B9${a.netProfit} Cr` : '\u2014'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Talking Points */}
      <Section title="11. Suggested Talking Points" id="s11">
        {talkingPoints.map((cat, ci) => (
          <div key={ci} style={{ marginBottom: 20 }}>
            <h4 style={{ fontSize: 14, fontWeight: 600, color: cat.category.includes('Risk') ? 'var(--error)' : cat.category.includes('Question') ? 'var(--warning)' : 'var(--success)', marginBottom: 10 }}>{cat.category}</h4>
            {cat.points.map((p, pi) => (
              <div key={pi} className="card" style={{ padding: 16, marginBottom: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.6, marginBottom: p.data ? 8 : 0 }}>{p.text}</div>
                {p.data && <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic' }}>Data: {p.data}</div>}
              </div>
            ))}
          </div>
        ))}
      </Section>

      {/* Risk Flags */}
      <Section title="12. Risk Flags & Watch Items" id="s12">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {riskFlags.map((r, i) => {
            const comp = competitors.find(c => c.id === r.competitor);
            return (
              <div key={i} className="card" style={{ padding: 16, borderLeft: `3px solid ${r.severity === 'notable' ? 'var(--warning)' : 'var(--info)'}` }}>
                <div className="flex-between" style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="avatar" style={{ width: 24, height: 24, borderRadius: 4, fontSize: 10, background: comp?.colorGradient }}>{comp?.initial}</div>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{r.title}</span>
                  </div>
                  <span className={`badge badge-${r.severity === 'notable' ? 'changed' : 'met'}`} style={{ fontSize: 10 }}>{r.severity}</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 6 }}>{r.description}</div>
                <div style={{ fontSize: 12, color: 'var(--text-primary)', fontWeight: 500 }}>{r.implication}</div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, id, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ marginBottom: 28 }} id={id}>
      <div className="flex-between" style={{ cursor: 'pointer', marginBottom: 12 }} onClick={() => setOpen(!open)}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600 }}>{title}</h3>
        <span style={{ color: 'var(--text-tertiary)', fontSize: 18, transition: 'transform 0.2s', transform: open ? 'rotate(0)' : 'rotate(-90deg)' }}>{'\u25BE'}</span>
      </div>
      {open && children}
    </div>
  );
}

export default function PrepBrief() {
  const [tab, setTab] = useState('generate');

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Prep Brief</h1>
          <p className="page-subtitle">Generate and manage earnings call preparation documents</p>
        </div>
      </div>

      <div className="tabs">
        <div className={`tab ${tab === 'generate' ? 'active' : ''}`} onClick={() => setTab('generate')}>Generate New</div>
        <div className={`tab ${tab === 'archive' ? 'active' : ''}`} onClick={() => setTab('archive')}>Archive <span style={{ marginLeft: 4, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-tertiary)' }}>{briefs.length}</span></div>
      </div>

      {tab === 'generate' && <GenerateWizard />}
      {tab === 'archive' && (
        <div className="card">
          <table className="data-table">
            <thead>
              <tr><th style={{ paddingLeft: 16 }}>Quarter</th><th>Type</th><th>Generated</th><th>Competitors</th><th className="center">Sections</th><th></th></tr>
            </thead>
            <tbody>
              {briefs.map(b => (
                <tr key={b.id}>
                  <td style={{ paddingLeft: 16, fontWeight: 600 }}>{b.quarter}</td>
                  <td><span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 4, background: b.type === 'annual' ? 'var(--accent-bg-strong)' : 'var(--info-bg)', color: b.type === 'annual' ? 'var(--accent)' : 'var(--info)', textTransform: 'uppercase' }}>{b.type}</span></td>
                  <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{b.generatedDate}</td>
                  <td style={{ fontSize: 12 }}>{b.competitors.map(id => competitors.find(c => c.id === id)?.name).join(', ')}</td>
                  <td className="center mono">{b.sections}</td>
                  <td><Link to={`/brief/${b.id}`} className="btn btn-ghost btn-sm">View &rarr;</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
