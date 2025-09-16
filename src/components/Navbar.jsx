// src/components/Navbar.jsx
import { useState } from 'react'; // 1. Import useState hook
import { Link } from 'react-router-dom';
import { Rocket, Menu, X } from 'lucide-react'; // 2. Import Menu and X icons

export default function Navbar() {
  // 3. State to track if the mobile menu is open or closed
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800">
      <nav className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="flex items-center gap-2">
          <Rocket className="text-indigo-600" size={30} />
          <span className="text-2xl font-bold text-slate-800 dark:text-white">SuPrazo</span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-slate-700 dark:text-slate-300">
          <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <Link to="/about" className="hover:text-indigo-600 transition-colors">About</Link>
          <Link to="/products" className="hover:text-indigo-600 transition-colors">Products</Link>
          <Link to="/services" className="hover:text-indigo-600 transition-colors">Services</Link>
          <Link to="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
        </div>
        
        {/* 4. Mobile Menu Button (Hamburger) */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* 5. Mobile Menu Panel */}
      {/* This section is shown/hidden based on the isMenuOpen state */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center gap-6 py-8">
          <Link to="/" className="text-lg" onClick={toggleMenu}>Home</Link>
          <Link to="/about" className="text-lg" onClick={toggleMenu}>About</Link>
          <Link to="/products" className="text-lg" onClick={toggleMenu}>Products</Link>
          <Link to="/services" className="text-lg" onClick={toggleMenu}>Services</Link>
          <Link to="/contact" className="text-lg" onClick={toggleMenu}>Contact</Link>
        </div>
      </div>
    </header>
  );
}