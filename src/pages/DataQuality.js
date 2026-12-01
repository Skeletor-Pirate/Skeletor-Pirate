import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { profileDataset } from '../lib/api';
export default function DataQuality() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    useEffect(() => {
        if (!id)
            return;
        profileDataset(id).then(setProfile);
    }, [id]);
    return (_jsxs("div", { className: "p-6", children: [_jsx("h2", { className: "text-xl font-semibold", children: "Data Quality" }), profile ? (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "card p-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: "Overview" }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("div", { className: "text-slate-500 text-sm", children: "Quality Score" }), _jsx("div", { className: "text-2xl font-bold", children: profile?.quality_score != null ? `${profile.quality_score.toFixed(1)}` : 'N/A' })] }), _jsxs("div", { children: [_jsx("div", { className: "text-slate-500 text-sm", children: "Total Rows" }), _jsx("div", { className: "text-2xl font-bold", children: profile?.row_count ?? '-' })] }), _jsxs("div", { children: [_jsx("div", { className: "text-slate-500 text-sm", children: "Total Columns" }), _jsx("div", { className: "text-2xl font-bold", children: profile?.column_count ?? '-' })] }), _jsxs("div", { children: [_jsx("div", { className: "text-slate-500 text-sm", children: "Missing Cells" }), _jsx("div", { className: "text-2xl font-bold", children: profile?.total_missing_cells ?? '-' })] })] })] }), _jsxs("div", { className: "card p-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: "Column Quality" }), profile?.columns?.map((col, idx) => (_jsxs("div", { className: "p-3 border-t border-slate-200", children: [_jsxs("div", { className: "flex justify-between text-sm mb-1", children: [_jsx("span", { children: col.name }), _jsx("span", { className: "text-slate-500", children: col.data_type })] }), _jsxs("div", { className: "text-xs text-slate-500 space-y-1", children: [_jsxs("div", { children: ["Missing: ", col.missing_count, " (", col.missing_percent.toFixed(1), "%)"] }), _jsxs("div", { children: ["Unique: ", col.unique_count] }), col.is_identifier && _jsx("div", { className: "text-xs text-red-500", children: "Identifier" }), col.is_constant && _jsx("div", { className: "text-xs text-red-500", children: "Constant" })] })] }, idx))) || _jsx("p", { className: "text-center text-slate-500 py-4", children: "No column data" })] })] })) : (_jsx("p", { className: "text-center text-slate-500 py-8", children: "Loading data quality..." }))] }));
}
