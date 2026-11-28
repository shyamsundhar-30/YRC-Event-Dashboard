import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import StatsCard from '../../components/StatsCard';
import DonationCard from '../../components/DonationCard';
import { FaBox, FaClock, FaCheckCircle, FaHandsHelping } from 'react-icons/fa';

export default function NGODashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('browse');
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [reqForm, setReqForm] = useState({ requestMessage: '', beneficiariesCount: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [dRes, rRes, hRes] = await Promise.all([
        API.get('/donations'), API.get('/requests/my'), API.get('/delivery/history')
      ]);
      setDonations(dRes.data.donations || []);
      setRequests(rRes.data.requests || []);
      setHistory(hRes.data.records || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const handleRequest = async (e) => {
    e.preventDefault();
    if (!reqForm.requestMessage) return toast.error('Please add a message');
    setSubmitting(true);
    try {
      await API.post('/requests', { donationId: modal._id, requestMessage: reqForm.requestMessage, beneficiariesCount: reqForm.beneficiariesCount || modal.servings, requestedQuantity: modal.quantity });
      toast.success('Request submitted!');
      setModal(null); setReqForm({ requestMessage: '', beneficiariesCount: '' });
      fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSubmitting(false); }
  };

  const handleConfirmDelivery = async (req) => {
    try {
      await API.post('/delivery/confirm', { donationId: req.donation?._id, requestId: req._id, feedback: 'Food received. Thank you!', rating: 5 });
      toast.success('Delivery confirmed!');
      fetchData();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const stats = {
    available: donations.length,
    pending: requests.filter(r => r.status === 'pending').length,
    approved: requests.filter(r => r.status === 'approved').length,
    received: history.length,
  };

  const statusBadge = (s) => {
    const c = { pending: 'bg-yellow-100 text-yellow-700', approved: 'bg-green-100 text-green-700', rejected: 'bg-red-100 text-red-700', cancelled: 'bg-gray-100 text-gray-700' };
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${c[s] || 'bg-gray-100'}`}>{s}</span>;
  };

  return (
    <>
      <Navbar />
      <div className="pt-20 pb-12 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-6"><h1 className="text-2xl font-bold text-gray-800">NGO Dashboard</h1><p className="text-gray-500">Welcome, {user?.organizationName || user?.name}</p></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatsCard icon={<FaBox />} label="Available Donations" value={stats.available} color="green" />
            <StatsCard icon={<FaClock />} label="Pending Requests" value={stats.pending} color="orange" />
            <StatsCard icon={<FaCheckCircle />} label="Approved" value={stats.approved} color="blue" />
            <StatsCard icon={<FaHandsHelping />} label="Food Received" value={stats.received} color="purple" />
          </div>

          <div className="bg-white rounded-xl shadow-sm">
            <div className="border-b flex overflow-x-auto">
              {['browse', 'requests', 'history'].map(t => (
                <button key={t} onClick={() => setTab(t)} className={`px-6 py-3 font-medium capitalize whitespace-nowrap ${tab === t ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'}`}>{t === 'browse' ? 'Browse Food' : t === 'requests' ? 'My Requests' : 'History'}</button>
              ))}
            </div>
            <div className="p-6">
              {loading ? <div className="text-center py-10"><div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div></div> : (
                <>
                  {tab === 'browse' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {donations.length === 0 ? <p className="col-span-full text-center text-gray-500 py-10">No available donations</p> :
                        donations.map(d => <DonationCard key={d._id} donation={d} showRequest onRequest={don => setModal(don)} />)}
                    </div>
                  )}
                  {tab === 'requests' && (
                    <div className="space-y-4">
                      {requests.length === 0 ? <p className="text-center text-gray-500 py-10">No requests yet</p> :
                        requests.map(r => (
                          <div key={r._id} className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold text-gray-800">{r.donation?.foodName || 'Food Donation'}</h3>
                                <p className="text-sm text-gray-500">{r.requestMessage}</p>
                                <p className="text-xs text-gray-400 mt-1">Requested: {new Date(r.createdAt).toLocaleDateString()} • Beneficiaries: {r.beneficiariesCount}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                {statusBadge(r.status)}
                                {r.status === 'approved' && r.donation?.status === 'delivered' && (
                                  <button onClick={() => handleConfirmDelivery(r)} className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600">Confirm Receipt</button>
                                )}
                              </div>
                            </div>
                            <button onClick={() => navigate(`/tracking/${r.donation?._id}`)} className="mt-2 text-sm text-green-600 hover:underline">Track →</button>
                          </div>
                        ))}
                    </div>
                  )}
                  {tab === 'history' && (
                    <div className="space-y-4">
                      {history.length === 0 ? <p className="text-center text-gray-500 py-10">No delivery history</p> :
                        history.map(h => (
                          <div key={h._id} className="border rounded-xl p-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <h3 className="font-semibold text-gray-800">{h.foodName}</h3>
                                <p className="text-sm text-gray-500">{h.category} • {h.quantity} {h.quantityUnit} • {h.servings} servings</p>
                                <p className="text-xs text-gray-400">From: {h.donor?.name} • {new Date(h.createdAt).toLocaleDateString()}</p>
                              </div>
                              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">✓ Received</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />

      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Request: {modal.foodName}</h3>
            <form onSubmit={handleRequest} className="space-y-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Message *</label><textarea value={reqForm.requestMessage} onChange={e => setReqForm({...reqForm, requestMessage: e.target.value})} rows={3} className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none" required /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Beneficiaries</label><input type="number" value={reqForm.beneficiariesCount} onChange={e => setReqForm({...reqForm, beneficiariesCount: e.target.value})} className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none" /></div>
              <div className="flex gap-3">
                <button type="submit" disabled={submitting} className="flex-1 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 disabled:opacity-50">{submitting ? 'Submitting...' : 'Submit Request'}</button>
                <button type="button" onClick={() => setModal(null)} className="px-6 py-3 border rounded-xl hover:bg-gray-50">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
