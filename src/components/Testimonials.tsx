import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, MessageSquare } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 font-semibold text-sm px-4 py-2 rounded-full border border-red-200 mb-4">
            <MessageSquare className="w-4 h-4" />
            Volunteer Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Words from Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">
              Heroes
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Hear from students whose lives were transformed through volunteering with YRC.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="relative bg-gradient-to-br from-red-50 to-rose-50 rounded-3xl p-8 md:p-12 border border-red-100 shadow-xl">
            {/* Quote icon */}
            <div className="absolute top-6 right-8 opacity-10">
              <Quote className="w-20 h-20 text-red-600" />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-gray-700 text-xl md:text-2xl font-medium leading-relaxed mb-8 italic">
              "{testimonials[current].quote}"
            </blockquote>

            {/* Person */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="w-14 h-14 rounded-full object-cover border-3 border-white shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-red-600 rounded-full border-2 border-white" />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-lg">{testimonials[current].name}</div>
                <div className="text-gray-500 text-sm">{testimonials[current].department}</div>
                <div className="text-red-600 text-sm font-semibold">{testimonials[current].year}</div>
              </div>
            </div>

            {/* Nav buttons */}
            <div className="flex items-center gap-3 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 bg-white hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-full flex items-center justify-center transition-all shadow-sm"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-6 h-2.5 bg-red-600'
                        : 'w-2.5 h-2.5 bg-gray-300 hover:bg-red-300'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 bg-white hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-full flex items-center justify-center transition-all shadow-sm"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* All cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              onClick={() => setCurrent(i)}
              className={`group cursor-pointer bg-white border rounded-2xl p-5 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                i === current ? 'border-red-300 shadow-md' : 'border-gray-100 hover:border-red-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-xs text-red-600 font-medium">{t.year}</div>
                </div>
              </div>
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">"{t.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
