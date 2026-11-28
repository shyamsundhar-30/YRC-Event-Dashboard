import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Clock, ArrowUpRight, Filter, X } from 'lucide-react';
import { loadRequests } from '../data/sampleData';
import { CATEGORIES } from '../types';
import type { HelpRequest, Category } from '../types';
import SearchBar from '../components/ui/SearchBar';
import { StatusBadge } from '../components/ui/Badge';
import Badge from '../components/ui/Badge';

const urgencyLabel: Record<string, string> = { low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' };

function RequestCard({ req }: { req: HelpRequest }) {
  return (
    <div className="bg-white rounded-2xl border border-navy-100 p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-2.5 py-0.5 rounded-full">{req.category}</span>
        <Badge label={urgencyLabel[req.urgency]} level={req.urgency} />
        <StatusBadge status={req.status} />
      </div>
      <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-accent-600 transition-colors leading-snug">{req.title}</h3>
      <p className="text-sm text-navy-500 leading-relaxed mb-4 line-clamp-2">{req.description}</p>
      <div className="flex flex-wrap items-center gap-4 text-xs text-navy-400 mb-5">
        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{req.location}</span>
        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{new Date(req.createdAt).toLocaleDateString()}</span>
      </div>
      <Link
        to={`/find-help/${req.id}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 hover:text-accent-700 hover:gap-2.5 transition-all"
      >
        View Details <ArrowUpRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export default function FindHelpPage() {
  const [searchParams] = useSearchParams();
  const presetCat = searchParams.get('category') || '';
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>(presetCat);
  const [urgency, setUrgency] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);

  const requests = useMemo(() => loadRequests(), []);

  const filtered = useMemo(() => {
    return requests.filter((r) => {
      if (search && !r.title.toLowerCase().includes(search.toLowerCase()) && !r.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (category && r.category !== category) return false;
      if (urgency && r.urgency !== urgency) return false;
      if (status && r.status !== status) return false;
      return true;
    });
  }, [requests, search, category, urgency, status]);

  const clearFilters = () => { setCategory(''); setUrgency(''); setStatus(''); setSearch(''); };
  const hasFilters = category || urgency || status || search;

  return (
    <div className="pt-24 pb-20 bg-cream-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-2">Community Help Requests</h1>
          <p className="text-navy-500">Browse open requests from people in your community who need support.</p>
        </div>

        {/* Search + Filter toggle */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder="Search requests by title or description..." />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
              showFilters ? 'bg-navy-900 text-white border-navy-900' : 'bg-white border-navy-200 text-navy-700 hover:bg-navy-50'
            }`}
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        {/* Filter bar */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-navy-100 p-5 mb-6 anim-fade-up">
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-navy-600 mb-1.5">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-navy-200 text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-accent-500">
                  <option value="">All Categories</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-600 mb-1.5">Urgency</label>
                <select value={urgency} onChange={(e) => setUrgency(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-navy-200 text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-accent-500">
                  <option value="">Any Urgency</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-600 mb-1.5">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-navy-200 text-sm text-navy-700 focus:outline-none focus:ring-2 focus:ring-accent-500">
                  <option value="">Any Status</option>
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
            {hasFilters && (
              <button onClick={clearFilters} className="mt-3 text-xs text-accent-600 font-semibold flex items-center gap-1 hover:text-accent-700">
                <X className="w-3.5 h-3.5" /> Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Results */}
        <p className="text-sm text-navy-500 mb-5">{filtered.length} request{filtered.length !== 1 ? 's' : ''} found</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-navy-100">
            <p className="text-navy-400 text-lg mb-2">No matching requests found.</p>
            <button onClick={clearFilters} className="text-accent-600 font-semibold text-sm">Clear filters</button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((r) => <RequestCard key={r.id} req={r} />)}
          </div>
        )}
      </div>
    </div>
  );
}
