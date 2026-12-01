import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { generateInsights } from '../lib/api';
export default function Insights() {
    const { id } = useParams();
    const [insights, setInsights] = useState(null);
    useEffect(() => {
        if (!id)
            return;
        generateInsights(id).then(setInsights);
    }, [id]);
    return (_jsxs("div", { className: "p-6", children: [_jsx("h2", { className: "text-xl font-semibold", children: "Insights" }), insights && insights.length > 0 ? (_jsx("div", { className: "space-y-4", children: insights.map((insight, index) => (_jsxs("div", { className: "card p-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: insight.title }), _jsx("p", { className: "text-slate-600 mb-2", children: insight.description }), _jsxs("div", { className: "text-xs text-slate-500", children: [_jsxs("span", { className: "mr-4", children: ["Confidence: ", (insight.confidence_score ?? 0).toFixed(2)] }), _jsxs("span", { children: ["Type: ", insight.insight_type] })] }), insight.evidence && insight.evidence.length > 0 && (_jsxs("div", { className: "mt-3 p-2 bg-slate-50 rounded", children: [_jsx("h4", { className: "font-medium mb-1", children: "Evidence" }), _jsx("pre", { className: "text-xs", children: JSON.stringify(insight.evidence, null, 2) })] }))] }, index))) })) : (_jsx("p", { className: "text-center text-slate-500 py-8", children: "No insights generated yet." }))] }));
}
