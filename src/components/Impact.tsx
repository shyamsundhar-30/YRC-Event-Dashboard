import { useEffect, useRef, useState } from 'react';
import { Users, Heart, Calendar, Globe, TrendingUp, Info } from 'lucide-react';
import { impactStats } from '../data';
import { useCounter } from '../hooks/useCounter';

const icons = [Users, Heart, Calendar, Globe];

function StatCard({
  stat,
  icon: Icon,
  delay,
}: {
  stat: (typeof impactStats)[0];
  icon: typeof Users;
  delay: number;
}) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCounter(stat.value, 2500, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${stat.bgColor} mb-5 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-7 h-7 ${stat.color}`} />
      </div>

      <div className="flex items-end gap-1 mb-2">
        <span className={`text-5xl font-black ${stat.color} leading-none`}>
          {count.toLocaleString()}
        </span>
        <span className={`text-3xl font-black ${stat.color} mb-1`}>{stat.suffix}</span>
      </div>

      <h3 className="font-bold text-gray-900 text-lg mb-2">{stat.label}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{stat.description}</p>

      {/* Progress bar */}
      <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r from-red-500 to-rose-400 transition-all duration-2000`}
          style={{ width: started ? '100%' : '0%', transition: 'width 2.5s ease-out' }}
        />
      </div>
    </div>
  );
}

export default function Impact() {
  return (
    <section id="impact" className="py-20 lg:py-28 bg-gradient-to-br from-red-900 via-red-800 to-rose-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-700/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-700/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold text-sm px-4 py-2 rounded-full border border-white/20 mb-4">
            <TrendingUp className="w-4 h-4" />
            Our Impact
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Making a Real{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-200 to-rose-200">
              Difference
            </span>
          </h2>
          <p className="text-red-200 text-lg max-w-2xl mx-auto">
            Numbers that reflect our commitment to humanity. Every statistic represents a life touched,
            a community served, and a volunteer empowered.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {impactStats.map((stat, idx) => (
            <StatCard
              key={stat.id}
              stat={stat}
              icon={icons[idx % icons.length]}
              delay={idx * 100}
            />
          ))}
        </div>

        {/* Sample data notice */}
        <div className="flex items-center justify-center gap-2 text-red-200/70 text-sm">
          <Info className="w-4 h-4 flex-shrink-0" />
          <p>* These are sample figures representing our collective achievements since 2010.</p>
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <div className="glass-effect inline-block rounded-3xl px-10 py-10 max-w-3xl">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-4">
              Be Part of the Next Chapter
            </h3>
            <p className="text-red-200 mb-8 leading-relaxed">
              Every volunteer adds to this impact. Join us and help us reach even more communities,
              donate more blood, and touch more lives.
            </p>
            <a
              href="/register"
              className="inline-flex items-center gap-2 bg-white text-red-700 font-bold px-8 py-4 rounded-full hover:bg-red-50 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5"
            >
              <Heart className="w-5 h-5 fill-red-700" />
              Join As a Volunteer
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
