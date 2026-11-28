import { FaCheck, FaCircle } from 'react-icons/fa';

const STEPS = [
  { key: 'created', label: 'Donation Created' },
  { key: 'requested', label: 'Food Requested' },
  { key: 'approved', label: 'Request Approved' },
  { key: 'assigned', label: 'Volunteer Assigned' },
  { key: 'collected', label: 'Food Collected' },
  { key: 'delivered', label: 'Food Delivered' },
  { key: 'completed', label: 'Delivery Confirmed' },
];

const statusToStep = { available: 0, requested: 1, approved: 2, assigned: 3, collected: 4, delivered: 5, completed: 6 };

export default function TrackingTimeline({ status, timeline = [] }) {
  const currentStep = statusToStep[status] ?? 0;

  return (
    <div className="space-y-0">
      {STEPS.map((step, i) => {
        const done = i <= currentStep;
        const isCurrent = i === currentStep;
        const ev = timeline.find(t => t.event?.toLowerCase().includes(step.key));
        return (
          <div key={step.key} className="flex items-start">
            <div className="flex flex-col items-center mr-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${done ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'} ${isCurrent ? 'ring-4 ring-green-200 animate-pulse-slow' : ''}`}>
                {done ? <FaCheck size={12} /> : <FaCircle size={8} />}
              </div>
              {i < STEPS.length - 1 && <div className={`w-0.5 h-12 ${done ? 'bg-green-400' : 'bg-gray-200'}`} />}
            </div>
            <div className="pb-8">
              <p className={`font-semibold ${done ? 'text-green-700' : 'text-gray-400'}`}>{step.label}</p>
              {ev?.timestamp && <p className="text-xs text-gray-500 mt-1">{new Date(ev.timestamp).toLocaleString()}</p>}
              {ev?.details && <p className="text-xs text-gray-500">{ev.details}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
