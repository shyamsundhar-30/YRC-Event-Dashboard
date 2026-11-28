import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import toast from 'react-hot-toast';

export default function CreateDonation() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [form, setForm] = useState({
    foodName: '', category: '', quantity: '', quantityUnit: 'kg', servings: '',
    preparationTime: '', expiryTime: '', pickupAddress: '', pickupCity: '', pickupState: '',
    specialInstructions: '', safetyDeclaration: false, foodImage: null
  });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) { set('foodImage', file); setImagePreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.foodName || !form.category || !form.quantity || !form.pickupAddress || !form.pickupCity || !form.pickupState) return toast.error('Please fill all required fields');
    if (!form.safetyDeclaration) return toast.error('Please confirm the food safety declaration');
    if (!form.expiryTime) return toast.error('Please set an expiry time');
    if (new Date(form.expiryTime) < new Date()) return toast.error('Expiry time must be in the future');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== '') fd.append(k, v); });
      await API.post('/donations', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Donation created successfully!');
      navigate('/donor/dashboard');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to create donation'); }
    finally { setLoading(false); }
  };

  return (
    <div className="pt-20 pb-12 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Donate Food</h1>
        <p className="text-gray-500 mb-8">List your surplus food and help feed those in need</p>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Food Name *</label>
              <input value={form.foodName} onChange={e => set('foodName', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder="e.g., Vegetable Biryani" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select value={form.category} onChange={e => set('category', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" required>
                <option value="">Select category</option>
                <option>Cooked Food</option><option>Packaged Food</option><option>Fruits</option><option>Vegetables</option><option>Bakery Items</option>
              </select>
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity *</label>
                <input type="number" value={form.quantity} onChange={e => set('quantity', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" required min="1" />
              </div>
              <div className="w-28">
                <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                <select value={form.quantityUnit} onChange={e => set('quantityUnit', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none">
                  <option value="kg">kg</option><option value="items">items</option><option value="plates">plates</option><option value="packets">packets</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Servings (people it can serve) *</label>
              <input type="number" value={form.servings} onChange={e => set('servings', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" required min="1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preparation Date & Time</label>
              <input type="datetime-local" value={form.preparationTime} onChange={e => set('preparationTime', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Safe Collection Deadline *</label>
              <input type="datetime-local" value={form.expiryTime} onChange={e => set('expiryTime', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Address *</label>
              <input value={form.pickupAddress} onChange={e => set('pickupAddress', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
              <input value={form.pickupCity} onChange={e => set('pickupCity', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
              <input value={form.pickupState} onChange={e => set('pickupState', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
              <textarea value={form.specialInstructions} onChange={e => set('specialInstructions', e.target.value)} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder="Storage instructions, allergen info, etc." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Food Image</label>
              <input type="file" accept="image/*" onChange={handleImage} className="w-full text-sm" />
              {imagePreview && <img src={imagePreview} alt="Preview" className="mt-3 h-40 object-cover rounded-xl" />}
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <h3 className="font-bold text-green-800 mb-2">🛡️ Food Safety Guidelines</h3>
            <ul className="text-sm text-green-700 space-y-1 mb-4">
              <li>• Food must be freshly prepared and properly stored</li>
              <li>• Perishable food must be collected within the safe deadline</li>
              <li>• Food must not be spoiled, contaminated, or expired</li>
              <li>• Containers must be clean and food-grade</li>
            </ul>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" checked={form.safetyDeclaration} onChange={e => set('safetyDeclaration', e.target.checked)} className="w-5 h-5 text-green-600 rounded border-gray-300" />
              <span className="text-sm font-medium text-gray-700">I confirm that this food is freshly prepared, properly stored, and safe for consumption.</span>
            </label>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors disabled:opacity-50 shadow-md">
            {loading ? 'Creating Donation...' : '🍽️ Create Food Donation'}
          </button>
        </form>
      </div>
    </div>
  );
}
