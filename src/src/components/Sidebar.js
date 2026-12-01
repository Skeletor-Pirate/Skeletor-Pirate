import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useLocation } from 'react-router-dom';
import { Database, Brain, BarChart3, LineChart, Cpu, LayoutDashboard, Lightbulb, FileText, ShieldCheck } from 'lucide-react';
const nav = [
    { to: '/', label: 'Home', icon: Database },
    { to: '/datasets', label: 'Datasets', icon: Database },
    { to: '/analyst', label: 'AI Analyst', icon: Brain },
    { to: '/eda', label: 'EDA', icon: BarChart3 },
    { to: '/statistics', label: 'Statistics', icon: LineChart },
    { to: '/ml', label: 'ML Lab', icon: Cpu },
    { to: '/dashboards', label: 'Dashboards', icon: LayoutDashboard },
    { to: '/insights', label: 'Insights', icon: Lightbulb },
    { to: '/reports', label: 'Reports', icon: FileText },
    { to: '/quality', label: 'Quality', icon: ShieldCheck },
];
export default function Sidebar() {
    const { pathname } = useLocation();
    return (_jsxs("aside", { className: "w-64 border-r border-slate-200 bg-white", children: [_jsxs("div", { className: "p-4 border-b border-slate-200", children: [_jsx("h1", { className: "text-lg font-semibold text-slate-900", children: "AI Data Scientist" }), _jsx("p", { className: "text-xs text-slate-500", children: "Intelligence Platform" })] }), _jsx("nav", { className: "p-2 space-y-1", children: nav.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.to || pathname.startsWith(item.to + '/');
                    return (_jsxs(Link, { to: item.to, className: `flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${active ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`, children: [_jsx(Icon, { size: 18 }), item.label] }, item.to));
                }) })] }));
}
