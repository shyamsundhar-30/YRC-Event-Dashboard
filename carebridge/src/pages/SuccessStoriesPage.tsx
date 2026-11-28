import { useState } from 'react';
import { X, Quote, Calendar, Users } from 'lucide-react';
import { sampleStories } from '../data/sampleData';
import type { SuccessStory } from '../types';
import { useInView } from '../hooks/useAnimations';

function StoryModal({ story, onClose }: { story: SuccessStory; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 anim-fade-in" onClick={onClose}>
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl anim-scale-up" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <img src={story.image} alt={story.title} className="w-full h-56 sm:h-72 object-cover rounded-t-3xl" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-t-3xl" />
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/30 hover:bg-black/50 backdrop-blur rounded-full text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6">
            <span className="px-3 py-1 bg-accent-500 text-white text-xs font-semibold rounded-full">{story.category}</span>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold text-navy-900 mb-3">{story.title}</h2>
          <div className="flex flex-wrap items-center gap-4 text-sm text-navy-400 mb-5">
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{story.volunteerName}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{new Date(story.date).toLocaleDateString()}</span>
          </div>
          <p className="text-navy-600 leading-relaxed mb-4">{story.story}</p>
          <div className="p-4 bg-accent-50 rounded-xl border border-accent-100">
            <p className="text-sm text-navy-600"><strong>Person Helped:</strong> {story.personHelped}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SuccessStoriesPage() {
  const { ref, visible } = useInView(0.05);
  const [selected, setSelected] = useState<SuccessStory | null>(null);

  return (
    <div className="pt-24 pb-20 bg-cream-50 min-h-screen">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`mb-12 ${visible ? 'anim-fade-up' : 'opacity-0'}`}>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-2">Success Stories</h1>
          <p className="text-navy-500 max-w-2xl">Real stories of how community support through CareBridge changed lives. Every story is a testament to the power of kindness.</p>
        </div>

        {/* Featured story */}
        <div className={`mb-10 ${visible ? 'anim-fade-up d1' : 'opacity-0'}`}>
          <div
            className="relative bg-white rounded-3xl overflow-hidden border border-navy-100 hover:shadow-xl transition-all cursor-pointer group"
            onClick={() => setSelected(sampleStories[0])}
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img src={sampleStories[0].image} alt={sampleStories[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 lg:bg-gradient-to-r lg:from-transparent lg:to-white" />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="inline-block w-fit px-3 py-1 bg-accent-100 text-accent-600 text-xs font-semibold rounded-full mb-4">{sampleStories[0].category}</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mb-3 group-hover:text-accent-600 transition-colors">{sampleStories[0].title}</h2>
                <p className="text-navy-500 leading-relaxed mb-5">{sampleStories[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-navy-400">
                  <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{sampleStories[0].volunteerName}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{new Date(sampleStories[0].date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleStories.slice(1).map((story, i) => (
            <div
              key={story.id}
              className={`bg-white rounded-2xl border border-navy-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group ${visible ? 'anim-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${(i + 2) * 0.1}s` }}
              onClick={() => setSelected(story)}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={story.image} alt={story.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-0.5 bg-white/90 backdrop-blur text-xs font-semibold text-navy-700 rounded-full">{story.category}</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-accent-600 transition-colors leading-snug">{story.title}</h3>
                <p className="text-sm text-navy-500 line-clamp-2 mb-3">{story.excerpt}</p>
                <div className="flex items-center gap-1.5 text-xs text-navy-400">
                  <Quote className="w-3.5 h-3.5 text-accent-400" /> {story.personHelped}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && <StoryModal story={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
