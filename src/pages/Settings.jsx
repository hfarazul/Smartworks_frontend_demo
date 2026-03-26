import { useState } from 'react';
import { competitors } from '../data/seed';

export default function Settings() {
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage competitors and platform configuration</p>
        </div>
      </div>

      <div className="tabs">
        <div className="tab active">Competitor Management</div>
      </div>

      <div className="flex-between mb-16">
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{competitors.length} competitors tracked</div>
        <button className="btn btn-primary" style={{ padding: '9px 18px', fontSize: 13 }} onClick={() => setShowAdd(!showAdd)}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 3v10M3 8h10"/></svg>
          Add Competitor
        </button>
      </div>

      {showAdd && (
        <div className="card mb-24" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Add New Competitor</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Company Name *</label>
              <input type="text" placeholder="e.g., BHIVE Workspace" style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', padding: '10px 12px', fontSize: 13, fontFamily: 'var(--font-body)' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Status *</label>
              <select style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', padding: '10px 12px', fontSize: 13, fontFamily: 'var(--font-body)' }}>
                <option>Listed</option><option>Private</option><option>DRHP Filed</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Exchange & Ticker</label>
              <input type="text" placeholder="e.g., BSE: BHIVE" style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', padding: '10px 12px', fontSize: 13, fontFamily: 'var(--font-body)' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: 4 }}>Notes</label>
              <input type="text" placeholder="Optional notes" style={{ width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', padding: '10px 12px', fontSize: 13, fontFamily: 'var(--font-body)' }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button className="btn btn-primary" style={{ padding: '9px 18px', fontSize: 13 }}>Save Competitor</button>
            <button className="btn btn-secondary" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 16 }}>Company</th>
              <th>Status</th>
              <th>Ticker</th>
              <th>Tier</th>
              <th>Headquarters</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {competitors.map(c => (
              <tr key={c.id}>
                <td style={{ paddingLeft: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="avatar avatar-sm" style={{ background: c.colorGradient }}>{c.initial}</div>
                    <span style={{ fontWeight: 600 }}>{c.fullName}</span>
                  </div>
                </td>
                <td><span className={c.status === 'listed' ? 'badge-listed' : 'badge-drhp'}>{c.status === 'listed' ? 'Listed' : 'DRHP Filed'}</span></td>
                <td style={{ fontSize: 12, fontFamily: 'var(--font-mono)' }}>{c.ticker}</td>
                <td>Tier {c.tier}</td>
                <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.hq}</td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button className="btn btn-ghost btn-sm">Edit</button>
                    <button className="btn btn-ghost btn-sm" style={{ color: 'var(--error)' }}>Archive</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
