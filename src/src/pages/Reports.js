import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { generateReport } from '../lib/api';
export default function Reports() {
    const { id } = useParams();
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (!id)
            return;
        setLoading(true);
        generateReport(id, 'html').then((data) => {
            setReport(data);
        }).finally(() => setLoading(false));
    }, [id]);
    return (_jsxs("div", { className: "p-6", children: [_jsx("h2", { className: "text-xl font-semibold", children: "Reports" }), _jsxs("div", { className: "card p-4", children: [_jsxs("div", { className: "flex gap-3 mb-3", children: [_jsx("button", { className: "btn-secondary px-3 py-1 text-xs", onClick: () => generateReport(id, 'html').then((r) => setReport(r)), children: "HTML" }), _jsx("button", { className: "btn-secondary px-3 py-1 text-xs", onClick: () => generateReport(id, 'markdown').then((r) => setReport(r)), children: "Markdown" }), _jsx("button", { className: "btn-secondary px-3 py-1 text-xs", onClick: () => generateReport(id, 'json').then((r) => setReport(r)), children: "JSON" })] }), loading ? (_jsx("p", { className: "text-center py-4", children: "Generating report..." })) : report ? (_jsxs("div", { className: "mt-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: "Report Content" }), _jsx("div", { className: "bg-slate-50 p-4 rounded max-h-96 overflow-auto", children: _jsx("pre", { className: "text-xs", children: report?.content ?? 'No report data' }) })] })) : (_jsx("p", { className: "text-center text-slate-500 py-8", children: "Generate a report to see results here." }))] })] }));
}
