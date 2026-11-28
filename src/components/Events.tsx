import { useState } from 'react';
import { Calendar, MapPin, ArrowRight, Heart, Leaf, Users, BookOpen, Filter } from 'lucide-react';
import { events, categoryFilters } from '../data';
import type { Event } from '../types';
import { Link } from 'react-router-dom';

const categoryIcons: Record<string, React.ReactNode> = {
  health: <Heart className="w-3.5 h-3.5" />,
  environment: <Leaf className="w-3.5 h-3.5" />,
  social: <Users className="w-3.5 h-3.5" />,
  training: <BookOpen className="w-3.5 h-3.5" />,
};

const categoryColors: Record<string, string> = {
  health: 'bg-red-100 text-red-700 border-red-200',
  environment: 'bg-green-100 text-green-700 border-green-200',
  social: 'bg-blue-100 text-blue-700 border-blue-200',
  training: 'bg-purple-100 text-purple-700 border-purple-200',
};

function EventCard({ event }: { event: Event }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 flex flex-col">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${categoryColors[event.category]}`}>
            {categoryIcons[event.category]}
            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
          </span>
        </div>
        {event.registrationOpen && (
          <div className="absolute top-3 right-3">
            <span className="bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              Open
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 text-xl mb-3 group-hover:text-red-600 transition-colors leading-snug">
          {event.title}
        </h3>
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span>{event.date}</span>
            {event.time && <span className="text-gray-400">· {event.time}</span>}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span>{event.venue}</span>
          </div>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">{event.description}</p>

        <Link
          to={`/register?event=${encodeURIComponent(event.title)}`}
          className="inline-flex items-center gap-2 text-red-600 font-semibold text-sm hover:gap-3 transition-all duration-200 group/link"
        >
          View Details
          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

export default function Events() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = events.filter((e) => {
    if (activeFilter === 'All') return true;
    return e.category.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <section id="events" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 font-semibold text-sm px-4 py-2 rounded-full border border-red-200 mb-4">
            <Calendar className="w-4 h-4" />
            Our Events
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Upcoming{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">
              Events & Activities
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From blood donation camps to community service drives — explore all our events and join the movement.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
            <Filter className="w-4 h-4" />
            Filter:
          </div>
          {categoryFilters.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-200'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-red-300 hover:text-red-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg font-medium">No events found in this category.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
