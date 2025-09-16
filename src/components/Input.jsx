// src/components/Input.jsx
export default function Input({ className = '', ...props }) {
  return (
    <input
      className={`w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow ${className}`}
      {...props}
    />
  );
}
