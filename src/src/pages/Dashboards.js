import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { createDashboard } from '../lib/api';
export default function Dashboards() {
    const { id } = useParams();
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (!id)
            return;
        setLoading(true);
        createDashboard(id).then(setDashboard).finally(() => setLoading(false));
    }, [id]);
    return (_jsxs("div", { className: "p-6", children: [_jsx("h2", { className: "text-xl font-semibold", children: "Dashboards" }), loading ? (_jsx("p", { className: "text-center py-8", children: "Generating dashboard..." })) : dashboard ? (_jsxs("div", { className: "card p-4", children: [_jsx("h3", { className: "font-semibold mb-2", children: "Dashboard Config" }), _jsx("pre", { className: "text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96", children: JSON.stringify(dashboard, null, 2) })] })) : (_jsx("p", { className: "text-center text-slate-500 py-8", children: "No dashboard generated yet." }))] }));
}
