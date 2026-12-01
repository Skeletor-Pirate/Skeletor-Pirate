import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from 'react-router-dom';
import { Upload, Brain, BarChart3, Cpu } from 'lucide-react';
export default function Home() {
    const navigate = useNavigate();
    return (_jsxs("div", { className: "p-8 max-w-6xl mx-auto", children: [_jsxs("div", { className: "mb-8", children: [_jsx("h2", { className: "text-3xl font-bold text-slate-900", children: "AI Data Scientist Platform" }), _jsx("p", { className: "mt-2 text-slate-600", children: "Upload a dataset and let the platform profile, analyze, visualize, and explain it automatically." })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mb-8", children: [_jsx(FeatureCard, { icon: _jsx(Brain, { size: 20 }), title: "Automated Analysis", description: "Auto EDA, statistics, anomaly detection, and insight discovery." }), _jsx(FeatureCard, { icon: _jsx(BarChart3, { size: 20 }), title: "Visualization", description: "Intelligent chart selection and dashboard generation." }), _jsx(FeatureCard, { icon: _jsx(Cpu, { size: 20 }), title: "Machine Learning", description: "Classification, regression, clustering with evaluation and explainability." })] }), _jsx("div", { className: "card p-6", children: _jsx(UploadSection, { onUploaded: (id) => navigate(`/analyst/${id}`) }) })] }));
}
function FeatureCard({ icon, title, description }) {
    return (_jsxs("div", { className: "card p-5", children: [_jsxs("div", { className: "flex items-center gap-3 mb-2 text-primary-700", children: [icon, _jsx("h3", { className: "font-semibold", children: title })] }), _jsx("p", { className: "text-sm text-slate-600", children: description })] }));
}
function UploadSection({ onUploaded }) {
    const handleFile = async (files) => {
        const file = files[0];
        if (!file)
            return;
        const form = new FormData();
        form.append('file', file);
        const res = await fetch('/api/datasets', { method: 'POST', body: form });
        const data = await res.json();
        if (data.dataset_id)
            onUploaded(data.dataset_id);
    };
    return (_jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold mb-2", children: "Upload Dataset" }), _jsx("p", { className: "text-sm text-slate-500 mb-4", children: "Supports CSV, Excel, JSON, Parquet, and SQLite." }), _jsxs("label", { className: "flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50", children: [_jsx(Upload, { className: "mb-2 text-slate-500" }), _jsx("span", { className: "text-sm text-slate-600", children: "Click to upload" }), _jsx("input", { type: "file", className: "hidden", onChange: (e) => handleFile(Array.from(e.target.files || [])) })] })] }));
}
