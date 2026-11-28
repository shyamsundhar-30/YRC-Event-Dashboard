import { FaHeart, FaLeaf, FaShieldAlt, FaUsers } from 'react-icons/fa';

export default function About() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About FoodShare</h1>
          <p className="text-xl text-green-100">A Youth Red Cross initiative to bridge the gap between surplus food and hunger.</p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-4">FoodShare is a platform created by the Youth Red Cross (YRC) chapter to tackle food wastage at the community level. We believe that no food should go to waste while people go hungry.</p>
            <p className="text-gray-600 leading-relaxed">Our platform connects food donors — restaurants, hotels, college hostels, event organizers and individuals — with NGOs, shelters and orphanages that serve communities in need. YRC volunteers coordinate the pickup and delivery.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: <FaHeart className="text-red-500" />, title: 'Compassion', desc: 'Serving those in need with dignity' },
              { icon: <FaLeaf className="text-green-500" />, title: 'Sustainability', desc: 'Reducing food waste and environmental impact' },
              { icon: <FaShieldAlt className="text-blue-500" />, title: 'Food Safety', desc: 'Ensuring quality and safety standards' },
              { icon: <FaUsers className="text-orange-500" />, title: 'Community', desc: 'Building a network of caring individuals' },
            ].map((v, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-3 flex justify-center">{v.icon}</div>
                <h3 className="font-bold text-gray-800">{v.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YRC */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Youth Red Cross & FoodShare</h2>
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <p className="text-gray-600 leading-relaxed mb-4">The Youth Red Cross (YRC) is the youth wing of the Indian Red Cross Society. It operates in colleges across India with the mission of service to humanity.</p>
            <p className="text-gray-600 leading-relaxed mb-4">FoodShare was born from the YRC's commitment to social welfare. Our college volunteers dedicate their time and energy to collect surplus food and ensure it reaches those who need it most.</p>
            <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-bold text-green-800 mb-2">🛡️ Food Safety Guidelines</h3>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• All donated food must be freshly prepared and properly stored</li>
                <li>• Donors must declare food safety compliance before listing</li>
                <li>• Food must be collected before the safe deadline expires</li>
                <li>• Volunteers follow hygiene protocols during transportation</li>
                <li>• Expired or unsafe food listings are automatically removed</li>
                <li>• Temperature-sensitive items must be properly packaged</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Get in Touch</h2>
          <p className="text-gray-500 mb-8">Have questions or want to collaborate? Reach out to us.</p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-50 rounded-xl"><p className="text-2xl mb-2">📧</p><p className="font-semibold">Email</p><p className="text-sm text-gray-500">contact@foodshare.org</p></div>
            <div className="p-6 bg-gray-50 rounded-xl"><p className="text-2xl mb-2">📞</p><p className="font-semibold">Phone</p><p className="text-sm text-gray-500">+91 98765 43210</p></div>
            <div className="p-6 bg-gray-50 rounded-xl"><p className="text-2xl mb-2">📍</p><p className="font-semibold">Address</p><p className="text-sm text-gray-500">YRC Office, SRM University, Chennai</p></div>
          </div>
        </div>
      </section>
    </div>
  );
}
