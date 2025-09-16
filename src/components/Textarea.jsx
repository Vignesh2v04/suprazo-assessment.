// src/components/Textarea.jsx
export default function Textarea({ className = '', ...props }) {
return (
    <textarea
    className={`w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow ${className}`}
    {...props}
    ></textarea>
 );
}