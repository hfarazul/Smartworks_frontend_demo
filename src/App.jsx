import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Workspace from './pages/Workspace';
import Documents from './pages/Documents';
import Competitors from './pages/Competitors';
import CompetitorProfile from './pages/CompetitorProfile';
import PeerComparison from './pages/PeerComparison';
import PrepBrief from './pages/PrepBrief';
import BriefViewer from './pages/BriefViewer';
import Settings from './pages/Settings';

export default function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Workspace />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/competitors" element={<Competitors />} />
          <Route path="/competitors/:id" element={<CompetitorProfile />} />
          <Route path="/comparison" element={<PeerComparison />} />
          <Route path="/brief" element={<PrepBrief />} />
          <Route path="/brief/:id" element={<BriefViewer />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
