import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { analyzeDataset, generateInsights } from '../lib/api';
export default function EDA() {
    const { id } = useParams();
    const [stats, setStats] = useState(null);
    const [insights, setInsights] = useState(null);
    useEffect(() => {
        if (!id)
            return;
        analyzeDataset(id).then(setStats);
        generateInsights(id).then(setInsights);
    }, [id]);
    return (_jsxs("div", { className: "p-6 space-y-4", children: [_jsx("h2", { className: "text-xl font-semibold", children: "Exploratory Data Analysis" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [_jsxs("div", { className: "card p-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: "Statistics" }), _jsx("pre", { className: "text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96", children: JSON.stringify(stats, null, 2) })] }), _jsxs("div", { className: "card p-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: "Insights" }), _jsx("pre", { className: "text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96", children: JSON.stringify(insights, null, 2) })] })] })] }));
}
