import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { HiMenu, HiX } from 'react-icons/hi';

const dashboardPaths = { donor: '/donor/dashboard', ngo: '/ngo/dashboard', volunteer: '/volunteer/dashboard', admin: '/admin/dashboard' };

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setOpen(false); };

  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50 border-b-2 border-green-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🍽️</span>
            <div>
              <span className="text-xl font-bold text-green-700">FoodShare</span>
              <span className="hidden sm:block text-xs text-gray-500">Don't Waste Food. Share Happiness.</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Home</Link>
            <Link to="/available-food" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Available Food</Link>
            <Link to="/about" className="text-gray-700 hover:text-green-600 font-medium transition-colors">About</Link>
            <Link to="/impact" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Impact</Link>
            {user ? (
              <>
                <Link to={dashboardPaths[user.role]} className="text-green-600 font-semibold hover:text-green-700 transition-colors">Dashboard</Link>
                <span className="text-sm text-gray-500">Hi, {user.name.split(' ')[0]}</span>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm font-medium">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition-all font-medium shadow-md hover:shadow-lg">Register</Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-3 space-y-3">
            <Link to="/" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-green-600 font-medium">Home</Link>
            <Link to="/available-food" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-green-600 font-medium">Available Food</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-green-600 font-medium">About</Link>
            <Link to="/impact" onClick={() => setOpen(false)} className="block text-gray-700 hover:text-green-600 font-medium">Impact</Link>
            {user ? (
              <>
                <Link to={dashboardPaths[user.role]} onClick={() => setOpen(false)} className="block text-green-600 font-semibold">Dashboard</Link>
                <button onClick={handleLogout} className="w-full bg-red-500 text-white px-4 py-2 rounded-lg">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="block text-gray-700 font-medium">Login</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="block bg-orange-500 text-white text-center px-4 py-2 rounded-lg">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
