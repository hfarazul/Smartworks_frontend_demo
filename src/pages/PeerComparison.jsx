import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { competitors, smartworks, financials, annualData, quarters } from '../data/seed';

const allEntities = [smartworks, ...competitors];
const metricDefs = [
  { key: 'revenue', label: 'Revenue (Rs Cr)', fmt: v => `\u20B9${v} Cr` },
  { key: 'occupancy', label: 'Occupancy (%)', fmt: v => `${v}%` },
  { key: 'arpu', label: 'ARPU (Rs/seat/mo)', fmt: v => `\u20B9${v.toLocaleString('en-IN')}` },
  { key: 'ebitdaMargin', label: 'EBITDA Margin (%)', fmt: v => `${v}%` },
  { key: 'centers', label: 'Center Count', fmt: v => v },
  { key: 'netProfit', label: 'Net Profit (Rs Cr)', fmt: v => `\u20B9${v} Cr` },
  { key: 'capex', label: 'Capex (Rs Cr)', fmt: v => `\u20B9${v} Cr` },
];

const entityColors = { smartworks: '#C9A84C', awfis: '#3B82F6', wework: '#10B981', indiqube: '#F59E0B' };

export default function PeerComparison() {
  const [mode, setMode] = useState('quarterly');
  const [metric, setMetric] = useState('revenue');
  const [chartType, setChartType] = useState('bar');
  const [selected, setSelected] = useState(['smartworks', 'awfis', 'wework', 'indiqube']);

  const mDef = metricDefs.find(m => m.key === metric);

  // Build chart data
  const chartData = mode === 'quarterly'
    ? quarters.map((q, i) => {
        const row = { name: q };
        selected.forEach(id => { row[id] = financials[id]?.[metric]?.[i]; });
        return row;
      })
    : ['FY25', 'FY26'].map(fy => {
        const row = { name: fy };
        selected.forEach(id => {
          const ad = annualData[id]?.[fy.toLowerCase()];
          row[id] = ad?.[metric] ?? null;
        });
        return row;
      });

  const ChartComp = chartType === 'bar' ? BarChart : LineChart;

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <h1 className="page-title">Peer Comparison</h1>
          <p className="page-subtitle">Side-by-side benchmarking of Smartworks against competitors</p>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="toggle-group">
          <div className={`toggle-item ${mode === 'quarterly' ? 'active' : ''}`} onClick={() => setMode('quarterly')}>Quarterly</div>
          <div className={`toggle-item ${mode === 'annual' ? 'active' : ''}`} onClick={() => setMode('annual')}>Annual</div>
        </div>
        <select value={metric} onChange={e => setMetric(e.target.value)} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', padding: '7px 12px', fontSize: 12.5, fontFamily: 'var(--font-body)' }}>
          {metricDefs.map(m => <option key={m.key} value={m.key}>{m.label}</option>)}
        </select>
        <div className="toggle-group">
          <div className={`toggle-item ${chartType === 'bar' ? 'active' : ''}`} onClick={() => setChartType('bar')}>Bar</div>
          <div className={`toggle-item ${chartType === 'line' ? 'active' : ''}`} onClick={() => setChartType('line')}>Line</div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
          {allEntities.map(e => (
            <label key={e.id} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 12, color: selected.includes(e.id) ? 'var(--text-primary)' : 'var(--text-tertiary)' }}>
              <input type="checkbox" checked={selected.includes(e.id)} onChange={() => setSelected(prev => prev.includes(e.id) ? prev.filter(x => x !== e.id) : [...prev, e.id])} style={{ accentColor: entityColors[e.id] }} />
              <span style={{ width: 8, height: 8, borderRadius: 2, background: entityColors[e.id] }} />
              {e.name}
            </label>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="card" style={{ padding: 24, marginBottom: 24 }}>
        <ResponsiveContainer width="100%" height={380}>
          {chartType === 'bar' ? (
            <BarChart data={chartData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 8, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              {selected.map(id => <Bar key={id} dataKey={id} name={getCompetitor(id)?.name || id} fill={entityColors[id]} radius={[3,3,0,0]} />)}
            </BarChart>
          ) : (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 8, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              {selected.map(id => <Line key={id} type="monotone" dataKey={id} name={getCompetitor(id)?.name || id} stroke={entityColors[id]} strokeWidth={id === 'smartworks' ? 3 : 2} dot={{ r: 3 }} />)}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 16 }}>{mode === 'quarterly' ? 'Quarter' : 'Year'}</th>
              {selected.map(id => {
                const e = allEntities.find(x => x.id === id);
                return <th key={id} className="right" style={id === 'smartworks' ? { color: 'var(--accent)' } : {}}>{e?.name}</th>;
              })}
            </tr>
          </thead>
          <tbody>
            {chartData.map(row => (
              <tr key={row.name}>
                <td style={{ paddingLeft: 16, fontWeight: 500 }} className="mono">{row.name}</td>
                {selected.map(id => (
                  <td key={id} className="right mono" style={id === 'smartworks' ? { fontWeight: 600, color: 'var(--accent)' } : {}}>
                    {row[id] != null ? mDef.fmt(row[id]) : '\u2014'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function getCompetitor(id) {
  return allEntities.find(e => e.id === id);
}
