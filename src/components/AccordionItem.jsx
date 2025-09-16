// src/components/AccordionItem.jsx
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function AccordionItem({ title, children, icon }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 dark:border-slate-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-5 text-left"
      >
        <div className="flex items-center gap-4">
          <span className="text-indigo-500">{icon}</span>
          <span className="text-lg font-semibold text-slate-800 dark:text-slate-100">{title}</span>
        </div>
        <ChevronDown 
          className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      {isOpen && (
        <div className="pb-5 px-4 text-slate-600 dark:text-slate-400">
          {children}
        </div>
      )}
    </div>
  );
}