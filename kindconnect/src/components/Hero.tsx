import { ArrowRight, ChevronDown } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

export default function Hero() {
  const { ref, isInView } = useInView(0.1);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1920&q=80"
          alt="Students volunteering"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary-800/70 to-green-900/70" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400/10 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div
          className={`${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
        >
          <span className="inline-block px-5 py-2 bg-white/15 backdrop-blur-sm text-white text-sm font-medium rounded-full border border-white/20 mb-6">
            🤝 Student-Driven Social Service Platform
          </span>
        </div>

        <h1
          className={`text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 ${
            isInView ? 'animate-fade-in-up delay-100' : 'opacity-0'
          }`}
        >
          Make a Difference.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-primary-300">
            One Act at a Time.
          </span>
        </h1>

        <p
          className={`text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed ${
            isInView ? 'animate-fade-in-up delay-200' : 'opacity-0'
          }`}
        >
          Connect, Volunteer, and Create a Better Community.
          <br className="hidden sm:block" />
          Join thousands of students making real impact in society.
        </p>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center ${
            isInView ? 'animate-fade-in-up delay-300' : 'opacity-0'
          }`}
        >
          <button
            onClick={() => scrollTo('#activities')}
            className="group px-8 py-4 bg-white text-primary-700 font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            Explore Activities
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => scrollTo('#volunteer')}
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-full border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all"
          >
            Join Us
          </button>
        </div>

        {/* Quick stats */}
        <div
          className={`mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto ${
            isInView ? 'animate-fade-in-up delay-500' : 'opacity-0'
          }`}
        >
          {[
            { value: '5,000+', label: 'Volunteers' },
            { value: '200+', label: 'Activities' },
            { value: '50,000+', label: 'People Helped' },
            { value: '10,000+', label: 'Trees Planted' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-white/70 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
