import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../utils/api';
import TrackingTimeline from '../components/TrackingTimeline';
import { FaUtensils, FaMapMarkerAlt, FaClock, FaUsers } from 'react-icons/fa';

export default function DonationTracking() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/delivery/tracking/${id}`)
      .then(r => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="pt-24 text-center"><div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div></div>;
  if (!data?.donation) return <div className="pt-24 text-center text-gray-500">Donation not found</div>;

  const d = data.donation;
  const imgSrc = d.foodImage ? `http://localhost:5000${d.foodImage}` : null;

  return (
    <div className="pt-20 pb-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Donation Tracking</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-md p-6">
            {imgSrc && <img src={imgSrc} alt={d.foodName} className="w-full h-48 object-cover rounded-xl mb-4" />}
            <h2 className="text-xl font-bold text-gray-800 mb-4">{d.foodName}</h2>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center space-x-2"><FaUtensils className="text-green-500" /><span>{d.category} • {d.quantity} {d.quantityUnit}</span></div>
              <div className="flex items-center space-x-2"><FaUsers className="text-orange-500" /><span>{d.servings} servings</span></div>
              <div className="flex items-center space-x-2"><FaMapMarkerAlt className="text-red-500" /><span>{d.pickupAddress}, {d.pickupCity}</span></div>
              <div className="flex items-center space-x-2"><FaClock className="text-blue-500" /><span>Deadline: {new Date(d.expiryTime).toLocaleString()}</span></div>
              {d.donor && <p className="text-gray-500">Donor: {d.donor.organizationName || d.donor.name}</p>}
              {d.specialInstructions && <p className="bg-yellow-50 p-3 rounded-lg text-yellow-800 text-xs">📝 {d.specialInstructions}</p>}
            </div>
            {data.requests?.length > 0 && (
              <div className="mt-6 border-t pt-4">
                <h3 className="font-semibold text-gray-800 mb-2">Requests</h3>
                {data.requests.map(r => (
                  <div key={r._id} className="bg-gray-50 p-3 rounded-lg mb-2 text-sm">
                    <p className="font-medium">{r.requester?.organizationName || r.requester?.name}</p>
                    <p className="text-gray-500">{r.requestMessage}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${r.status === 'approved' ? 'bg-green-100 text-green-700' : r.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{r.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Tracking Status</h3>
            <TrackingTimeline status={d.status} timeline={data.timeline || []} />
          </div>
        </div>
      </div>
    </div>
  );
}
