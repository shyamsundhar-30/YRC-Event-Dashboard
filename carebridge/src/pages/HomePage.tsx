import { Link } from 'react-router-dom';
import {
  Search, ArrowRight, Users, CheckCircle, Building2, Heart,
  Utensils, GraduationCap, Stethoscope, UserRound, Siren, Landmark,
  Sparkles, ArrowUpRight, Quote, ChevronRight,
} from 'lucide-react';
import { useInView, useCounter } from '../hooks/useAnimations';

/* ── Hero ─────────────────────────────────────────── */
function Hero() {
  const { ref, visible } = useInView(0.05);
  return (
    <section ref={ref} className="relative overflow-hidden pt-28 lg:pt-36 pb-20 lg:pb-28">
      {/* BG decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 anim-pulse-s" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-400/8 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 anim-pulse-s" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left text */}
          <div>
            <div className={`${visible ? 'anim-fade-up' : 'opacity-0'}`}>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-accent-500/15 text-accent-300 text-xs font-semibold tracking-wide uppercase mb-6 border border-accent-500/20">
                <Sparkles className="w-3.5 h-3.5" /> Community-powered platform
              </span>
            </div>
            <h1 className={`text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white leading-[1.12] mb-6 ${visible ? 'anim-fade-up d1' : 'opacity-0'}`}>
              Together, We Can Make{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">
                Every Life Better
              </span>
            </h1>
            <p className={`text-lg text-navy-200 leading-relaxed mb-8 max-w-lg ${visible ? 'anim-fade-up d2' : 'opacity-0'}`}>
              A platform connecting people who need help with people ready to make a difference. Post a request, find support, or volunteer your time.
            </p>

            {/* Search bar */}
            <div className={`relative max-w-xl mb-8 ${visible ? 'anim-fade-up d3' : 'opacity-0'}`}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
              <input
                type="text"
                placeholder="Search for support or opportunities..."
                className="w-full pl-12 pr-32 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-white placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:bg-white/15 transition-all text-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2.5 rounded-xl bg-accent-500 hover:bg-accent-600 text-white text-sm font-semibold transition-colors">
                Search
              </button>
            </div>

            {/* CTAs */}
            <div className={`flex flex-wrap gap-3 ${visible ? 'anim-fade-up d4' : 'opacity-0'}`}>
              <Link to="/request-help" className="px-6 py-3 rounded-xl bg-white text-navy-900 font-semibold text-sm hover:shadow-lg hover:shadow-white/10 hover:-translate-y-0.5 transition-all flex items-center gap-2">
                Request Help <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/volunteer" className="px-6 py-3 rounded-xl bg-accent-500 text-white font-semibold text-sm hover:bg-accent-600 hover:-translate-y-0.5 transition-all flex items-center gap-2">
                Become a Volunteer <Heart className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right image collage */}
          <div className={`hidden lg:block ${visible ? 'anim-slide-l d3' : 'opacity-0'}`}>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-black/30 border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80"
                  alt="Community volunteers"
                  className="w-full h-[420px] object-cover"
                />
              </div>
              {/* Floating card 1 */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 anim-float">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">2,847</div>
                  <div className="text-xs text-navy-500">Requests Fulfilled</div>
                </div>
              </div>
              {/* Floating card 2 */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 anim-float" style={{ animationDelay: '2s' }}>
                <div className="w-10 h-10 rounded-xl bg-accent-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-accent-600" />
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">5,200+</div>
                  <div className="text-xs text-navy-500">Active Volunteers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Impact Stats ──────────────────────────────────── */
function ImpactStats() {
  const { ref, visible } = useInView(0.2);
  const v = useCounter(5200, 2000, visible);
  const r = useCounter(2847, 2000, visible);
  const c = useCounter(120, 2000, visible);
  return (
    <section ref={ref} className="relative -mt-10 z-10 max-w-5xl mx-auto px-4 sm:px-6">
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 ${visible ? 'anim-fade-up' : 'opacity-0'}`}>
        {[
          { icon: <Users className="w-5 h-5" />, val: `${v.toLocaleString()}+`, lab: 'Active Volunteers', bg: 'bg-accent-50 text-accent-600' },
          { icon: <CheckCircle className="w-5 h-5" />, val: r.toLocaleString(), lab: 'Requests Fulfilled', bg: 'bg-green-50 text-green-600' },
          { icon: <Building2 className="w-5 h-5" />, val: `${c}+`, lab: 'Communities Supported', bg: 'bg-blue-50 text-blue-600' },
          { icon: <Heart className="w-5 h-5" />, val: '98%', lab: 'Satisfaction Rate', bg: 'bg-rose-50 text-rose-600' },
        ].map((s) => (
          <div key={s.lab} className="bg-white rounded-2xl border border-navy-100 p-5 text-center hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <div className={`inline-flex p-2 rounded-xl ${s.bg} mb-3`}>{s.icon}</div>
            <div className="text-2xl font-extrabold text-navy-900">{s.val}</div>
            <div className="text-xs text-navy-500 font-medium mt-0.5">{s.lab}</div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-navy-400 mt-3">* Sample data for demonstration</p>
    </section>
  );
}

/* ── Categories ────────────────────────────────────── */
const cats = [
  { icon: Utensils, label: 'Food Assistance', desc: 'Meals, groceries & nutrition support', gradient: 'from-orange-500 to-amber-500', bg: 'bg-orange-50' },
  { icon: GraduationCap, label: 'Educational Support', desc: 'Tutoring, mentorship & school supplies', gradient: 'from-blue-500 to-indigo-500', bg: 'bg-blue-50' },
  { icon: Stethoscope, label: 'Medical Assistance', desc: 'Transport, medication & health support', gradient: 'from-rose-500 to-pink-500', bg: 'bg-rose-50' },
  { icon: UserRound, label: 'Elderly Care', desc: 'Companionship, errands & daily help', gradient: 'from-purple-500 to-violet-500', bg: 'bg-purple-50' },
  { icon: Siren, label: 'Emergency Support', desc: 'Urgent relief & disaster response', gradient: 'from-red-500 to-rose-500', bg: 'bg-red-50' },
  { icon: Landmark, label: 'Community Development', desc: 'Cleanups, building & local projects', gradient: 'from-teal-500 to-emerald-500', bg: 'bg-teal-50' },
];

function Categories() {
  const { ref, visible } = useInView(0.1);
  return (
    <section ref={ref} className="py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14 ${visible ? 'anim-fade-up' : 'opacity-0'}`}>
          <div>
            <span className="text-accent-500 text-sm font-bold uppercase tracking-wider">How We Help</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mt-2">Support Categories</h2>
          </div>
          <Link to="/find-help" className="text-accent-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
            Browse all requests <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cats.map((c, i) => (
            <Link
              to={`/find-help?category=${encodeURIComponent(c.label)}`}
              key={c.label}
              className={`group relative bg-white rounded-2xl border border-navy-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden ${visible ? 'anim-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full" style={{ backgroundImage: `linear-gradient(to bottom left, var(--tw-gradient-stops))` }} />
              <div className={`inline-flex p-3 rounded-xl ${c.bg} mb-4`}>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${c.gradient}`}>
                  <c.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-1.5 group-hover:text-accent-600 transition-colors">{c.label}</h3>
              <p className="text-sm text-navy-500 leading-relaxed">{c.desc}</p>
              <ChevronRight className="absolute bottom-6 right-6 w-5 h-5 text-navy-300 group-hover:text-accent-500 group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── How It Works ──────────────────────────────────── */
function HowItWorks() {
  const { ref, visible } = useInView(0.1);
  const steps = [
    { n: '01', title: 'Post Your Request', desc: 'Describe the help you need — from groceries to tutoring to emergency support.' },
    { n: '02', title: 'Get Matched', desc: 'Our platform connects your request with nearby volunteers ready to help.' },
    { n: '03', title: 'Receive Support', desc: 'Volunteers reach out, coordinate, and deliver the assistance you need.' },
    { n: '04', title: 'Share Your Story', desc: 'Inspire others by sharing how the community made a difference in your life.' },
  ];
  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-2xl mx-auto mb-16 ${visible ? 'anim-fade-up' : 'opacity-0'}`}>
          <span className="text-accent-500 text-sm font-bold uppercase tracking-wider">Simple Process</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mt-2">How CareBridge Works</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={s.n} className={`relative text-center ${visible ? 'anim-fade-up' : 'opacity-0'}`} style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="text-5xl font-extrabold text-navy-100 mb-4">{s.n}</div>
              <h3 className="text-lg font-bold text-navy-900 mb-2">{s.title}</h3>
              <p className="text-sm text-navy-500 leading-relaxed">{s.desc}</p>
              {i < 3 && <div className="hidden lg:block absolute top-8 -right-4 w-8 border-t-2 border-dashed border-navy-200" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Featured Stories (mini) ─────────────────────── */
function FeaturedStories() {
  const { ref, visible } = useInView(0.1);
  const stories = [
    { quote: 'CareBridge volunteers delivered meals for six weeks when we lost our income. We felt the whole community behind us.', name: 'Torres Family', role: 'Food Assistance', img: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=200&q=80' },
    { quote: 'My son went from failing math to top of his class thanks to a dedicated volunteer tutor we found on CareBridge.', name: 'Priya K.', role: 'Educational Support', img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=200&q=80' },
    { quote: 'The volunteer drivers never let me miss a single chemotherapy session. They gave me hope when I needed it most.', name: 'Mrs. Adams', role: 'Medical Assistance', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=200&q=80' },
  ];
  return (
    <section ref={ref} className="py-24 bg-navy-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[100px]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14 ${visible ? 'anim-fade-up' : 'opacity-0'}`}>
          <div>
            <span className="text-accent-400 text-sm font-bold uppercase tracking-wider">Real Impact</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Stories That Inspire</h2>
          </div>
          <Link to="/stories" className="text-accent-400 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
            All success stories <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((s, i) => (
            <div key={i} className={`bg-navy-900/60 backdrop-blur border border-navy-700/50 rounded-2xl p-7 hover:border-accent-500/30 transition-all ${visible ? 'anim-fade-up' : 'opacity-0'}`} style={{ animationDelay: `${i * 0.12}s` }}>
              <Quote className="w-8 h-8 text-accent-500/40 mb-4" />
              <p className="text-navy-200 text-sm leading-relaxed mb-6">"{s.quote}"</p>
              <div className="flex items-center gap-3">
                <img src={s.img} alt={s.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="text-white font-semibold text-sm">{s.name}</div>
                  <div className="text-navy-400 text-xs">{s.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA Banner ──────────────────────────────────── */
function CtaBanner() {
  const { ref, visible } = useInView(0.1);
  return (
    <section ref={ref} className="py-20 bg-cream-50">
      <div className={`max-w-4xl mx-auto px-4 sm:px-6 text-center ${visible ? 'anim-fade-up' : 'opacity-0'}`}>
        <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-3xl p-10 md:p-16 shadow-xl shadow-accent-500/20">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Ready to Make a Difference?</h2>
          <p className="text-accent-100 text-lg mb-8 max-w-xl mx-auto">Whether you need help or want to volunteer, CareBridge connects you with your community.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/request-help" className="px-7 py-3.5 rounded-xl bg-white text-navy-900 font-semibold text-sm hover:shadow-lg transition-all">
              Request Assistance
            </Link>
            <Link to="/volunteer" className="px-7 py-3.5 rounded-xl bg-navy-900 text-white font-semibold text-sm hover:bg-navy-800 transition-all">
              Join as Volunteer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Home Page ─────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <Categories />
      <HowItWorks />
      <FeaturedStories />
      <CtaBanner />
    </>
  );
}
