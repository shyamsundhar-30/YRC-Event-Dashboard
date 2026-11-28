export default function StatsCard({ icon, label, value, color = 'green' }) {
  const colors = {
    green: 'border-green-500 bg-green-50 text-green-700',
    orange: 'border-orange-500 bg-orange-50 text-orange-700',
    blue: 'border-blue-500 bg-blue-50 text-blue-700',
    purple: 'border-purple-500 bg-purple-50 text-purple-700',
    red: 'border-red-500 bg-red-50 text-red-700',
    yellow: 'border-yellow-500 bg-yellow-50 text-yellow-700',
    indigo: 'border-indigo-500 bg-indigo-50 text-indigo-700',
  };
  return (
    <div className={`rounded-xl shadow-md p-5 border-l-4 ${colors[color] || colors.green} bg-white hover:shadow-lg transition-all duration-300`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="text-3xl opacity-80">{icon}</div>
      </div>
    </div>
  );
}
