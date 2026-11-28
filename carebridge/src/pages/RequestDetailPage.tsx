import { useParams, Link, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { ArrowLeft, MapPin, Clock, User, Mail, Phone, AlertTriangle, CheckCircle } from 'lucide-react';
import { loadRequests, saveRequests, loadVolunteerActivities, saveVolunteerActivities } from '../data/sampleData';
import Badge, { StatusBadge } from '../components/ui/Badge';

const urgencyLabel: Record<string, string> = { low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' };

export default function RequestDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const requests = useMemo(() => loadRequests(), []);
  const req = requests.find((r) => r.id === id);
  const [offered, setOffered] = useState(false);

  if (!req) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-navy-400 text-lg mb-4">Request not found.</p>
          <Link to="/find-help" className="text-accent-600 font-semibold text-sm">← Back to requests</Link>
        </div>
      </div>
    );
  }

  const handleOffer = () => {
    // Update request status
    const updated = requests.map((r) =>
      r.id === req.id ? { ...r, status: 'in-progress' as const, volunteerId: 'current-user', volunteerName: 'You' } : r
    );
    saveRequests(updated);

    // Add to volunteer activities
    const activities = loadVolunteerActivities();
    activities.push({ requestId: req.id, title: req.title, category: req.category, status: 'accepted', acceptedAt: new Date().toISOString() });
    saveVolunteerActivities(activities);

    setOffered(true);
  };

  return (
    <div className="pt-24 pb-20 bg-cream-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-navy-500 hover:text-navy-700 font-medium mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="bg-white rounded-2xl border border-navy-100 overflow-hidden">
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-navy-100">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-2.5 py-0.5 rounded-full">{req.category}</span>
              <Badge label={urgencyLabel[req.urgency]} level={req.urgency} />
              <StatusBadge status={req.status} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mb-3">{req.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-navy-400">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{req.location}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />Posted {new Date(req.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-navy-700 mb-2">Description</h3>
              <p className="text-navy-600 leading-relaxed">{req.description}</p>
            </div>

            {req.urgency === 'critical' && (
              <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">This is a <strong>critical urgency</strong> request. Immediate assistance is needed.</p>
              </div>
            )}

            <div className="grid sm:grid-cols-3 gap-4 p-5 bg-navy-50 rounded-xl">
              <div className="flex items-center gap-2 text-sm text-navy-600"><User className="w-4 h-4 text-navy-400" />{req.requesterName}</div>
              <div className="flex items-center gap-2 text-sm text-navy-600"><Mail className="w-4 h-4 text-navy-400" />{req.requesterEmail}</div>
              <div className="flex items-center gap-2 text-sm text-navy-600"><Phone className="w-4 h-4 text-navy-400" />{req.requesterPhone}</div>
            </div>

            {req.volunteerName && (
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                <p className="text-sm text-green-700">Volunteer <strong>{req.volunteerName}</strong> is assisting with this request.</p>
              </div>
            )}

            {/* Offer help */}
            {offered ? (
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl anim-fade-up">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                <p className="text-sm text-green-700 font-medium">Thank you! You've offered to help with this request. The requester will be notified.</p>
              </div>
            ) : (
              req.status === 'open' && (
                <button
                  onClick={handleOffer}
                  className="w-full py-3.5 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-all shadow-sm hover:shadow-md"
                >
                  Offer to Help
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
