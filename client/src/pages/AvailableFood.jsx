import { useEffect, useState } from 'react';
import API from '../utils/api';
import DonationCard from '../components/DonationCard';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FaSearch } from 'react-icons/fa';

export default function AvailableFood() {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const [modal, setModal] = useState(null);
  const [reqForm, setReqForm] = useState({ requestMessage: '', beneficiariesCount: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchDonations = () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    if (sort) params.append('sort', sort);
    API.get(`/donations?${params}`).then(r => setDonations(r.data.donations || [])).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchDonations(); }, [category, sort]);

  const handleRequest = async (e) => {
    e.preventDefault();
    if (!reqForm.requestMessage) return toast.error('Please add a message');
    setSubmitting(true);
    try {
      await API.post('/requests', { donationId: modal._id, requestMessage: reqForm.requestMessage, beneficiariesCount: reqForm.beneficiariesCount || modal.servings, requestedQuantity: modal.quantity });
      toast.success('Food request submitted!');
      setModal(null);
      setReqForm({ requestMessage: '', beneficiariesCount: '' });
      fetchDonations();
    } catch (err) { toast.error(err.response?.data?.message || 'Request failed'); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="pt-20 pb-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Available Food Donations</h1>
        <p className="text-gray-500 mb-8">Browse and request surplus food available for distribution</p>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-8 flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[200px] relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && fetchDonations()} placeholder="Search food, city..." className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
          </div>
          <select value={category} onChange={e => setCategory(e.target.value)} className="px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none">
            <option value="">All Categories</option>
            <option>Cooked Food</option><option>Packaged Food</option><option>Fruits</option><option>Vegetables</option><option>Bakery Items</option>
          </select>
          <select value={sort} onChange={e => setSort(e.target.value)} className="px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none">
            <option value="">Newest First</option><option value="expiry">Expiring Soon</option><option value="servings">Most Servings</option><option value="oldest">Oldest First</option>
          </select>
          <button onClick={fetchDonations} className="bg-green-600 text-white px-6 py-2.5 rounded-xl hover:bg-green-700 transition-colors font-medium">Search</button>
        </div>

        {loading ? (
          <div className="text-center py-20"><div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div></div>
        ) : donations.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm"><p className="text-2xl mb-2">🍽️</p><p className="text-gray-500">No donations available right now.</p></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {donations.map(d => <DonationCard key={d._id} donation={d} showRequest={user?.role === 'ngo'} onRequest={(don) => setModal(don)} />)}
          </div>
        )}
      </div>

      {/* Request Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Request: {modal.foodName}</h3>
            <form onSubmit={handleRequest} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message to Donor *</label>
                <textarea value={reqForm.requestMessage} onChange={e => setReqForm({...reqForm, requestMessage: e.target.value})} rows={3} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder="Why do you need this food?" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Beneficiaries Count</label>
                <input type="number" value={reqForm.beneficiariesCount} onChange={e => setReqForm({...reqForm, beneficiariesCount: e.target.value})} className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" placeholder={modal.servings} />
              </div>
              <div className="flex space-x-3">
                <button type="submit" disabled={submitting} className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 disabled:opacity-50">{submitting ? 'Submitting...' : 'Submit Request'}</button>
                <button type="button" onClick={() => setModal(null)} className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
