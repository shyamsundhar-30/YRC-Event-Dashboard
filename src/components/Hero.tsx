import { Link } from 'react-router-dom';
import { Heart, ArrowDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useCounter } from '../hooks/useCounter';

const stats = [
  { label: 'Volunteers', value: 500, suffix: '+' },
  { label: 'Events', value: 25, suffix: '+' },
  { label: 'Lives Impacted', value: 1000, suffix: '+' },
];

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCounter(value, 2000, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="glass-effect rounded-2xl px-6 py-4 text-center min-w-[140px]">
      <div className="text-3xl md:text-4xl font-black text-white">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-red-200 font-medium mt-1">{label}</div>
    </div>
  );
}

export default function Hero() {
  const handleExploreEvents = () => {
    document.querySelector('#events')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/90 via-red-800/85 to-rose-900/90" />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl float-element" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl float-element-2" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-900/20 rounded-full blur-3xl" />

      {/* Floating icons */}
      <div className="absolute top-24 right-16 opacity-20 float-element-3 hidden lg:block">
        <Heart className="w-16 h-16 text-white fill-white" />
      </div>
      <div className="absolute bottom-32 left-16 opacity-15 float-element hidden lg:block">
        <div className="w-12 h-12 border-4 border-white/40 rounded-full" />
      </div>
      <div className="absolute top-1/3 right-1/4 opacity-10 float-element-2 hidden lg:block">
        <div className="w-8 h-8 bg-white/30 rounded-lg rotate-45" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 pt-28">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium px-5 py-2 rounded-full mb-8 hover:bg-white/15 transition-colors">
          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
          Youth Red Cross — Serving Since 2010
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
          Youth Red Cross
          <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-rose-200 to-pink-300">
            Serving Humanity
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-red-100/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          Be the Reason Someone Smiles. Join Us in Making a Difference — one life, one community, one act of kindness at a time.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={handleExploreEvents}
            className="inline-flex items-center justify-center gap-2 bg-white text-red-700 font-bold px-8 py-4 rounded-full hover:bg-red-50 transition-all duration-300 hover:shadow-2xl hover:shadow-white/20 hover:-translate-y-1 text-base"
          >
            <Heart className="w-5 h-5 fill-red-700" />
            Explore Events
          </button>
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/60 text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 hover:border-white transition-all duration-300 hover:-translate-y-1 text-base backdrop-blur-sm"
          >
            Become a Volunteer
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-white/70 text-xs font-medium tracking-widest uppercase">Scroll</span>
          <ArrowDown className="w-5 h-5 text-white animate-bounce" />
        </div>
      </div>
    </section>
  );
}
