import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { analyzeDataset } from '../lib/api';
export default function Statistics() {
    const { id } = useParams();
    const [stats, setStats] = useState(null);
    useEffect(() => {
        if (!id)
            return;
        analyzeDataset(id).then(setStats);
    }, [id]);
    return (_jsxs("div", { className: "p-6", children: [_jsx("h2", { className: "text-xl font-semibold", children: "Statistics" }), _jsx("pre", { className: "text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96", children: JSON.stringify(stats, null, 2) })] }));
}
