import { CheckCircle, Heart, Users, Stethoscope, Leaf, Shield, HandHeart } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Humanitarian Values', desc: 'Promoting compassion, dignity, and respect for every human being regardless of background.' },
  { icon: Users, title: 'Leadership & Teamwork', desc: 'Developing confident leaders through hands-on experience and collaborative community work.' },
  { icon: Stethoscope, title: 'Blood Donation Camps', desc: 'Organizing life-saving blood donation drives connecting donors with patients in need.' },
  { icon: Shield, title: 'Health Awareness', desc: 'Creating awareness on preventive healthcare, mental wellness, nutrition, and hygiene.' },
  { icon: Leaf, title: 'Disaster Relief', desc: 'Training and mobilizing volunteers to support communities affected by natural disasters.' },
  { icon: HandHeart, title: 'Community Support', desc: 'Helping underprivileged communities through education, supplies, and service programmes.' },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 font-semibold text-sm px-4 py-2 rounded-full border border-red-200 mb-4">
            <Heart className="w-4 h-4 fill-red-700" />
            About Us
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            What is{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">
              Youth Red Cross?
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The Youth Red Cross is a voluntary, humanitarian student organization dedicated to creating
            compassionate future leaders who actively serve society.
          </p>
        </div>

        {/* Split layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
                alt="YRC volunteers working together"
                className="w-full h-[480px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 to-transparent" />
            </div>
            {/* Floating stat badge */}
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-white rounded-2xl p-5 shadow-2xl border border-red-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center">
                  <Heart className="w-7 h-7 text-red-600 fill-red-600" />
                </div>
                <div>
                  <div className="text-2xl font-black text-gray-900">15+</div>
                  <div className="text-sm text-gray-500 font-medium">Years of Service</div>
                </div>
              </div>
            </div>
            {/* Second badge */}
            <div className="absolute -top-4 -left-4 lg:-left-8 bg-red-600 rounded-2xl p-4 shadow-2xl text-white">
              <div className="text-xl font-black">500+</div>
              <div className="text-xs text-red-200 font-medium">Active Volunteers</div>
            </div>
          </div>

          {/* Text side */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-red-600 font-semibold text-sm mb-4">
              <div className="w-8 h-0.5 bg-red-500" />
              Our Mission
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">
              Empowering Students to
              <span className="text-red-600"> Serve & Lead</span>
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              The Youth Red Cross chapter at our college has been a beacon of hope and service since 2010.
              We believe that every student has the power to change lives—starting from their own campus,
              extending to communities far beyond.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our programmes blend humanitarian action with personal development, giving students the skills,
              values, and experiences that define true leaders. From blood donation camps to disaster response
              training, every activity is designed to create lasting impact.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Certified Training', 'Real Impact', 'Community First', 'Student Led'].map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-semibold border border-red-200"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group bg-white border border-gray-100 hover:border-red-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-red-50 group-hover:bg-red-100 rounded-xl flex items-center justify-center mb-4 transition-colors">
                <Icon className="w-6 h-6 text-red-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2 text-lg">{title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
