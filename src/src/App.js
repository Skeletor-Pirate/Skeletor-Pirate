import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsx(Routes, { children: _jsxs(Route, { element: _jsx(Layout, {}), children: [_jsx(Route, { path: "/", element: _jsx(Home, {}) }), _jsx(Route, { path: "/datasets/:id", element: _jsx(DatasetExplorer, {}) }), _jsx(Route, { path: "/analyst/:id", element: _jsx(AIAnalyst, {}) }), _jsx(Route, { path: "/eda/:id", element: _jsx(EDA, {}) }), _jsx(Route, { path: "/statistics/:id", element: _jsx(Statistics, {}) }), _jsx(Route, { path: "/ml/:id", element: _jsx(MLLab, {}) }), _jsx(Route, { path: "/dashboards/:id", element: _jsx(Dashboards, {}) }), _jsx(Route, { path: "/insights/:id", element: _jsx(Insights, {}) }), _jsx(Route, { path: "/reports/:id", element: _jsx(Reports, {}) }), _jsx(Route, { path: "/quality/:id", element: _jsx(DataQuality, {}) }), _jsx(Route, { path: "/assignments", element: _jsx(Assignments, {}) }), _jsx(Route, { path: "/grade/:id", element: _jsx(GradingInterface, {}) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/", replace: true }) })] }) }));
}
