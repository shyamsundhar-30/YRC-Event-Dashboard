import { useMemo } from 'react';
import { FileText, CheckCircle, Users, Clock, TrendingUp } from 'lucide-react';
import { loadRequests, loadVolunteerActivities } from '../data/sampleData';
import { CATEGORIES } from '../types';
import { useInView } from '../hooks/useAnimations';

export default function DashboardPage() {
  const { ref, visible } = useInView(0.05);
  const requests = useMemo(() => loadRequests(), []);
  const activities = useMemo(() => loadVolunteerActivities(), []);

  const total = requests.length;
  const completed = requests.filter((r) => r.status === 'completed').length;
  const inProgress = requests.filter((r) => r.status === 'in-progress').length;
  const pending = requests.filter((r) => r.status === 'open').length;
  const activeVols = new Set(requests.filter((r) => r.volunteerId).map((r) => r.volunteerId)).size + activities.length;

  const catCounts = CATEGORIES.map((cat) => ({
    name: cat,
    count: requests.filter((r) => r.category === cat).length,
  })).sort((a, b) => b.count - a.count);

  const maxCatCount = Math.max(...catCounts.map((c) => c.count), 1);

  const stats = [
    { icon: <FileText className="w-5 h-5" />, label: 'Total Requests', value: total, color: 'bg-blue-50 text-blue-600' },
    { icon: <CheckCircle className="w-5 h-5" />, label: 'Completed', value: completed, color: 'bg-green-50 text-green-600' },
    { icon: <Users className="w-5 h-5" />, label: 'Active Volunteers', value: activeVols, color: 'bg-accent-50 text-accent-600' },
    { icon: <Clock className="w-5 h-5" />, label: 'Pending', value: pending, color: 'bg-amber-50 text-amber-600' },
  ];

  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  const inProgressRate = total > 0 ? Math.round((inProgress / total) * 100) : 0;

  return (
    <div className="pt-24 pb-20 bg-cream-50 min-h-screen">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mb-10 ${visible ? 'anim-fade-up' : 'opacity-0'}`}>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-2">Dashboard</h1>
          <p className="text-navy-500">Overview of community impact and platform activity.</p>
        </div>

        {/* Stat cards */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 ${visible ? 'anim-fade-up d1' : 'opacity-0'}`}>
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-navy-100 p-5 hover:shadow-lg transition-all">
              <div className={`inline-flex p-2 rounded-xl ${s.color} mb-3`}>{s.icon}</div>
              <div className="text-3xl font-extrabold text-navy-900">{s.value}</div>
              <div className="text-xs text-navy-500 font-medium mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Progress section */}
          <div className={`bg-white rounded-2xl border border-navy-100 p-6 ${visible ? 'anim-fade-up d2' : 'opacity-0'}`}>
            <h3 className="text-lg font-bold text-navy-900 mb-5 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-accent-500" /> Progress Overview</h3>
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-navy-600 font-medium">Completion Rate</span>
                  <span className="text-navy-900 font-bold">{completionRate}%</span>
                </div>
                <div className="h-3 bg-navy-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full transition-all duration-1000" style={{ width: `${completionRate}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-navy-600 font-medium">In Progress</span>
                  <span className="text-navy-900 font-bold">{inProgressRate}%</span>
                </div>
                <div className="h-3 bg-navy-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-400 to-purple-500 rounded-full transition-all duration-1000" style={{ width: `${inProgressRate}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-navy-600 font-medium">Open Requests</span>
                  <span className="text-navy-900 font-bold">{total > 0 ? Math.round((pending / total) * 100) : 0}%</span>
                </div>
                <div className="h-3 bg-navy-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-1000" style={{ width: `${total > 0 ? (pending / total) * 100 : 0}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Category breakdown */}
          <div className={`bg-white rounded-2xl border border-navy-100 p-6 ${visible ? 'anim-fade-up d3' : 'opacity-0'}`}>
            <h3 className="text-lg font-bold text-navy-900 mb-5">Requests by Category</h3>
            <div className="space-y-4">
              {catCounts.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-navy-600 font-medium truncate pr-3">{c.name}</span>
                    <span className="text-navy-900 font-bold shrink-0">{c.count}</span>
                  </div>
                  <div className="h-2.5 bg-navy-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent-400 to-accent-500 rounded-full transition-all duration-1000"
                      style={{ width: `${(c.count / maxCatCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent requests */}
        <div className={`mt-6 bg-white rounded-2xl border border-navy-100 p-6 ${visible ? 'anim-fade-up d4' : 'opacity-0'}`}>
          <h3 className="text-lg font-bold text-navy-900 mb-4">Recent Requests</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-navy-500 font-semibold border-b border-navy-100">
                  <th className="pb-3 pr-4">Title</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Urgency</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-50">
                {requests.slice(0, 5).map((r) => (
                  <tr key={r.id} className="hover:bg-navy-50/50 transition-colors">
                    <td className="py-3 pr-4 font-medium text-navy-800 max-w-[200px] truncate">{r.title}</td>
                    <td className="py-3 pr-4 text-navy-500">{r.category}</td>
                    <td className="py-3 pr-4 capitalize text-navy-500">{r.urgency}</td>
                    <td className="py-3 pr-4 capitalize text-navy-500">{r.status.replace('-', ' ')}</td>
                    <td className="py-3 text-navy-400">{new Date(r.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
