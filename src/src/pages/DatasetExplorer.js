import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getDataset, profileDataset } from '../lib/api';
export default function DatasetExplorer() {
    const { id } = useParams();
    const [dataset, setDataset] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        if (!id)
            return;
        getDataset(id).then(setDataset);
        profileDataset(id).then(setProfile).finally(() => setLoading(false));
    }, [id]);
    if (loading)
        return _jsx("div", { className: "p-6", children: "Loading..." });
    if (!dataset)
        return _jsx("div", { className: "p-6", children: "Dataset not found" });
    return (_jsxs("div", { className: "p-6 space-y-4", children: [_jsx("h2", { className: "text-xl font-semibold", children: dataset.name }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [_jsx(MetricCard, { label: "Rows", value: profile?.row_count ?? '-' }), _jsx(MetricCard, { label: "Columns", value: profile?.column_count ?? '-' }), _jsx(MetricCard, { label: "Quality Score", value: profile?.quality_score != null ? `${profile.quality_score.toFixed(1)}/100` : '-' })] }), _jsxs("div", { className: "card p-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: "Profile" }), _jsx("pre", { className: "text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96", children: JSON.stringify(profile, null, 2) })] })] }));
}
function MetricCard({ label, value }) {
    return (_jsxs("div", { className: "card p-4", children: [_jsx("div", { className: "text-xs text-slate-500", children: label }), _jsx("div", { className: "text-2xl font-semibold", children: value })] }));
}
