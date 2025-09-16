// src/components/Layout.jsx
import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Outlet is a placeholder where your page content will be rendered */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}