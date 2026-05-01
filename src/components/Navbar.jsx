// src/components/Navbar.jsx
import { Link, useLocation } from 'react-router-dom';
import { Home, Clock, BarChart3 } from 'lucide-react';

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        
        {/* Logo + Brand */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-2xl">K</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">KeenKeeper</h1>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8 text-gray-600">
          <Link
            to="/"
            className={`flex items-center gap-2 font-medium transition-colors ${
              isActive('/') ? 'text-emerald-700' : 'hover:text-gray-900'
            }`}
          >
            <Home size={20} />
            Home
          </Link>
          <Link
            to="/timeline"
            className={`flex items-center gap-2 transition-colors ${
              isActive('/timeline') ? 'text-emerald-700' : 'hover:text-gray-900'
            }`}
          >
            <Clock size={20} />
            Timeline
          </Link>
          <Link
            to="/stats"
            className={`flex items-center gap-2 transition-colors ${
              isActive('/stats') ? 'text-emerald-700' : 'hover:text-gray-900'
            }`}
          >
            <BarChart3 size={20} />
            Stats
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;