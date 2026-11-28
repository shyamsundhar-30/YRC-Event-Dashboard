import { Calendar, MapPin } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

const activities = [
  {
    title: 'Food Donation Drive',
    description: 'Collect and distribute nutritious meals to families in need across the city.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80',
    date: 'Every Weekend',
    location: 'City Center',
  },
  {
    title: 'Blood Donation Camp',
    description: 'Save lives by donating blood. Regular camps organized with local hospitals.',
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=600&q=80',
    date: 'Monthly',
    location: 'College Campus',
  },
  {
    title: 'Tree Plantation',
    description: 'Plant trees and nurture green spaces to combat climate change and pollution.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    date: 'Bi-Weekly',
    location: 'City Parks',
  },
  {
    title: 'Teaching Underprivileged Children',
    description: 'Mentor and teach children from underprivileged backgrounds in core subjects.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
    date: 'Weekdays',
    location: 'Community Center',
  },
  {
    title: 'Beach Cleaning',
    description: 'Join hands to clean beaches and protect marine life from plastic pollution.',
    image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=600&q=80',
    date: 'Monthly',
    location: 'City Beach',
  },
  {
    title: 'Clothes Donation Drive',
    description: 'Donate gently used clothes to people who need them the most this season.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=600&q=80',
    date: 'Seasonal',
    location: 'Various Locations',
  },
];

export default function Activities() {
  const { ref, isInView } = useInView(0.05);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="activities" className="py-20 md:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4">
            Our Activities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ways to <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-primary-600">Make an Impact</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose from a variety of activities and start making a difference today.
          </p>
        </div>

        {/* Activity cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, idx) => (
            <div
              key={activity.title}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-2 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{activity.title}</h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{activity.description}</p>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-5">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-primary-500" />
                    {activity.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-green-500" />
                    {activity.location}
                  </span>
                </div>

                <button
                  onClick={() => scrollTo('#volunteer')}
                  className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-sm hover:shadow-md"
                >
                  Join Activity
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
