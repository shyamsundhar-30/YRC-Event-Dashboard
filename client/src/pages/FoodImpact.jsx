import { useEffect, useState } from 'react';
import API from '../utils/api';
import { FaLeaf, FaUtensils, FaUsers, FaRecycle, FaWater, FaCloudSun } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#16a34a','#f97316','#3b82f6','#ec4899','#8b5cf6'];

export default function FoodImpact() {
  const [stats, setStats] = useState(null);
  const [catStats, setCatStats] = useState([]);

  useEffect(() => {
    API.get('/donations/stats/overview').then(r => setStats(r.data.stats)).catch(() => {});
    API.get('/admin/stats/categories').then(r => setCatStats(r.data.categoryStats || [])).catch(() => {});
  }, []);

  const kgSaved = stats ? stats.completedDonations * 15 : 0;
  const co2 = (kgSaved * 2.5).toFixed(0);
  const water = (kgSaved * 170).toFixed(0);

  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Impact</h1>
          <p className="text-xl text-green-100">Every meal saved makes a difference</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: <FaLeaf className="text-green-500" />, val: `${kgSaved} kg`, label: 'Food Saved (est.)' },
              { icon: <FaUtensils className="text-orange-500" />, val: stats?.totalServings || 0, label: 'Meals Distributed' },
              { icon: <FaUsers className="text-blue-500" />, val: stats?.totalServings || 0, label: 'Beneficiaries Helped' },
              { icon: <FaRecycle className="text-purple-500" />, val: stats?.completedDonations || 0, label: 'Successful Donations' },
            ].map((s, i) => (
              <div key={i} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2 flex justify-center">{s.icon}</div>
                <div className="text-2xl font-bold text-gray-800">{s.val}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {catStats.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-white border rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">Donations by Category</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={catStats.map(c => ({ name: c._id, count: c.totalDonations }))}>
                    <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis />
                    <Tooltip /><Bar dataKey="count" fill="#16a34a" radius={[8,8,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white border rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-gray-800 mb-4">Category Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={catStats.map(c => ({ name: c._id, value: c.totalDonations }))} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({name}) => name}>
                      {catStats.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Environmental Impact (Estimates)</h3>
            <p className="text-center text-sm text-gray-500 mb-6">These are approximate estimates based on average food waste impact data.</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                <FaCloudSun className="text-4xl text-yellow-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-800">{co2} kg</div>
                <div className="text-sm text-gray-500">CO₂ Emissions Prevented (est.)</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                <FaWater className="text-4xl text-blue-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-800">{water} L</div>
                <div className="text-sm text-gray-500">Water Footprint Saved (est.)</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                <FaRecycle className="text-4xl text-green-500 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-800">{kgSaved} kg</div>
                <div className="text-sm text-gray-500">Food Waste Diverted (est.)</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
