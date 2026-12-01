import { jsx as _jsx } from "react/jsx-runtime";
export default function Textarea({ value = '', onChange, placeholder = '', className = '', rows = 3, disabled = false, }) {
    return (_jsx("textarea", { value: value, onChange: onChange, placeholder: placeholder, rows: rows, className: `flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`, disabled: disabled }));
}
