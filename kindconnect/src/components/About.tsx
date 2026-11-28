import { Heart, BookOpen, Leaf, Stethoscope, Users } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

const missions = [
  {
    icon: Heart,
    title: 'Helping Underprivileged',
    description: 'Providing essential resources, food, and support to those in need within our communities.',
    color: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-50',
  },
  {
    icon: BookOpen,
    title: 'Education for Children',
    description: 'Ensuring every child has access to quality education through tutoring and mentorship programs.',
    color: 'from-primary-500 to-indigo-500',
    bg: 'bg-primary-50',
  },
  {
    icon: Leaf,
    title: 'Environmental Protection',
    description: 'Organizing tree plantations, clean-up drives, and awareness campaigns for a greener planet.',
    color: 'from-green-500 to-emerald-500',
    bg: 'bg-green-50',
  },
  {
    icon: Stethoscope,
    title: 'Health Awareness',
    description: 'Conducting health camps, blood donation drives, and wellness workshops in local communities.',
    color: 'from-sky-500 to-cyan-500',
    bg: 'bg-sky-50',
  },
  {
    icon: Users,
    title: 'Community Development',
    description: 'Building stronger communities through collaborative projects and sustainable development initiatives.',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
  },
];

export default function About() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="about" className="py-20 md:py-28 bg-gray-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-green-600">Mission</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            KindConnect is a student-driven platform that empowers college students to create meaningful
            change in their communities. We believe small acts of kindness, when united, create a massive impact.
          </p>
        </div>

        {/* Mission cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {missions.map((item, idx) => (
            <div
              key={item.title}
              className={`group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className={`inline-flex p-3 rounded-xl ${item.bg} mb-5`}>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${item.color}`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
