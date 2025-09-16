// src/components/Button.jsx
import { Link } from 'react-router-dom';

// This component will be used for both links and regular buttons
export default function Button({ to, children, variant = 'primary', className = '' }) {
  const baseStyles = 'px-6 py-3 font-bold rounded-md text-center transition-transform transform hover:scale-105';
  
  const styles = {
    primary: 'bg-indigo-600 text-white shadow-lg hover:bg-indigo-700',
    secondary: 'bg-amber-500 text-white shadow-lg hover:bg-amber-600', // As per your color palette
    outline: 'bg-transparent border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white',
  };

  const finalClassName = `${baseStyles} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={finalClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button className={finalClassName}>
      {children}
    </button>
  );
}