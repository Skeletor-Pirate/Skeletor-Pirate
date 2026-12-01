import { jsx as _jsx } from "react/jsx-runtime";
export default function Card({ className = '', children, onClick }) {
    const handleClick = onClick || (() => { });
    return (_jsx("div", { className: `rounded-lg border bg-card text-card-foreground shadow-sm ${className}`, onClick: handleClick, style: { cursor: onClick ? 'pointer' : 'default' }, children: _jsx("div", { className: "p-6", children: children }) }));
}
