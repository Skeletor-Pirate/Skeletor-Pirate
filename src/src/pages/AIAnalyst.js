import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { agentAnalyze, queryDataset } from '../lib/api';
import { Send } from 'lucide-react';
export default function AIAnalyst() {
    const { id } = useParams();
    const [query, setQuery] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const runAgent = async () => {
        if (!id)
            return;
        setLoading(true);
        const data = await agentAnalyze(id);
        setResult(data);
        setLoading(false);
    };
    const runQuery = async () => {
        if (!id || !query.trim())
            return;
        setLoading(true);
        const data = await queryDataset(id, query);
        setResult(data);
        setLoading(false);
    };
    return (_jsxs("div", { className: "p-6 space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h2", { className: "text-xl font-semibold", children: "AI Analyst" }), _jsx("button", { className: "btn-primary", onClick: runAgent, disabled: loading, children: loading ? 'Analyzing...' : 'Auto Analyze' })] }), _jsxs("div", { className: "card p-4", children: [_jsx("label", { className: "block text-sm font-medium mb-2", children: "Ask a question" }), _jsxs("div", { className: "flex gap-2", children: [_jsx("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Example: Show revenue by month", className: "flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" }), _jsx("button", { className: "btn-primary", onClick: runQuery, disabled: loading, children: _jsx(Send, { size: 18 }) })] })] }), result && (_jsxs("div", { className: "card p-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: "Result" }), _jsx("pre", { className: "text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96", children: JSON.stringify(result, null, 2) })] }))] }));
}
