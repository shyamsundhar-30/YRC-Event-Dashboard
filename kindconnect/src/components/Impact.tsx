import { Users, Award, Heart, TreePine } from 'lucide-react';
import { useInView, useCountUp } from '../hooks/useAnimations';

const stats = [
  { icon: Users, label: 'Total Volunteers', value: 5000, suffix: '+', color: 'from-primary-500 to-indigo-500', bg: 'bg-primary-50' },
  { icon: Award, label: 'Activities Completed', value: 200, suffix: '+', color: 'from-green-500 to-emerald-500', bg: 'bg-green-50' },
  { icon: Heart, label: 'People Helped', value: 50000, suffix: '+', color: 'from-rose-500 to-pink-500', bg: 'bg-rose-50' },
  { icon: TreePine, label: 'Trees Planted', value: 10000, suffix: '+', color: 'from-amber-500 to-orange-500', bg: 'bg-amber-50' },
];

function StatCard({ stat, isInView, delay }: { stat: typeof stats[0]; isInView: boolean; delay: number }) {
  const count = useCountUp(stat.value, 2500, isInView);

  return (
    <div
      className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 text-center ${
        isInView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={`inline-flex p-3 rounded-xl ${stat.bg} mb-5`}>
        <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
          <stat.icon className="w-7 h-7 text-white" />
        </div>
      </div>
      <div className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div className="text-gray-500 font-medium">{stat.label}</div>
    </div>
  );
}

export default function Impact() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="impact" className="py-20 md:py-28 bg-gradient-to-br from-primary-50 via-white to-green-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Small Acts, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-green-600">Big Impact</span>
          </h2>
          <p className="text-lg text-gray-600">
            Together, we've achieved incredible milestones that continue to inspire and grow.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <StatCard key={stat.label} stat={stat} isInView={isInView} delay={idx * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
