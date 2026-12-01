import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function Select({ value, onValueChange, placeholder, className = '', children, }) {
    return (_jsxs("select", { value: value, onChange: (e) => onValueChange(e.target.value), className: `w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`, children: [placeholder && _jsx("option", { value: "", children: placeholder }), children] }));
}
// Export Item for use as option
export function SelectItem({ value, children }) {
    return _jsx("option", { value: value, children: children });
}
