import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🍽️</span>
              <span className="text-xl font-bold">FoodShare</span>
            </div>
            <p className="text-green-200 text-sm leading-relaxed">Don't Waste Food. Share Happiness. A Youth Red Cross initiative to reduce food wastage and feed those in need.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-green-200 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/available-food" className="hover:text-white transition-colors">Available Food</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/impact" className="hover:text-white transition-colors">Our Impact</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Join Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-green-200 text-sm">
              <li className="flex items-center space-x-2"><FaMapMarkerAlt /><span>YRC Office, SRM University, Chennai - 603203</span></li>
              <li className="flex items-center space-x-2"><FaPhone /><span>+91 98765 43210</span></li>
              <li className="flex items-center space-x-2"><FaEnvelope /><span>contact@foodshare.org</span></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-green-200 hover:text-white transition-colors text-xl"><FaFacebook /></a>
              <a href="#" className="text-green-200 hover:text-white transition-colors text-xl"><FaTwitter /></a>
              <a href="#" className="text-green-200 hover:text-white transition-colors text-xl"><FaInstagram /></a>
              <a href="#" className="text-green-200 hover:text-white transition-colors text-xl"><FaLinkedin /></a>
            </div>
            <p className="mt-6 text-green-300 text-xs">A Youth Red Cross (YRC) College Initiative</p>
          </div>
        </div>
        <div className="border-t border-green-700 mt-8 pt-6 text-center text-green-300 text-sm">
          © {new Date().getFullYear()} FoodShare. All rights reserved. Built with ❤️ by YRC Volunteers.
        </div>
      </div>
    </footer>
  );
}
