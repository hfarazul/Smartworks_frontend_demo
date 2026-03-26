import { Link } from 'react-router-dom';
import { competitors, financials, annualData, concallAnalysis } from '../data/seed';

export default function Competitors() {
  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Competitors</h1>
          <p className="page-subtitle">Tier-1 competitors tracked for earnings intelligence</p>
        </div>
        <button className="btn btn-secondary">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3v10M3 8h10"/></svg>
          Add Competitor
        </button>
      </div>

      <div className="tabs">
        <div className="tab active">Tier 1 <span style={{ marginLeft: 6, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-tertiary)' }}>{competitors.length}</span></div>
        <div className="tab">Tier 2</div>
        <div className="tab">Archived</div>
      </div>

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 20 }}>Company</th>
              <th>Status</th>
              <th className="right">Revenue (FY26)</th>
              <th className="right">Occupancy</th>
              <th className="right">ARPU</th>
              <th className="right">Centers</th>
              <th className="center">Tone (Latest)</th>
              <th className="center">FY26 Score</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {competitors.map(c => {
              const f = financials[c.id];
              const annual = annualData[c.id]?.fy26;
              const tone = concallAnalysis[c.id]?.['Q4 FY26']?.tone?.overall || 'confident';
              return (
                <tr key={c.id}>
                  <td style={{ paddingLeft: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className="avatar avatar-md" style={{ background: c.colorGradient }}>{c.initial}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{c.fullName}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{c.hq} &bull; Tier {c.tier}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className={c.status === 'listed' ? 'badge-listed' : 'badge-drhp'}>{c.ticker}</span></td>
                  <td className="right mono" style={{ fontWeight: 600 }}>{annual ? `\u20B9${annual.revenue.toLocaleString('en-IN')} Cr` : '\u2014'}</td>
                  <td className="right mono">{f.occupancy[7]}%</td>
                  <td className="right mono">{'\u20B9'}{f.arpu[7].toLocaleString('en-IN')}</td>
                  <td className="right mono">{f.centers[7]}</td>
                  <td className="center"><span className={`badge tone-${tone}`}><span className="badge-dot"/>{tone.charAt(0).toUpperCase()+tone.slice(1)}</span></td>
                  <td className="center">
                    <div style={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
                      {[0,1,2,3,4].map(i => {
                        const colors = c.id === 'awfis' ? ['met','met','missed','missed','missed'] : c.id === 'wework' ? ['beat','met','met','missed','missed'] : ['beat','beat','beat','met','met'];
                        return <span key={i} style={{ width: 10, height: 10, borderRadius: 2, background: `var(--${colors[i] === 'beat' ? 'success' : colors[i] === 'met' ? 'info' : 'error'})` }}/>;
                      })}
                    </div>
                  </td>
                  <td><Link to={`/competitors/${c.id}`} className="btn btn-ghost btn-sm">View &rarr;</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
