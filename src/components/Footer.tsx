import { Link } from 'react-router-dom';
import { Heart, Share2, AtSign, ExternalLink, Play, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About YRC', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Impact', href: '#impact' },
  { label: 'Contact', href: '#contact' },
];

const programmes = [
  'Blood Donation Camp',
  'Health Awareness',
  'Tree Plantation',
  'First Aid Training',
  'Community Service',
  'Disaster Relief',
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-950 text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-rose-600 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-black mb-3">Ready to Make a Difference?</h3>
          <p className="text-red-100 mb-8 text-lg">
            Join thousands of volunteers who are already changing lives.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-white text-red-700 font-bold px-8 py-4 rounded-full hover:bg-red-50 transition-all hover:shadow-xl hover:-translate-y-0.5"
          >
            <Heart className="w-5 h-5 fill-red-700" />
            Become a Volunteer Today
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/50">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>
              <div>
                <div className="font-black text-xl text-white">YRC</div>
                <div className="text-gray-400 text-xs">Youth Red Cross</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Empowering students to serve humanity, build leadership, and create lasting change in communities across Tamil Nadu.
            </p>
            <div className="text-red-400 font-semibold italic text-sm mb-6">"Not Me, But You."</div>
            <div className="flex gap-3">
              {[
                { icon: Share2, href: '#', label: 'Facebook' },
                { icon: AtSign, href: '#', label: 'Instagram' },
                { icon: ExternalLink, href: '#', label: 'Twitter' },
                { icon: Play, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-gray-800 hover:bg-red-600 text-gray-400 hover:text-white rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-gray-400 hover:text-red-400 text-sm transition-colors hover:translate-x-1 inline-block transition-transform duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Our Programmes</h4>
            <ul className="space-y-3">
              {programmes.map((p) => (
                <li key={p}>
                  <span className="text-gray-400 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wider">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>123 College Road, Pallikaranai,<br />Chennai – 600 100, Tamil Nadu</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-red-500 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-red-400 transition-colors">+91 98765 43210</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-red-500 flex-shrink-0" />
                <a href="mailto:yrc@ourcollege.edu.in" className="hover:text-red-400 transition-colors">yrc@ourcollege.edu.in</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} Youth Red Cross — Our College. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Serve Humanity. Save Lives. Spread Hope.
          </p>
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 text-gray-400 hover:text-red-400 text-sm font-medium transition-colors group"
          >
            Back to Top
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
