import { useParams, Link } from 'react-router-dom';
import { briefs } from '../data/seed';

export default function BriefViewer() {
  const { id } = useParams();
  const brief = briefs.find(b => b.id === id);
  if (!brief) return <div className="page-container"><div className="empty-state"><h3>Brief not found</h3><Link to="/brief">Back to briefs</Link></div></div>;

  return (
    <div className="page-container">
      <div className="flex-between mb-24">
        <div>
          <Link to="/brief" style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'block', marginBottom: 8 }}>&larr; Back to Prep Brief</Link>
          <h1 className="page-title">{brief.quarter} {brief.type === 'annual' ? 'Annual + Q4' : 'Quarterly'} Prep Brief</h1>
          <p className="page-subtitle">Generated {brief.generatedDate} &bull; {brief.competitors.length} competitors &bull; {brief.sections} sections</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary">Export PDF</button>
          <button className="btn btn-secondary">Export DOCX</button>
        </div>
      </div>
      <div className="callout info">
        <div>
          <div className="callout-title">Archived Brief</div>
          <div className="callout-text">This is a previously generated brief. To generate a new one with the latest data, go to <Link to="/brief">Prep Brief &rarr; Generate New</Link>.</div>
        </div>
      </div>
    </div>
  );
}
