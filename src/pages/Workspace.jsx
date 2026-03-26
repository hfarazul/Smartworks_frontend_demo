import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { competitors, financials, annualData, guidanceScorecard, briefs, concallAnalysis } from '../data/seed';
import './workspace.css';

const checklistData = [
  { ...competitors[0], docs: { concall: 'ready', q4Results: 'ready', annualReport: 'ready', auditedResults: 'ready', investorPres: 'ready', shareholding: 'ready' }, analysis: 'ready' },
  { ...competitors[1], docs: { concall: 'ready', q4Results: 'na', annualReport: 'ready', auditedResults: 'ready', investorPres: 'ready', shareholding: 'na' }, analysis: 'partial' },
  { ...competitors[2], docs: { concall: 'ready', q4Results: 'ready', annualReport: 'ready', auditedResults: 'ready', investorPres: 'ready', shareholding: 'ready' }, analysis: 'ready' },
];

function DocStatus({ status, tooltip }) {
  if (status === 'ready') return (
    <span className="doc-status ready" title={tooltip}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3.5 8.5l3 3 6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </span>
  );
  if (status === 'na') return (
    <span className="doc-status na" title="Not applicable">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 8h8"/></svg>
    </span>
  );
  if (status === 'missing') return (
    <span className="doc-status missing" title={tooltip}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3v10M3 8h10"/></svg>
    </span>
  );
  return null;
}

function AnalysisBadge({ status }) {
  const labels = { ready: 'Complete', partial: 'Partial', 'not-started': 'Not Started' };
  return (
    <span className={`analysis-badge ${status}`}>
      <span className="analysis-dot" />
      {labels[status]}
    </span>
  );
}

function ScorecardCard({ comp, items }) {
  const beat = items.filter(i => i.status === 'beat').length;
  const met = items.filter(i => i.status === 'met').length;
  const missed = items.filter(i => i.status === 'missed').length;
  const verdict = missed > met ? 'Mixed' : beat > missed ? 'Strong' : 'Mixed';
  return (
    <div className={`scorecard-card ${comp.id}`}>
      <div className="scorecard-header">
        <span className="scorecard-company">{comp.name}</span>
        <span className={`scorecard-verdict ${verdict.toLowerCase()}`}>{verdict}</span>
      </div>
      <div className="scorecard-bars">
        {items.map((item, i) => (
          <div key={i} className="scorecard-bar-item">
            <div className={`scorecard-bar-segment ${item.status}`} />
            <span className="scorecard-bar-label">{item.topic.split(' ')[0]}</span>
          </div>
        ))}
      </div>
      <div className="scorecard-stats">
        <div className="scorecard-stat"><span className="scorecard-stat-number beat">{beat}</span><span className="scorecard-stat-label">Beat</span></div>
        <div className="scorecard-stat"><span className="scorecard-stat-number met">{met}</span><span className="scorecard-stat-label">Met</span></div>
        <div className="scorecard-stat"><span className="scorecard-stat-number missed">{missed}</span><span className="scorecard-stat-label">Missed</span></div>
      </div>
    </div>
  );
}

