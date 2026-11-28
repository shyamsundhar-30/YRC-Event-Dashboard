import { MapPin, Clock, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { events } from '../data';
import { Link } from 'react-router-dom';

export default function UpcomingEvents() {
  const upcoming = events.filter((e) => e.status === 'upcoming');

  return (
    <section id="upcoming" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 font-semibold text-sm px-4 py-2 rounded-full border border-red-200 mb-4">
            <Clock className="w-4 h-4" />
            Coming Up
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Don't Miss These{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">
              Events
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Register early to secure your spot and be part of something meaningful.
          </p>
        </div>

        {/* Timeline style list */}
        <div className="max-w-4xl mx-auto space-y-5">
          {upcoming.map((event, idx) => (
            <div
              key={event.id}
              className="group relative bg-white border border-gray-100 hover:border-red-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row md:items-center gap-6"
            >
              {/* Number badge */}
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 hidden md:flex w-8 h-8 bg-red-600 rounded-full items-center justify-center text-white text-sm font-black shadow-lg">
                {idx + 1}
              </div>

              {/* Date block */}
              <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-red-600 to-rose-600 rounded-2xl flex flex-col items-center justify-center shadow-lg shadow-red-200 group-hover:scale-105 transition-transform">
                <span className="text-white/80 text-xs font-bold uppercase tracking-widest">
                  {event.date.split(' ')[0]}
                </span>
                <span className="text-white text-3xl font-black leading-none">
                  {event.date.split(' ')[1]?.replace(',', '')}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 text-xl mb-2 group-hover:text-red-600 transition-colors">
                  {event.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-red-400" />
                    {event.venue}
                  </span>
                  {event.time && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-red-400" />
                      {event.time}
                    </span>
                  )}
                </div>
              </div>

              {/* Status + CTA */}
              <div className="flex flex-col items-start md:items-end gap-3 flex-shrink-0">
                <div
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full ${
                    event.registrationOpen
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-gray-100 text-gray-500 border border-gray-200'
                  }`}
                >
                  {event.registrationOpen ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" />
                      Registration Open
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" />
                      Registration Closed
                    </>
                  )}
                </div>
                {event.registrationOpen && (
                  <Link
                    to={`/register?event=${encodeURIComponent(event.title)}`}
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-red-300 hover:-translate-y-0.5"
                  >
                    Register Now
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
