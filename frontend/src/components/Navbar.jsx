import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass-panel sticky top-0 z-50 rounded-none border-x-0 border-t-0 bg-dark/80">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Schmooze Validator
        </Link>

        <div className="flex items-center space-x-6">
          <Link to="/" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors">
            <Home size={20} />
            <span className="hidden md:block">Dashboard</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
