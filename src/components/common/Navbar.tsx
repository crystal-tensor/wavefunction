import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Search, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();
  
  return (
    <nav className="w-full bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3">
           <img src="/images/logo.png" alt="WaveFunction Logo" className="h-8 w-8 object-contain" />
           <span className="text-xl font-serif font-bold text-brand-dark tracking-tight">WaveFunction</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
           {[
             { path: '/', label: 'Home' },
             { path: '/learn', label: 'Learn' }, // Point Learn to /learn
             { path: '/community', label: 'Community' },
             { path: '/ide', label: 'Playground' },
             { path: '/about', label: 'About' }
           ].map((item) => (
             <Link 
              key={item.path} 
              to={item.path}
              className={cn(
                "text-sm font-medium transition-colors duration-200",
                location.pathname === item.path 
                  ? "text-brand-teal"
                  : "text-slate-600 hover:text-brand-teal"
              )}
             >
               {item.label}
             </Link>
           ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4">
          <button className="text-slate-500 hover:text-brand-teal transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link 
            to="/learn"
            className="hidden sm:block px-5 py-2 bg-brand-dark text-white text-sm font-medium rounded hover:bg-slate-800 transition-colors"
          >
            Start Learning
          </Link>
          <button className="md:hidden text-slate-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