export default function Workspace() {
  const [barWidth, setBarWidth] = useState(0);
  useEffect(() => { setTimeout(() => setBarWidth(67), 400); }, []);

  const complete = checklistData.filter(c => c.analysis === 'ready').length;
  const total = checklistData.length;
  const pct = Math.round((complete / total) * 100);

  return (
    <div className="page-container">
      {/* Quarter Header */}
      <div className="animate-in" style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 2, color: 'var(--text-tertiary)' }}>Preparing for</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 600, lineHeight: 1.15, letterSpacing: -0.3, marginTop: 8 }}>
              <span style={{ color: 'var(--accent)' }}>Q4 FY26</span> Earnings Call
              <span className="annual-badge">
                <span className="annual-badge-dot" />
                Annual + Q4
              </span>
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 6 }}>Full-year audited results, Q4 quarterly results, and FY27 forward guidance</p>
          </div>
          <div className="countdown-chip">
            <span className="countdown-number">12</span>
            <span className="countdown-label"><strong>days to go</strong>May 18, 2026</span>
          </div>
        </div>
      </div>

      {/* Readiness Meter */}
      <div className="animate-in delay-1" style={{ marginBottom: 28 }}>
        <div className="card" style={{ padding: '24px 28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>
              Competitor Analysis Readiness — <strong style={{ color: 'var(--text-primary)' }}>{complete} of {total} fully analyzed</strong>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 28, fontWeight: 600, color: 'var(--accent)' }}>{pct}%</div>
          </div>
          <div className="progress-track">
            <div className="progress-fill gold" style={{ width: `${barWidth}%` }} />
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)' }} /> {complete} Complete
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--warning)' }} /> {total - complete} Partial
            </div>
          </div>
        </div>
      </div>

      {/* Competitor Checklist */}
      <div className="animate-in delay-2" style={{ marginBottom: 28 }}>
        <div className="section-header">
          <div><div className="section-title">Document Checklist</div><div className="section-subtitle">Annual + Q4 documents required for each competitor</div></div>
          <Link to="/documents" className="btn btn-secondary">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3v10M3 8h10"/></svg>
            Upload Document
          </Link>
        </div>
        <div className="card" style={{ overflow: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 20, width: 200, textAlign: 'left' }}>Competitor</th>
                <th className="center">Concall</th>
                <th className="center">Q4 Results</th>
                <th className="center">Annual Report</th>
                <th className="center">Audited</th>
                <th className="center">Investor Pres.</th>
                <th className="center">Shareholding</th>
                <th className="center" style={{ width: 130 }}>Analysis</th>
              </tr>
            </thead>
            <tbody>
              {checklistData.map(c => (
                <tr key={c.id}>
                  <td style={{ paddingLeft: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className="avatar avatar-md" style={{ background: c.colorGradient }}>{c.initial}</div>
                      <div>
                        <Link to={`/competitors/${c.id}`} style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>{c.name}</Link>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                          <span className={`badge-${c.status === 'listed' ? 'listed' : 'drhp'}`}>{c.ticker}</span>
                          <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{financials[c.id].centers[7]} centers</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="center"><DocStatus status={c.docs.concall} /></td>
                  <td className="center"><DocStatus status={c.docs.q4Results} /></td>
                  <td className="center"><DocStatus status={c.docs.annualReport} /></td>
                  <td className="center"><DocStatus status={c.docs.auditedResults} /></td>
                  <td className="center"><DocStatus status={c.docs.investorPres} /></td>
                  <td className="center"><DocStatus status={c.docs.shareholding} /></td>
                  <td className="center"><AnalysisBadge status={c.analysis} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Missing Docs Callout */}
      <div className="callout warning animate-in delay-3">
        <svg className="callout-icon" viewBox="0 0 20 20" fill="var(--warning)">
          <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.168 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 6a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 6zm0 9a1 1 0 100-2 1 1 0 000 2z"/>
        </svg>
        <div>
          <div className="callout-title">WeWork India analysis is partial</div>
          <div className="callout-text">WeWork India is not yet listed, so Q4 quarterly results and shareholding pattern are not applicable. All available documents have been uploaded. The brief will note limited quarterly granularity.</div>
        </div>
      </div>

      {/* Generate Brief CTA */}
      <div className="animate-in delay-3" style={{ marginBottom: 36 }}>
        <div className="card" style={{ padding: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(201,168,76,0.04) 100%)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, var(--accent-dim), transparent)' }} />
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, marginBottom: 6 }}>Generate Earnings Prep Brief</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>All available competitor data analyzed. Generate a comprehensive brief with peer comparison, guidance tracking, analyst trends, and talking points.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 11, color: 'var(--accent)', fontWeight: 500 }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3v10M3 8h10"/></svg>
              Annual + Q4 brief — 13 sections (4 annual-specific)
            </div>
          </div>
          <Link to="/brief" className="btn btn-primary" style={{ flexShrink: 0 }}>
            <svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1z"/></svg>
            Generate Annual + Q4 Brief
          </Link>
        </div>
      </div>

      {/* Bottom Grid: Recent Briefs + Concall Tone */}
      <div className="grid-2 animate-in delay-4" style={{ marginBottom: 24 }}>
        {/* Recent Briefs */}
        <div className="card">
          <div className="card-header">
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600 }}>Recent Briefs</span>
            <Link to="/brief" style={{ fontSize: 12, fontWeight: 500 }}>View Archive &rarr;</Link>
          </div>
          {briefs.map(b => (
            <Link key={b.id} to={`/brief/${b.id}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)', transition: 'background 0.15s', textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', background: b.type === 'annual' ? 'var(--accent-bg-strong)' : 'var(--info-bg)', color: b.type === 'annual' ? 'var(--accent)' : 'var(--info)' }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4a2 2 0 012-2h5.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"/><path d="M11 2v4a1 1 0 001 1h4"/></svg>
                </div>
                <div><div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>{b.quarter} Prep Brief</div><div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Generated {b.generatedDate} &bull; {b.competitors.length} competitors</div></div>
              </div>
              <span className={`badge ${b.type === 'annual' ? 'badge-annual' : 'badge-quarterly'}`} style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: 0.5, background: b.type === 'annual' ? 'var(--accent-bg-strong)' : 'var(--info-bg)', color: b.type === 'annual' ? 'var(--accent)' : 'var(--info)' }}>
                {b.type === 'annual' ? 'Annual' : 'Quarterly'}
              </span>
            </Link>
          ))}
        </div>

        {/* Latest Concall Tone */}
        <div className="card">
          <div className="card-header">
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600 }}>Latest Concall Tone</span>
            <Link to="/competitors" style={{ fontSize: 12, fontWeight: 500 }}>View Profiles &rarr;</Link>
          </div>
          {competitors.map(c => {
            const analysis = concallAnalysis[c.id]?.['Q4 FY26'];
            const tone = analysis?.tone?.overall || 'confident';
            const rev = annualData[c.id]?.fy26?.revenue;
            return (
              <Link key={c.id} to={`/competitors/${c.id}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)', textDecoration: 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div className="avatar avatar-sm" style={{ background: c.colorGradient }}>{c.initial}</div>
                  <div><div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>{c.name}</div><div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Q4 FY26 &bull; {analysis?.callDate}</div></div>
                </div>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  <div style={{ textAlign: 'right' }}><div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600 }}>{rev ? `\u20B9${rev.toLocaleString('en-IN')} Cr` : '\u2014'}</div><div style={{ fontSize: 10, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: 0.5 }}>FY26 Rev</div></div>
                  <span className={`badge tone-${tone}`}><span className="badge-dot" />{tone.charAt(0).toUpperCase() + tone.slice(1)}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* FY26 Guidance Scorecard */}
      <div className="animate-in delay-5">
        <div className="section-header">
          <div><div className="section-title">FY26 Guidance Scorecard</div><div className="section-subtitle">How competitors delivered against start-of-year guidance</div></div>
          <Link to="/competitors" className="btn btn-secondary btn-sm">Full Tracker</Link>
        </div>
        <div className="grid-3">
          {competitors.map(c => {
            const items = guidanceScorecard.filter(g => g.competitor === c.id);
            return <ScorecardCard key={c.id} comp={c} items={items} />;
          })}
        </div>
      </div>
    </div>
  );
}
