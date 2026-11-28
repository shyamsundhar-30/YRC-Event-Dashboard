import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import StatsCard from '../../components/StatsCard';
import { FaClipboardList, FaTruck, FaCheckCircle, FaClock } from 'react-icons/fa';

export default function VolunteerDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState('active');
  const [assignments, setAssignments] = useState([]);
  const [stats, setStats] = useState({ totalAssignments: 0, completedDeliveries: 0, pendingAssignments: 0, totalHoursLogged: 0 });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [aRes, sRes] = await Promise.all([API.get('/volunteers/assignments'), API.get('/volunteers/stats')]);
      setAssignments(aRes.data.assignments || []);
      setStats(sRes.data.stats || {});
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const updatePickup = async (id, status) => {
    try { await API.put(`/volunteers/${id}/pickup-status`, { pickupStatus: status }); toast.success(`Pickup: ${status}`); fetchData(); }
    catch (e) { toast.error(e.response?.data?.message || 'Error'); }
  };

  const updateDelivery = async (id, status) => {
    try { await API.put(`/volunteers/${id}/delivery-status`, { deliveryStatus: status }); toast.success(`Delivery: ${status}`); fetchData(); }
    catch (e) { toast.error(e.response?.data?.message || 'Error'); }
  };

  const logHours = async (id) => {
    const hours = prompt('Enter hours worked:');
    if (!hours) return;
    try { await API.put(`/volunteers/${id}/log-hours`, { hoursLogged: parseFloat(hours) }); toast.success('Hours logged!'); fetchData(); }
    catch (e) { toast.error(e.response?.data?.message || 'Error'); }
  };

  const active = assignments.filter(a => a.deliveryStatus !== 'delivered');
  const completed = assignments.filter(a => a.deliveryStatus === 'delivered');

  const statusBadge = (label, color) => <span className={`px-2 py-1 rounded-full text-xs font-semibold ${color}`}>{label}</span>;

  return (
    <>
      <Navbar />
      <div className="pt-20 pb-12 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-6"><h1 className="text-2xl font-bold text-gray-800">Volunteer Dashboard</h1><p className="text-gray-500">Welcome, {user?.name}</p></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatsCard icon={<FaClipboardList />} label="Total Assignments" value={stats.totalAssignments} color="green" />
            <StatsCard icon={<FaClock />} label="Pending Tasks" value={stats.pendingAssignments} color="orange" />
            <StatsCard icon={<FaCheckCircle />} label="Completed" value={stats.completedDeliveries} color="blue" />
            <StatsCard icon={<FaTruck />} label="Hours Logged" value={stats.totalHoursLogged || 0} color="purple" />
          </div>

          <div className="bg-white rounded-xl shadow-sm">
            <div className="border-b flex">
              {['active', 'completed', 'hours'].map(t => (
                <button key={t} onClick={() => setTab(t)} className={`px-6 py-3 font-medium capitalize ${tab === t ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'}`}>{t === 'hours' ? 'Hours Log' : t}</button>
              ))}
            </div>
            <div className="p-6">
              {loading ? <div className="text-center py-10"><div className="w-8 h-8 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div></div> : (
                <>
                  {tab === 'active' && (
                    <div className="space-y-4">
                      {active.length === 0 ? <p className="text-center text-gray-500 py-10">No active assignments</p> :
                        active.map(a => (
                          <div key={a._id} className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                              <div>
                                <h3 className="font-semibold text-gray-800">{a.donation?.foodName || 'Food Pickup'}</h3>
                                <p className="text-sm text-gray-500">{a.donation?.category} • {a.donation?.quantity} {a.donation?.quantityUnit}</p>
                                <p className="text-xs text-gray-400 mt-1">📍 Pickup: {a.donation?.pickupAddress}, {a.donation?.pickupCity}</p>
                                {a.request?.requester && <p className="text-xs text-gray-400">🏢 Deliver to: {a.request.requester.organizationName || a.request.requester.name} - {a.request.requester.address}, {a.request.requester.city}</p>}
                                {a.donation?.donor && <p className="text-xs text-gray-400">📞 Donor: {a.donation.donor.name} ({a.donation.donor.phone})</p>}
                              </div>
                              <div className="flex flex-col gap-1">
                                {statusBadge(`Pickup: ${a.pickupStatus}`, a.pickupStatus === 'collected' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700')}
                                {statusBadge(`Delivery: ${a.deliveryStatus}`, a.deliveryStatus === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700')}
                              </div>
                            </div>
                            <div className="mt-3 flex gap-2 flex-wrap">
                              {a.pickupStatus === 'pending' && <button onClick={() => updatePickup(a._id, 'en_route')} className="bg-blue-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-600">🚗 Start Pickup</button>}
                              {a.pickupStatus === 'en_route' && <button onClick={() => updatePickup(a._id, 'collected')} className="bg-green-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-green-600">✅ Mark Collected</button>}
                              {a.pickupStatus === 'collected' && a.deliveryStatus === 'pending' && <button onClick={() => updateDelivery(a._id, 'en_route')} className="bg-blue-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-600">🚗 Start Delivery</button>}
                              {a.deliveryStatus === 'en_route' && <button onClick={() => updateDelivery(a._id, 'delivered')} className="bg-green-500 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-green-600">✅ Mark Delivered</button>}
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                  {tab === 'completed' && (
                    <div className="space-y-4">
                      {completed.length === 0 ? <p className="text-center text-gray-500 py-10">No completed deliveries</p> :
                        completed.map(a => (
                          <div key={a._id} className="border rounded-xl p-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <h3 className="font-semibold text-gray-800">{a.donation?.foodName}</h3>
                                <p className="text-sm text-gray-500">Delivered: {a.deliveryTime ? new Date(a.deliveryTime).toLocaleString() : 'N/A'} • Hours: {a.hoursLogged || 0}</p>
                                {a.volunteerNotes && <p className="text-xs text-gray-400 mt-1">Notes: {a.volunteerNotes}</p>}
                              </div>
                              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">✓ Completed</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                  {tab === 'hours' && (
                    <div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead><tr className="border-b text-left text-gray-500"><th className="py-2 px-3">Food</th><th className="py-2 px-3">Date</th><th className="py-2 px-3">Hours</th><th className="py-2 px-3">Action</th></tr></thead>
                          <tbody>
                            {assignments.map(a => (
                              <tr key={a._id} className="border-b hover:bg-gray-50">
                                <td className="py-2 px-3 font-medium">{a.donation?.foodName}</td>
                                <td className="py-2 px-3">{new Date(a.createdAt).toLocaleDateString()}</td>
                                <td className="py-2 px-3">{a.hoursLogged || 0}h</td>
                                <td className="py-2 px-3"><button onClick={() => logHours(a._id)} className="text-green-600 hover:underline text-sm">Log Hours</button></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="mt-4 text-sm text-gray-500">Total Hours: <span className="font-bold text-green-600">{stats.totalHoursLogged || 0} hours</span></p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
