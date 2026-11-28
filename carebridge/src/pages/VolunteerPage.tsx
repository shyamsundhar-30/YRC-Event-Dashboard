import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Clock, ArrowUpRight, CheckCircle, Eye, ListChecks, HandHeart } from 'lucide-react';
import { loadRequests, loadVolunteerActivities, saveVolunteerActivities, saveRequests } from '../data/sampleData';
import Badge, { StatusBadge } from '../components/ui/Badge';
import SearchBar from '../components/ui/SearchBar';
import type { HelpRequest } from '../types';

const urgencyLabel: Record<string, string> = { low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' };

type Tab = 'browse' | 'accepted' | 'completed';

export default function VolunteerPage() {
  const [tab, setTab] = useState<Tab>('browse');
  const [search, setSearch] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  const requests = useMemo(() => loadRequests(), [refreshKey]);
  const activities = useMemo(() => loadVolunteerActivities(), [refreshKey]);

  const openRequests = useMemo(() => {
    return requests
      .filter((r) => r.status === 'open')
      .filter((r) => !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase()));
  }, [requests, search]);

  const acceptedActs = activities.filter((a) => a.status === 'accepted');
  const completedActs = activities.filter((a) => a.status === 'completed');

  const handleAccept = (req: HelpRequest) => {
    const updated = requests.map((r) => r.id === req.id ? { ...r, status: 'in-progress' as const, volunteerId: 'current-user', volunteerName: 'You' } : r);
    saveRequests(updated);
    const acts = loadVolunteerActivities();
    acts.push({ requestId: req.id, title: req.title, category: req.category, status: 'accepted', acceptedAt: new Date().toISOString() });
    saveVolunteerActivities(acts);
    setRefreshKey((k) => k + 1);
  };

  const handleComplete = (requestId: string) => {
    const acts = loadVolunteerActivities().map((a) => a.requestId === requestId ? { ...a, status: 'completed' as const, completedAt: new Date().toISOString() } : a);
    saveVolunteerActivities(acts);
    const updated = requests.map((r) => r.id === requestId ? { ...r, status: 'completed' as const } : r);
    saveRequests(updated);
    setRefreshKey((k) => k + 1);
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode; count: number }[] = [
    { key: 'browse', label: 'Browse Requests', icon: <Eye className="w-4 h-4" />, count: openRequests.length },
    { key: 'accepted', label: 'Accepted', icon: <HandHeart className="w-4 h-4" />, count: acceptedActs.length },
    { key: 'completed', label: 'Completed', icon: <ListChecks className="w-4 h-4" />, count: completedActs.length },
  ];

  return (
    <div className="pt-24 pb-20 bg-cream-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-2">Volunteer Portal</h1>
            <p className="text-navy-500">Find open requests, offer help, and track your impact.</p>
          </div>
          <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:text-accent-700 transition-colors">
            View Dashboard <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-navy-100 rounded-xl mb-6 max-w-fit">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                tab === t.key ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-500 hover:text-navy-700'
              }`}
            >
              {t.icon} {t.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${tab === t.key ? 'bg-accent-100 text-accent-600' : 'bg-navy-200 text-navy-500'}`}>{t.count}</span>
            </button>
          ))}
        </div>

        {/* Browse tab */}
        {tab === 'browse' && (
          <>
            <div className="mb-5 max-w-md">
              <SearchBar value={search} onChange={setSearch} placeholder="Search open requests..." />
            </div>
            {openRequests.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-navy-100">
                <Heart className="w-10 h-10 text-navy-300 mx-auto mb-3" />
                <p className="text-navy-400">No open requests at the moment.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {openRequests.map((r) => (
                  <div key={r.id} className="bg-white rounded-2xl border border-navy-100 p-6 hover:shadow-lg transition-all">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-2.5 py-0.5 rounded-full">{r.category}</span>
                      <Badge label={urgencyLabel[r.urgency]} level={r.urgency} />
                    </div>
                    <h3 className="text-base font-bold text-navy-900 mb-2 leading-snug">{r.title}</h3>
                    <p className="text-sm text-navy-500 mb-3 line-clamp-2">{r.description}</p>
                    <div className="flex items-center gap-3 text-xs text-navy-400 mb-4">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{r.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{new Date(r.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/find-help/${r.id}`} className="flex-1 py-2.5 text-center rounded-lg border border-navy-200 text-navy-700 text-sm font-semibold hover:bg-navy-50 transition-colors">
                        Details
                      </Link>
                      <button onClick={() => handleAccept(r)} className="flex-1 py-2.5 rounded-lg bg-accent-500 text-white text-sm font-semibold hover:bg-accent-600 transition-colors">
                        Accept
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Accepted tab */}
        {tab === 'accepted' && (
          acceptedActs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-navy-100">
              <HandHeart className="w-10 h-10 text-navy-300 mx-auto mb-3" />
              <p className="text-navy-400">You haven't accepted any requests yet.</p>
              <button onClick={() => setTab('browse')} className="text-accent-600 font-semibold text-sm mt-2">Browse requests</button>
            </div>
          ) : (
            <div className="space-y-3">
              {acceptedActs.map((a) => (
                <div key={a.requestId} className="bg-white rounded-xl border border-navy-100 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-2 py-0.5 rounded-full">{a.category}</span>
                      <StatusBadge status="in-progress" />
                    </div>
                    <h4 className="font-bold text-navy-900">{a.title}</h4>
                    <p className="text-xs text-navy-400 mt-0.5">Accepted {new Date(a.acceptedAt).toLocaleDateString()}</p>
                  </div>
                  <button onClick={() => handleComplete(a.requestId)} className="px-5 py-2.5 rounded-lg bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-colors flex items-center gap-1.5 self-start">
                    <CheckCircle className="w-4 h-4" /> Mark Complete
                  </button>
                </div>
              ))}
            </div>
          )
        )}

        {/* Completed tab */}
        {tab === 'completed' && (
          completedActs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-navy-100">
              <ListChecks className="w-10 h-10 text-navy-300 mx-auto mb-3" />
              <p className="text-navy-400">No completed activities yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {completedActs.map((a) => (
                <div key={a.requestId} className="bg-white rounded-xl border border-navy-100 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-2 py-0.5 rounded-full">{a.category}</span>
                      <StatusBadge status="completed" />
                    </div>
                    <h4 className="font-bold text-navy-900">{a.title}</h4>
                    <p className="text-xs text-navy-400 mt-0.5">Completed {a.completedAt ? new Date(a.completedAt).toLocaleDateString() : ''}</p>
                  </div>
                  <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
