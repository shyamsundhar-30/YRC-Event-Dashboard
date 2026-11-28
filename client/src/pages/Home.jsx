import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../utils/api';
import DonationCard from '../components/DonationCard';
import { FaUserPlus, FaUtensils, FaHandshake, FaTruck, FaHeart, FaUsers, FaBox, FaQuoteLeft } from 'react-icons/fa';

export default function Home() {
  const [stats, setStats] = useState({ totalDonations: 0, completedDonations: 0, totalServings: 0, availableDonations: 0 });
  const [donations, setDonations] = useState([]);
  const [userCount, setUserCount] = useState({ donors: 0, ngos: 0, volunteers: 0 });

  useEffect(() => {
    API.get('/donations/stats/overview').then(r => setStats(r.data.stats)).catch(() => {});
    API.get('/donations?limit=4').then(r => setDonations(r.data.donations || [])).catch(() => {});
    API.get('/admin/stats').then(r => { const u = r.data.stats?.users; if (u) setUserCount(u); }).catch(() => {});
  }, []);

  const stories = [
    { quote: "FoodShare helped us feed 200 children at our orphanage with fresh food from local restaurants. What a wonderful initiative!", name: "Meena Devi", role: "Director, Hope Foundation" },
    { quote: "As a restaurant owner, I always felt bad about wasting leftover food. FoodShare made it easy to donate and make a difference.", name: "Rajesh Kumar", role: "Owner, Green Leaf Restaurant" },
    { quote: "Volunteering with FoodShare YRC has been the most fulfilling experience of my college life. Every delivery brings joy.", name: "Priya Sharma", role: "YRC Volunteer, 3rd Year" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">🍚</div>
          <div className="absolute top-20 right-20 text-7xl">🥗</div>
          <div className="absolute bottom-20 left-1/4 text-6xl">🍞</div>
          <div className="absolute bottom-10 right-10 text-8xl">🥕</div>
          <div className="absolute top-1/2 left-1/2 text-9xl">❤️</div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fadeIn">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">Save Food, <span className="text-orange-400">Feed Lives</span></h1>
            <p className="text-xl md:text-2xl text-green-100 mb-4 font-light">Don't Waste Food. Share Happiness.</p>
            <p className="text-lg text-green-200 mb-10 max-w-2xl mx-auto">Connect surplus food from restaurants, hotels and events with NGOs, shelters and people who need it most. A Youth Red Cross initiative.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donate" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">🍽️ Donate Food</Link>
              <Link to="/available-food" className="bg-white hover:bg-gray-50 text-green-700 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">🔍 Find Food</Link>
              <Link to="/register" className="border-2 border-white hover:bg-white hover:text-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1">🤝 Become a Volunteer</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 -mt-8 relative z-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <FaBox className="text-green-500" />, value: stats.totalDonations, label: 'Total Donations' },
              { icon: <FaHeart className="text-red-500" />, value: stats.totalServings, label: 'People Served' },
              { icon: <FaUsers className="text-blue-500" />, value: userCount.donors || stats.completedDonations, label: 'Active Donors' },
              { icon: <FaTruck className="text-orange-500" />, value: stats.completedDonations, label: 'Deliveries Done' },
            ].map((s, i) => (
              <div key={i} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors animate-countUp" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="text-3xl mb-2 flex justify-center">{s.icon}</div>
                <div className="text-3xl font-extrabold text-gray-800">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">How It Works</h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">Simple 4-step process to save food and feed lives</p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <FaUserPlus />, title: 'Register', desc: 'Sign up as a Donor, NGO, or Volunteer', color: 'bg-green-500' },
              { icon: <FaUtensils />, title: 'List Food', desc: 'Donors list surplus food with details', color: 'bg-orange-500' },
              { icon: <FaHandshake />, title: 'Request & Match', desc: 'NGOs browse and request available food', color: 'bg-blue-500' },
              { icon: <FaTruck />, title: 'Deliver & Feed', desc: 'Volunteers collect and deliver food', color: 'bg-purple-500' },
            ].map((step, i) => (
              <div key={i} className="text-center group animate-slideUp" style={{ animationDelay: `${i * 200}ms` }}>
                <div className={`w-16 h-16 ${step.color} text-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>{step.icon}</div>
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">Step {i + 1}: {step.title}</h3>
                  <p className="text-gray-500 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Donations */}
      {donations.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Featured Donations</h2>
            <p className="text-center text-gray-500 mb-12">Fresh food available for distribution right now</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {donations.slice(0, 4).map(d => <DonationCard key={d._id} donation={d} />)}
            </div>
            <div className="text-center mt-10">
              <Link to="/available-food" className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-md">View All Available Food →</Link>
            </div>
          </div>
        </section>
      )}

      {/* Success Stories */}
      <section className="py-20 bg-green-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stories.map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all">
                <FaQuoteLeft className="text-green-300 text-2xl mb-4" />
                <p className="text-gray-600 italic mb-6 leading-relaxed">"{s.quote}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">{s.name[0]}</div>
                  <div className="ml-3">
                    <p className="font-semibold text-gray-800">{s.name}</p>
                    <p className="text-sm text-gray-500">{s.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join the Movement</h2>
          <p className="text-xl text-orange-100 mb-8">Every meal shared is a life touched. Be a part of the change.</p>
          <Link to="/register" className="bg-white text-orange-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all shadow-lg inline-block">Get Started Today →</Link>
        </div>
      </section>
    </div>
  );
}
