import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DatasetExplorer from './pages/DatasetExplorer';
import AIAnalyst from './pages/AIAnalyst';
import EDA from './pages/EDA';
import Statistics from './pages/Statistics';
import MLLab from './pages/MLLab';
import Dashboards from './pages/Dashboards';
import Insights from './pages/Insights';
import Reports from './pages/Reports';
import DataQuality from './pages/DataQuality';
import Assignments from './routes/grading/Assignments';
import GradingInterface from './routes/grading/GradingInterface';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/datasets/:id" element={<DatasetExplorer />} />
        <Route path="/analyst/:id" element={<AIAnalyst />} />
        <Route path="/eda/:id" element={<EDA />} />
        <Route path="/statistics/:id" element={<Statistics />} />
        <Route path="/ml/:id" element={<MLLab />} />
        <Route path="/dashboards/:id" element={<Dashboards />} />
        <Route path="/insights/:id" element={<Insights />} />
        <Route path="/reports/:id" element={<Reports />} />
        <Route path="/quality/:id" element={<DataQuality />} />
        {/* Grading Routes */}
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/grade/:id" element={<GradingInterface />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
