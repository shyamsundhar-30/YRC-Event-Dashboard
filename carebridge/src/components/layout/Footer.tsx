import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

const cols = [
  { title: 'Platform', links: [
    { label: 'Find Help', to: '/find-help' },
    { label: 'Volunteer', to: '/volunteer' },
    { label: 'Request Assistance', to: '/request-help' },
    { label: 'Dashboard', to: '/dashboard' },
  ]},
  { title: 'Company', links: [
    { label: 'About Us', to: '/about' },
    { label: 'Success Stories', to: '/stories' },
    { label: 'Contact', to: '/about' },
  ]},
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center">
                <Heart className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-extrabold">Care<span className="text-accent-400">Bridge</span></span>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-5">
              Connecting people who need help with people ready to make a difference. Building stronger communities, one act of kindness at a time.
            </p>
            <div className="space-y-2.5 text-sm text-navy-300">
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-accent-400" /> hello@carebridge.org</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-accent-400" /> +1 (555) 123-4567</p>
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-accent-400" /> 100 Community Drive</p>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="font-semibold text-white mb-4">{c.title}</h4>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-navy-300 hover:text-accent-400 transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-4">Stay Connected</h4>
            <p className="text-sm text-navy-300 mb-4">Get updates on community impact and volunteer opportunities.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-navy-800 border border-navy-700 text-sm text-white placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500"
              />
              <button className="px-4 py-2.5 rounded-lg bg-accent-500 hover:bg-accent-600 text-sm font-semibold transition-colors whitespace-nowrap">
                Join
              </button>
            </form>
            <div className="flex gap-2.5 mt-5">
              {['Tw', 'Fb', 'In', 'Li'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-lg bg-navy-800 hover:bg-accent-500 flex items-center justify-center text-xs font-bold text-navy-300 hover:text-white transition-all">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-navy-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-navy-400 text-xs">© {new Date().getFullYear()} CareBridge. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-navy-400">
            <a href="#" className="hover:text-accent-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-accent-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
