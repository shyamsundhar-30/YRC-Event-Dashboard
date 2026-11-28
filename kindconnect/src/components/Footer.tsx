import { Heart, ArrowUp } from 'lucide-react';

const footerLinks = {
  'Quick Links': ['Home', 'About', 'Activities', 'Volunteer', 'Gallery', 'Impact', 'Contact'],
  Activities: ['Food Donation', 'Blood Donation', 'Tree Plantation', 'Teaching', 'Beach Cleaning', 'Clothes Donation'],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (href: string) => {
    const id = `#${href.toLowerCase().replace(/ /g, '')}`;
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-primary-500 to-green-500 p-2 rounded-xl">
                <Heart className="w-5 h-5 text-white" fill="white" />
              </div>
              <span className="text-xl font-bold">
                Kind<span className="text-primary-400">Connect</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A student-driven social service platform connecting college students with community
              support activities, volunteering opportunities, and charity events.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors text-sm font-bold text-gray-400 hover:text-white"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-4">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link);
                      }}
                      className="text-gray-400 hover:text-primary-400 text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get the latest updates on our activities and events.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder-gray-500"
              />
              <button className="px-4 py-2.5 bg-primary-600 hover:bg-primary-700 rounded-lg text-sm font-semibold transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} KindConnect. All rights reserved. Made with ❤️ by students.
          </p>
          <button
            onClick={scrollToTop}
            className="p-2 bg-gray-800 hover:bg-primary-600 rounded-lg transition-colors"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
