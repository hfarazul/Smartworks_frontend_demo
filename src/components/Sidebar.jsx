import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const nav = [
  { to: '/', icon: 'workspace', label: 'Workspace' },
  { to: '/documents', icon: 'documents', label: 'Documents', badge: '42' },
  { to: '/competitors', icon: 'competitors', label: 'Competitors' },
  { to: '/comparison', icon: 'comparison', label: 'Peer Comparison' },
];

const output = [
  { to: '/brief', icon: 'brief', label: 'Prep Brief', badge: '3' },
];

const icons = {
  workspace: <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="7" height="7" rx="1.5"/><rect x="11" y="2" width="7" height="3" rx="1"/><rect x="11" y="7" width="7" height="2" rx="1"/><rect x="2" y="11" width="7" height="2" rx="1"/><rect x="2" y="15" width="7" height="3" rx="1"/><rect x="11" y="11" width="7" height="7" rx="1.5"/></svg>,
  documents: <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4a2 2 0 012-2h5.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"/><path d="M11 2v4a1 1 0 001 1h4"/><path d="M7 10h6M7 13h4"/></svg>,
  competitors: <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 4.5a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0zM3 16.5c0-2.485 2.015-4.5 4.5-4.5h2c2.485 0 4.5 2.015 4.5 4.5"/><path d="M15 6.5a2.5 2.5 0 100-5M17 16.5c0-1.657-1.343-3-3-3"/></svg>,
  comparison: <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 17V8m4.5 9V5m4.5 12V9m4.5 8V3"/></svg>,
  brief: <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5z"/><path d="M7 7h6M7 10h6M7 13h3"/></svg>,
  settings: <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 13a3 3 0 100-6 3 3 0 000 6z"/><path d="M8.5 2.5l-.3 1.8a6.5 6.5 0 00-1.6.9L4.9 4.5 3.1 7.5l1.4 1.2a6.5 6.5 0 000 1.8L3.1 11.7l1.8 3 1.7-.7a6.5 6.5 0 001.6.9l.3 1.8h3.5l.3-1.8a6.5 6.5 0 001.6-.9l1.7.7 1.8-3-1.4-1.2a6.5 6.5 0 000-1.8l1.4-1.2-1.8-3-1.7.7a6.5 6.5 0 00-1.6-.9L12 2.5H8.5z"/></svg>,
};

function NavItem({ to, icon, label, badge, end }) {
  return (
    <NavLink to={to} end={end} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
      <span className="nav-icon">{icons[icon]}</span>
      <span>{label}</span>
      {badge && <span className="nav-badge">{badge}</span>}
    </NavLink>
  );
}

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <div className="logo-mark">C</div>
          <div className="logo-text">
            <span className="logo-name">Cortivo AI</span>
            <span className="logo-tagline">Earnings Intelligence</span>
          </div>
        </div>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-section-label">Intelligence</div>
        {nav.map(n => <NavItem key={n.to} {...n} end={n.to === '/'} />)}
        <div className="nav-section-label" style={{ marginTop: 8 }}>Output</div>
        {output.map(n => <NavItem key={n.to} {...n} />)}
      </nav>
      <div className="sidebar-footer">
        <NavItem to="/settings" icon="settings" label="Settings" />
      </div>
    </aside>
  );
}
