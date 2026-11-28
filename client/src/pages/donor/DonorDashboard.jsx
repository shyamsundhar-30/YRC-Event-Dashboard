import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import StatsCard from '../../components/StatsCard';
import { FaBox, FaClipboardList, FaClock, FaCheckCircle, FaPlus, FaTrash } from 'react-icons/fa';

export default function DonorDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('donations');
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [dRes] = await Promise.all([API.get('/donations/my')]);
      setDonations(dRes.data.donations || []);
    } catch {}
    setLoading(false);
  };

  const fetchRequests = async (donationId) => {
    try {
      const r = await API.get(`/requests/donation/${donationId}`);
      setRequests(r.data.requests || []);
    } catch {}
  };

  useEffect(() => { fetchData(); }, []);

  const handleApprove = async (id) => { try { await API.put(`/requests/${id}/approve`); toast.success('Request approved!'); fetchData(); } catch (e) { toast.error(e.response?.data?.message || 'Error'); } };
  const handleReject = async (id) => { try { await API.put(`/requests/${id}/reject`, { rejectionReason: 'Not available' }); toast.success('Request rejected'); fetchData(); } catch (e) { toast.error(e.response?.data?.message || 'Error'); } };
  const handleDelete = async (id) => { if (!confirm('Delete this donation?')) return; try { await API.delete(`/donations/${id}`); toast.success('Deleted'); fetchData(); } catch (e) { toast.error(e.response?.data?.message || 'Error'); } };

  const stats = {
    total: donations.length,
    available: donations.filter(d => d.status === 'available').length,
    pending: donations.reduce((s, d) => s + (d.requestCount || 0), 0),
    completed: donations.filter(d => d.status === 'completed').length,
  };

  const statusBadge = (s) => {
    const c = { available: 'bg-green-100 text-green-700', requested: 'bg-yellow-100 text-yellow-700', approved: 'bg-blue-100 text-blue-700', assigned: 'bg-indigo-100 text-indigo-700', collected: 'bg-purple-100 text-purple-700', delivered: 'bg-teal-100 text-teal-700', completed: 'bg-emerald-100 text-emerald-700', expired: 'bg-red-100 text-red-700', cancelled: 'bg-gray-100 text-gray-700' };
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${c[s] || 'bg-gray-100'}`}>{s}</span>;
  };

  return (
    <>
      <Navbar />
      <div className="pt-20 pb-12 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Donor Dashboard</h1>
              <p className="text-gray-500">Welcome, {user?.organizationName || user?.name}</p>
            </div>
            <button onClick={() => navigate('/donate')} className="bg-green-600 text-white px-6 py-2.5 rounded-xl hover:bg-green-700 transition-colors font-medium flex items-center gap-2"><FaPlus /> New Donation</button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatsCard icon={<FaBox />} label="Total Donations" value={stats.total} color="green" />
            <StatsCard icon={<FaClipboardList />} label="Active Listings" value={stats.available} color="blue" />
            <StatsCard icon={<FaClock />} label="Pending Requests" value={stats.pending} color="orange" />
            <StatsCard icon={<FaCheckCircle />} label="Completed" value={stats.completed} color="purple" />
          </div>

          <div className="bg-white rounded-xl shadow-sm">
            <div className="border-b flex">
              {['donations', 'history'].map(t => (
                <button key={t} onClick={() => setTab(t)} className={`px-6 py-3 font-medium capitalize ${tab === t ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:text-gray-700'}`}>{t === 'donations' ? 'My Donations' : 'History'}</button>
              ))}
            </div>
            <div className="p-6">
              {loading ? <div className="text-center py-10"><div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div></div> : (
                <div className="space-y-4">
                  {(tab === 'history' ? donations.filter(d => d.status === 'completed') : donations).map(d => (
                    <div key={d._id} className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-800">{d.foodName}</h3>
                          <p className="text-sm text-gray-500">{d.category} • {d.quantity} {d.quantityUnit} • {d.servings} servings</p>
                          <p className="text-xs text-gray-400 mt-1">Created: {new Date(d.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {statusBadge(d.status)}
                          {d.requestCount > 0 && <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-semibold">{d.requestCount} requests</span>}
                        </div>
                      </div>
                      <div className="mt-3 flex gap-2 flex-wrap">
                        <button onClick={() => navigate(`/tracking/${d._id}`)} className="text-sm px-3 py-1 bg-green-50 text-green-700 rounded-lg hover:bg-green-100">View Details</button>
                        {d.requestCount > 0 && d.status !== 'completed' && (
                          <button onClick={async () => { await fetchRequests(d._id); setTab('requests-' + d._id); }} className="text-sm px-3 py-1 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100">View Requests</button>
                        )}
                        {['available', 'requested'].includes(d.status) && (
                          <button onClick={() => handleDelete(d._id)} className="text-sm px-3 py-1 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 flex items-center gap-1"><FaTrash size={10} /> Delete</button>
                        )}
                      </div>
                      {tab === 'requests-' + d._id && requests.length > 0 && (
                        <div className="mt-4 border-t pt-4 space-y-3">
                          <h4 className="font-medium text-gray-700">Requests:</h4>
                          {requests.map(r => (
                            <div key={r._id} className="bg-gray-50 p-3 rounded-lg flex justify-between items-center">
                              <div>
                                <p className="font-medium text-sm">{r.requester?.organizationName || r.requester?.name}</p>
                                <p className="text-xs text-gray-500">{r.requestMessage}</p>
                                <p className="text-xs text-gray-400">Beneficiaries: {r.beneficiariesCount}</p>
                              </div>
                              <div className="flex gap-2">
                                {r.status === 'pending' ? (
                                  <>
                                    <button onClick={() => handleApprove(r._id)} className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600">Approve</button>
                                    <button onClick={() => handleReject(r._id)} className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600">Reject</button>
                                  </>
                                ) : statusBadge(r.status)}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {donations.length === 0 && <p className="text-center text-gray-500 py-10">No donations yet. Create your first donation!</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
