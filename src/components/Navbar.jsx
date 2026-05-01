
import { Link, useLocation } from 'react-router-dom';
import { Home, Clock, BarChart3 } from 'lucide-react';

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        
      
        <Link to="/" className="flex items-center gap-3">
          
          <h1 className="text-2xl font-bold text-gray-900">KeenKeeper</h1>
        </Link>

        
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