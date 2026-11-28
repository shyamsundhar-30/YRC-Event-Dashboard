import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/find-help', label: 'Find Help' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/stories', label: 'Success Stories' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const filled = scrolled || !isHome;

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${filled ? 'bg-white/95 backdrop-blur-lg shadow-sm border-b border-navy-100' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-[72px]">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
            <Heart className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
          </div>
          <span className={`text-lg font-extrabold tracking-tight transition-colors ${filled ? 'text-navy-900' : 'text-white'}`}>
            Care<span className="text-accent-500">Bridge</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3.5 py-2 rounded-lg text-[13.5px] font-semibold transition-all ${
                pathname === l.to
                  ? (filled ? 'text-accent-600 bg-accent-50' : 'text-white bg-white/15')
                  : (filled ? 'text-navy-600 hover:text-navy-900 hover:bg-navy-50' : 'text-white/80 hover:text-white hover:bg-white/10')
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/request-help"
            className={`px-4 py-2 rounded-lg text-[13.5px] font-semibold border transition-all ${
              filled ? 'border-navy-200 text-navy-700 hover:bg-navy-50' : 'border-white/30 text-white hover:bg-white/10'
            }`}
          >
            Request Help
          </Link>
          <Link
            to="/volunteer"
            className="px-4 py-2 rounded-lg text-[13.5px] font-semibold bg-accent-500 text-white hover:bg-accent-600 shadow-sm hover:shadow-md transition-all"
          >
            Become a Volunteer
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className={`lg:hidden p-2 rounded-lg transition ${filled ? 'text-navy-700 hover:bg-navy-50' : 'text-white hover:bg-white/10'}`}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-white border-t border-navy-100 shadow-xl px-4 py-3 space-y-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition ${
                pathname === l.to ? 'text-accent-600 bg-accent-50' : 'text-navy-700 hover:bg-navy-50'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-2 space-y-2 border-t border-navy-100 mt-2">
            <Link to="/request-help" className="block text-center px-4 py-2.5 rounded-lg text-sm font-semibold border border-navy-200 text-navy-700 hover:bg-navy-50">
              Request Help
            </Link>
            <Link to="/volunteer" className="block text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-accent-500 text-white hover:bg-accent-600">
              Become a Volunteer
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
