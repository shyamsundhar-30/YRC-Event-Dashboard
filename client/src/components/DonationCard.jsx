import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaClock, FaUtensils, FaUsers } from 'react-icons/fa';

const categoryColors = {
  'Cooked Food': 'bg-orange-100 text-orange-700',
  'Packaged Food': 'bg-blue-100 text-blue-700',
  'Fruits': 'bg-pink-100 text-pink-700',
  'Vegetables': 'bg-green-100 text-green-700',
  'Bakery Items': 'bg-yellow-100 text-yellow-700',
};
const statusColors = {
  available: 'bg-green-100 text-green-700',
  requested: 'bg-yellow-100 text-yellow-700',
  approved: 'bg-blue-100 text-blue-700',
  assigned: 'bg-indigo-100 text-indigo-700',
  collected: 'bg-purple-100 text-purple-700',
  delivered: 'bg-teal-100 text-teal-700',
  completed: 'bg-emerald-100 text-emerald-700',
  expired: 'bg-red-100 text-red-700',
  cancelled: 'bg-gray-100 text-gray-700',
};

export default function DonationCard({ donation, onRequest, showRequest = false }) {
  const navigate = useNavigate();
  const isExpired = new Date(donation.expiryTime) < new Date();
  const hoursLeft = Math.max(0, Math.round((new Date(donation.expiryTime) - new Date()) / 3600000));
  const imgSrc = donation.foodImage ? `http://localhost:5000${donation.foodImage}` : null;

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1 border border-gray-100">
      <div className="h-48 relative overflow-hidden">
        {imgSrc ? (
          <img src={imgSrc} alt={donation.foodName} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
            <FaUtensils className="text-white text-4xl opacity-50" />
          </div>
        )}
        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[donation.category] || 'bg-gray-100 text-gray-700'}`}>{donation.category}</span>
        <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[donation.status] || 'bg-gray-100'}`}>{donation.status}</span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{donation.foodName}</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center space-x-2"><FaUtensils className="text-green-500" /><span>{donation.quantity} {donation.quantityUnit}</span><span className="text-gray-400">•</span><FaUsers className="text-orange-500" /><span>{donation.servings} servings</span></div>
          <div className="flex items-center space-x-2"><FaMapMarkerAlt className="text-red-500" /><span className="truncate">{donation.pickupCity || donation.pickupAddress}</span></div>
          <div className="flex items-center space-x-2">
            <FaClock className={isExpired ? 'text-red-500' : hoursLeft < 3 ? 'text-yellow-500' : 'text-green-500'} />
            <span className={isExpired ? 'text-red-600 font-semibold' : hoursLeft < 3 ? 'text-yellow-600' : ''}>
              {isExpired ? 'Expired' : `${hoursLeft}h left`}
            </span>
          </div>
          {donation.donor && <p className="text-xs text-gray-500">By: {donation.donor.organizationName || donation.donor.name}</p>}
        </div>
        <div className="mt-4 flex space-x-2">
          {showRequest && !isExpired && donation.status === 'available' && (
            <button onClick={() => onRequest?.(donation)} className="flex-1 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors font-medium text-sm">Request Food</button>
          )}
          <button onClick={() => navigate(`/tracking/${donation._id}`)} className="flex-1 bg-green-50 text-green-700 py-2 rounded-lg hover:bg-green-100 transition-colors font-medium text-sm border border-green-200">View Details</button>
        </div>
      </div>
    </div>
  );
}
