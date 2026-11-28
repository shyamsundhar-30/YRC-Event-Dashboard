import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import StatsCard from '../../components/StatsCard';
import { FaUsers, FaBox, FaTruck, FaClock, FaBuilding, FaHandsHelping, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const COLORS = ['#16a34a','#f97316','#3b82f6','#ec4899','#8b5cf6'];

export default function AdminDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [catData, setCatData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userFilter, setUserFilter] = useState('');
  const [assignModal, setAssignModal] = useState(null);
  const [selectedVol, setSelectedVol] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [sRes, mRes, cRes] = await Promise.all([API.get('/admin/stats'), API.get('/admin/stats/monthly'), API.get('/admin/stats/categories')]);
      setStats(sRes.data.stats);
      const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      setMonthlyData((mRes.data.monthlyDonations || []).map(m => ({ name: months[m._id.month - 1], donations: m.count, servings: m.totalServings })));
      setCatData((cRes.data.categoryStats || []).map(c => ({ name: c._id, value: c.totalDonations })));
    } catch {}
    setLoading(false);
  };

  const fetchUsers = async () => { try { const r = await API.get(`/admin/users?role=${userFilter}&limit=100`); setUsers(r.data.users || []); } catch {} };
  const fetchDonations = async () => { try { const r = await API.get('/donations?status=&limit=100'); setDonations(r.data.donations || []); } catch {} };
  const fetchRequests = async () => { try { const r = await API.get('/requests/pending'); setRequests(r.data.requests || []); } catch {} };
  const fetchVolunteers = async () => { try { const r = await API.get('/volunteers/available'); setVolunteers(r.data.volunteers || []); } catch {} };
  const fetchComplaints = async () => { try { const r = await API.get('/complaints'); setComplaints(r.data.complaints || []); } catch {} };

  useEffect(() => { fetchData(); }, []);
  useEffect(() => { if (tab === 'users') fetchUsers(); }, [tab, userFilter]);
  useEffect(() => { if (tab === 'donations') fetchDonations(); }, [tab]);
  useEffect(() => { if (tab === 'requests') { fetchRequests(); fetchVolunteers(); } }, [tab]);
  useEffect(() => { if (tab === 'volunteers') fetchVolunteers(); }, [tab]);
  useEffect(() => { if (tab === 'complaints') fetchComplaints(); }, [tab]);

  const verifyNGO = async (id, status) => { try { await API.put(`/admin/users/${id}/verify`, { verificationStatus: status }); toast.success(`NGO ${status}`); fetchUsers(); } catch (e) { toast.error(e.response?.data?.message || 'Error'); } };
  const toggleActive = async (id, isActive) => { try { await API.put(`/admin/users/${id}/status`, { isActive }); toast.success(isActive ? 'Activated' : 'Deactivated'); fetchUsers(); } catch (e) { toast.error(e.response?.data?.message || 'Error'); } };
  const approveReq = async (id) => { try { await API.put(`/requests/${id}/approve`); toast.success('Approved!'); fetchRequests(); fetchData(); } catch (e) { toast.error(e.response?.data?.message || 'Error'); } };
  const rejectReq = async (id) => { try { await API.put(`/requests/${id}/reject`, { rejectionReason: 'Rejected by admin' }); toast.success('Rejected'); fetchRequests(); } catch (e) { toast.error(e.response?.data?.message || 'Error'); } };
  const assignVolunteer = async () => {
    if (!selectedVol || !assignModal) return toast.error('Select a volunteer');
    try {
      await API.post('/volunteers/assign', { volunteerId: selectedVol, donationId: assignModal.donation?._id, requestId: assignModal._id });
      toast.success('Volunteer assigned!'); setAssignModal(null); setSelectedVol(''); fetchRequests(); fetchData();
    } catch (e) { toast.error(e.response?.data?.message || 'Error'); }
  };
  const resolveComplaint = async (id) => { try { await API.put(`/complaints/${id}/resolve`, { resolution: 'Resolved by admin' }); toast.success('Resolved'); fetchComplaints(); } catch (e) { toast.error(e.response?.data?.message || 'Error'); } };
  const exportCSV = (type) => { window.open(`http://localhost:5000/api/admin/reports/export?type=${type}`, '_blank'); };

  const s = stats;
  const roleBadge = (r) => { const c = { donor: 'bg-green-100 text-green-700', ngo: 'bg-blue-100 text-blue-700', volunteer: 'bg-purple-100 text-purple-700', admin: 'bg-red-100 text-red-700' }; return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${c[r] || 'bg-gray-100'}`}>{r}</span>; };

  return (
    <>
      <Navbar />
      <div className="pt-20 pb-12 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <div><h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1><p className="text-gray-500">YRC Coordinator Panel</p></div>
            <div className="flex gap-2">
              <button onClick={() => exportCSV('donations')} className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-green-700">📥 Export Donations</button>
              <button onClick={() => exportCSV('users')} className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700">📥 Export Users</button>
            </div>
          </div>

          {s && (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
              <StatsCard icon={<FaUsers />} label="Donors" value={s.users?.donors || 0} color="green" />
              <StatsCard icon={<FaBuilding />} label="NGOs" value={s.users?.ngos || 0} color="blue" />
              <StatsCard icon={<FaHandsHelping />} label="Volunteers" value={s.users?.volunteers || 0} color="purple" />
              <StatsCard icon={<FaBox />} label="Donations" value={s.donations?.total || 0} color="orange" />
              <StatsCard icon={<FaCheckCircle />} label="Completed" value={s.donations?.completed || 0} color="green" />
              <StatsCard icon={<FaClock />} label="Pending Req" value={s.requests?.pending || 0} color="yellow" />
              <StatsCard icon={<FaTruck />} label="Deliveries" value={s.deliveries?.confirmed || 0} color="indigo" />
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm">
            <div className="border-b flex overflow-x-auto">
              {['overview', 'users', 'donations', 'requests', 'volunteers', 'complaints'].map(t => (
                <button key={t} onClick={() => setTab(t)} className={`px-5 py-3 font-medium capitalize whitespace-nowrap text-sm ${tab === t ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'}`}>{t}</button>
              ))}
            </div>
            <div className="p-6">
              {loading && tab === 'overview' ? <div className="text-center py-10"><div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div></div> : (
                <>
                  {tab === 'overview' && (
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="border rounded-xl p-4">
                        <h3 className="font-bold text-gray-800 mb-4">Monthly Donations</h3>
                        <ResponsiveContainer width="100%" height={250}>
                          <BarChart data={monthlyData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="donations" fill="#16a34a" radius={[8,8,0,0]} /></BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="border rounded-xl p-4">
                        <h3 className="font-bold text-gray-800 mb-4">Category Distribution</h3>
                        <ResponsiveContainer width="100%" height={250}>
                          <PieChart><Pie data={catData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({name, value}) => `${name}: ${value}`}>
                            {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                          </Pie><Tooltip /></PieChart>
                        </ResponsiveContainer>
                      </div>
                      {s && (
                        <div className="md:col-span-2 border rounded-xl p-4">
                          <h3 className="font-bold text-gray-800 mb-4">Platform Summary</h3>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div className="bg-gray-50 p-3 rounded-lg"><p className="text-gray-500">Total Servings Delivered</p><p className="text-xl font-bold text-green-600">{s.deliveries?.totalServingsDelivered || 0}</p></div>
                            <div className="bg-gray-50 p-3 rounded-lg"><p className="text-gray-500">Volunteer Hours</p><p className="text-xl font-bold text-purple-600">{s.volunteers?.totalHoursLogged || 0}h</p></div>
                            <div className="bg-gray-50 p-3 rounded-lg"><p className="text-gray-500">Open Complaints</p><p className="text-xl font-bold text-red-600">{s.complaints?.open || 0}</p></div>
                            <div className="bg-gray-50 p-3 rounded-lg"><p className="text-gray-500">Expired Donations</p><p className="text-xl font-bold text-orange-600">{s.donations?.expired || 0}</p></div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {tab === 'users' && (
                    <div>
                      <div className="flex gap-2 mb-4">
                        {['', 'donor', 'ngo', 'volunteer'].map(r => (
                          <button key={r} onClick={() => setUserFilter(r)} className={`px-4 py-1.5 rounded-lg text-sm font-medium ${userFilter === r ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{r || 'All'}</button>
                        ))}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead><tr className="border-b text-left text-gray-500"><th className="py-2 px-3">Name</th><th className="py-2 px-3">Email</th><th className="py-2 px-3">Role</th><th className="py-2 px-3">Status</th><th className="py-2 px-3">Actions</th></tr></thead>
                          <tbody>{users.map(u => (
                            <tr key={u._id} className="border-b hover:bg-gray-50">
                              <td className="py-2 px-3 font-medium">{u.name}</td>
                              <td className="py-2 px-3 text-gray-500">{u.email}</td>
                              <td className="py-2 px-3">{roleBadge(u.role)}</td>
                              <td className="py-2 px-3">
                                <span className={`px-2 py-0.5 rounded-full text-xs ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{u.isActive ? 'Active' : 'Inactive'}</span>
                                {u.role === 'ngo' && <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${u.isVerified ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{u.isVerified ? 'Verified' : 'Unverified'}</span>}
                              </td>
                              <td className="py-2 px-3 flex gap-1">
                                {u.role === 'ngo' && !u.isVerified && <button onClick={() => verifyNGO(u._id, 'verified')} className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">Verify</button>}
                                <button onClick={() => toggleActive(u._id, !u.isActive)} className={`text-xs px-2 py-1 rounded ${u.isActive ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}>{u.isActive ? 'Deactivate' : 'Activate'}</button>
                              </td>
                            </tr>
                          ))}</tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {tab === 'donations' && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead><tr className="border-b text-left text-gray-500"><th className="py-2 px-3">Food</th><th className="py-2 px-3">Category</th><th className="py-2 px-3">Qty</th><th className="py-2 px-3">Donor</th><th className="py-2 px-3">Status</th><th className="py-2 px-3">Date</th></tr></thead>
                        <tbody>{donations.map(d => (
                          <tr key={d._id} className="border-b hover:bg-gray-50">
                            <td className="py-2 px-3 font-medium">{d.foodName}</td>
                            <td className="py-2 px-3">{d.category}</td>
                            <td className="py-2 px-3">{d.quantity} {d.quantityUnit}</td>
                            <td className="py-2 px-3">{d.donor?.name}</td>
                            <td className="py-2 px-3"><span className={`px-2 py-0.5 rounded-full text-xs capitalize ${d.status === 'available' ? 'bg-green-100 text-green-700' : d.status === 'completed' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{d.status}</span></td>
                            <td className="py-2 px-3 text-gray-500">{new Date(d.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))}</tbody>
                      </table>
                    </div>
                  )}

                  {tab === 'requests' && (
                    <div className="space-y-4">
                      {requests.length === 0 ? <p className="text-center text-gray-500 py-10">No pending requests</p> :
                        requests.map(r => (
                          <div key={r._id} className="border rounded-xl p-4">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                              <div>
                                <h3 className="font-semibold">{r.donation?.foodName}</h3>
                                <p className="text-sm text-gray-500">Requested by: {r.requester?.organizationName || r.requester?.name}</p>
                                <p className="text-xs text-gray-400">{r.requestMessage} • Beneficiaries: {r.beneficiariesCount}</p>
                              </div>
                              <div className="flex gap-2">
                                <button onClick={() => approveReq(r._id)} className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm">Approve</button>
                                <button onClick={() => rejectReq(r._id)} className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm">Reject</button>
                                {r.status === 'approved' || r.donation?.status === 'approved' ? (
                                  <button onClick={() => { setAssignModal(r); fetchVolunteers(); }} className="bg-purple-500 text-white px-3 py-1 rounded-lg text-sm">Assign Volunteer</button>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}

                  {tab === 'volunteers' && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead><tr className="border-b text-left text-gray-500"><th className="py-2 px-3">Name</th><th className="py-2 px-3">Email</th><th className="py-2 px-3">Phone</th><th className="py-2 px-3">City</th><th className="py-2 px-3">Active Tasks</th></tr></thead>
                        <tbody>{volunteers.map(v => (
                          <tr key={v._id} className="border-b hover:bg-gray-50">
                            <td className="py-2 px-3 font-medium">{v.name}</td>
                            <td className="py-2 px-3 text-gray-500">{v.email}</td>
                            <td className="py-2 px-3">{v.phone}</td>
                            <td className="py-2 px-3">{v.city}</td>
                            <td className="py-2 px-3"><span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">{v.activeAssignments}</span></td>
                          </tr>
                        ))}</tbody>
                      </table>
                    </div>
                  )}

                  {tab === 'complaints' && (
                    <div className="space-y-4">
                      {complaints.length === 0 ? <p className="text-center text-gray-500 py-10">No complaints</p> :
                        complaints.map(c => (
                          <div key={c._id} className="border rounded-xl p-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold">{c.subject}</h3>
                                <p className="text-sm text-gray-500">{c.description}</p>
                                <p className="text-xs text-gray-400">By: {c.reporter?.name} • Type: {c.type}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${c.status === 'open' ? 'bg-red-100 text-red-700' : c.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{c.status}</span>
                                {c.status === 'open' && <button onClick={() => resolveComplaint(c._id)} className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm">Resolve</button>}
                              </div>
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

      {assignModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setAssignModal(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Assign Volunteer</h3>
            <p className="text-sm text-gray-500 mb-4">Food: {assignModal.donation?.foodName}</p>
            <select value={selectedVol} onChange={e => setSelectedVol(e.target.value)} className="w-full px-4 py-2.5 border rounded-xl mb-4 focus:ring-2 focus:ring-green-500 outline-none">
              <option value="">Select a volunteer</option>
              {volunteers.map(v => <option key={v._id} value={v._id}>{v.name} - {v.city} ({v.activeAssignments} active)</option>)}
            </select>
            <div className="flex gap-3">
              <button onClick={assignVolunteer} className="flex-1 bg-purple-600 text-white py-2.5 rounded-xl font-semibold hover:bg-purple-700">Assign</button>
              <button onClick={() => setAssignModal(null)} className="px-6 py-2.5 border rounded-xl hover:bg-gray-50">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
