import { useState } from 'react';
import { competitors, documents, quarters } from '../data/seed';

const docTypes = ['Concall Transcript', 'Quarterly Results', 'Annual Report', 'Investor Presentation', 'DRHP / SEBI Filing', 'Shareholding Pattern', 'Press Release'];
const allPeriods = [...quarters, 'FY24', 'FY25', 'FY26'];

function getDocsForCell(compId, period) {
  return documents.filter(d => d.competitor === compId && d.quarter === period);
}

export default function Documents() {
  const [view, setView] = useState('matrix');
  const [filterComp, setFilterComp] = useState('all');

  const displayPeriods = ['FY24', ...quarters, 'FY25', 'FY26'].filter((v, i, a) => a.indexOf(v) === i);
  const sortedPeriods = [...quarters, 'FY25', 'FY26'];

  return (
    <div className="page-container">
      <div className="flex-between" style={{ marginBottom: 24 }}>
        <div>
          <h1 className="page-title">Documents</h1>
          <p className="page-subtitle">Upload competitor filings and manage the document library</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div className="toggle-group">
            <div className={`toggle-item ${view === 'matrix' ? 'active' : ''}`} onClick={() => setView('matrix')}>Matrix</div>
            <div className={`toggle-item ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>List</div>
          </div>
          <button className="btn btn-primary" style={{ padding: '9px 18px', fontSize: 13 }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3v10M3 8h10"/></svg>
            Upload
          </button>
        </div>
      </div>

      {/* Upload Zone */}
      <div style={{ border: '2px dashed var(--border-strong)', borderRadius: 'var(--radius-lg)', padding: '40px 24px', textAlign: 'center', marginBottom: 28, transition: 'border-color 0.2s', cursor: 'pointer' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent-dim)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-strong)'}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="1.5" style={{ marginBottom: 12 }}><path d="M12 16V4m0 0l-4 4m4-4l4 4M4 20h16" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Drag & drop files here</div>
        <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>or click to browse — PDF, DOCX, XLSX, CSV (max 50MB)</div>
      </div>

      {view === 'matrix' ? (
        /* Matrix View */
        <div className="card" style={{ overflow: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 20, position: 'sticky', left: 0, background: 'var(--bg-surface)', zIndex: 1 }}>Competitor</th>
                {sortedPeriods.map(p => <th key={p} className="center" style={{ minWidth: 80 }}>{p}</th>)}
              </tr>
            </thead>
            <tbody>
              {competitors.map(c => (
                <tr key={c.id}>
                  <td style={{ paddingLeft: 20, position: 'sticky', left: 0, background: 'var(--bg-card)', zIndex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar avatar-sm" style={{ background: c.colorGradient }}>{c.initial}</div>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</span>
                    </div>
                  </td>
                  {sortedPeriods.map(p => {
                    const docs = getDocsForCell(c.id, p);
                    return (
                      <td key={p} className="center">
                        {docs.length > 0 ? (
                          <div style={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                            {docs.length <= 3 ? docs.map((d, i) => (
                              <span key={i} title={d.type} style={{ width: 8, height: 8, borderRadius: 2, background: d.status === 'ready' ? 'var(--success)' : 'var(--warning)' }} />
                            )) : (
                              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--success)', fontWeight: 600 }}>{docs.length}</span>
                            )}
                          </div>
                        ) : (
                          <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>&mdash;</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* List View */
        <div className="card" style={{ overflow: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>File</th>
                <th>Competitor</th>
                <th>Type</th>
                <th>Period</th>
                <th>Source</th>
                <th>Uploaded</th>
                <th className="center">Status</th>
              </tr>
            </thead>
            <tbody>
              {documents.filter(d => filterComp === 'all' || d.competitor === filterComp).map(d => {
                const comp = competitors.find(c => c.id === d.competitor);
                return (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 500 }}>{d.competitor}_{d.quarter.toLowerCase().replace(' ','_')}_{d.type.toLowerCase().replace(/ /g,'_')}.pdf</td>
                    <td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div className="avatar" style={{ width: 24, height: 24, borderRadius: 4, fontSize: 10, background: comp?.colorGradient }}>{comp?.initial}</div>{comp?.name}</div></td>
                    <td style={{ fontSize: 12 }}>{d.type}</td>
                    <td className="mono">{d.quarter}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{d.source}</td>
                    <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{d.uploadDate}</td>
                    <td className="center"><span className={`badge badge-${d.status === 'ready' ? 'met' : 'changed'}`}>{d.status === 'ready' ? 'Ready' : 'Processing'}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
