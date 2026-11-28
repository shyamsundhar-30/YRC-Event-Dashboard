import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FaUtensils, FaHandsHelping, FaBuilding } from 'react-icons/fa';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', role: '', address: '', city: '', state: '',
    organizationName: '', organizationType: '', registrationNumber: '', description: '', website: ''
  });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const roles = [
    { key: 'donor', label: 'Food Donor', desc: 'Restaurant, Hotel, Individual', icon: <FaUtensils /> },
    { key: 'ngo', label: 'NGO / Receiver', desc: 'Organization distributing food', icon: <FaBuilding /> },
    { key: 'volunteer', label: 'YRC Volunteer', desc: 'Help collect and deliver food', icon: <FaHandsHelping /> },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.role) return toast.error('Please fill all required fields');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-6">
            <span className="text-4xl">🍽️</span>
            <h2 className="text-2xl font-bold text-gray-800 mt-2">Join FoodShare</h2>
            <p className="text-gray-500 mt-1">Create your account</p>
          </div>

          {step === 1 ? (
            <div>
              <p className="text-center text-gray-600 font-medium mb-6">Choose your role</p>
              <div className="space-y-3">
                {roles.map(r => (
                  <button key={r.key} onClick={() => { set('role', r.key); setStep(2); }}
                    className={`w-full flex items-center space-x-4 p-4 border-2 rounded-xl transition-all hover:border-green-500 hover:bg-green-50 ${form.role === r.key ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
                    <div className="text-green-600 text-2xl">{r.icon}</div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">{r.label}</p>
                      <p className="text-sm text-gray-500">{r.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <button type="button" onClick={() => setStep(1)} className="text-green-600 text-sm hover:underline">← Change role ({form.role})</button>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input value={form.name} onChange={e => set('name', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
                  <input type="password" value={form.password} onChange={e => set('password', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" required minLength={6} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input value={form.phone} onChange={e => set('phone', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input value={form.city} onChange={e => set('city', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <input value={form.state} onChange={e => set('state', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input value={form.address} onChange={e => set('address', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
                </div>
                {(form.role === 'donor' || form.role === 'ngo') && (
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Organization Name</label>
                    <input value={form.organizationName} onChange={e => set('organizationName', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
                  </div>
                )}
                {form.role === 'donor' && (
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Organization Type</label>
                    <select value={form.organizationType} onChange={e => set('organizationType', e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none">
                      <option value="">Select type</option>
                      <option value="restaurant">Restaurant</option>
                      <option value="hotel">Hotel</option>
                      <option value="hostel">Hostel</option>
                      <option value="event_organizer">Event Organizer</option>
                      <option value="individual">Individual</option>
                    </select>
                  </div>
                )}
              </div>
              <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 shadow-md">
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}
          <p className="text-center text-gray-500 mt-6">Already have an account? <Link to="/login" className="text-green-600 font-semibold hover:underline">Login</Link></p>
        </div>
      </div>
    </div>
  );
}
