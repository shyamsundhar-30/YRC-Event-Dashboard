import { Link } from 'react-router-dom';
import { Heart, Shield, Users, Globe, Mail, Phone, MapPin, MessageSquare, ChevronDown, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';
import { useState } from 'react';

const values = [
  { icon: Heart, title: 'Compassion First', desc: 'Every interaction is rooted in empathy, respect, and genuine care for the well-being of every individual.' },
  { icon: Shield, title: 'Trust & Safety', desc: 'We maintain rigorous verification processes and community guidelines to ensure a safe experience for all.' },
  { icon: Users, title: 'Community Driven', desc: 'Our platform thrives on the collective effort of volunteers, organizations, and community members.' },
  { icon: Globe, title: 'Accessible to All', desc: 'CareBridge is free, open, and accessible—ensuring no one is left behind when they need help the most.' },
];

const faqs = [
  { q: 'How does CareBridge work?', a: 'People in need post help requests on the platform. Volunteers browse available requests, choose ones they can help with, and coordinate directly with the requester to provide support.' },
  { q: 'Is CareBridge free to use?', a: 'Yes! CareBridge is completely free for both requesters and volunteers. Our mission is to make community support accessible to everyone.' },
  { q: 'How are volunteers verified?', a: 'We use a multi-step verification process including email confirmation and community feedback ratings to ensure the safety of all participants.' },
  { q: 'Can organizations use CareBridge?', a: 'Absolutely. Non-profits, community groups, and local organizations can post requests and recruit volunteers through our platform.' },
  { q: 'What if I need urgent help?', a: 'Mark your request as "Critical" urgency. Critical requests are highlighted and prioritized so volunteers can respond faster. For life-threatening emergencies, always call local emergency services.' },
];

function FaqItem({ faq }: { faq: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-navy-100 rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-5 text-left hover:bg-navy-50/50 transition-colors">
        <span className="text-sm font-semibold text-navy-800 pr-4">{faq.q}</span>
        <ChevronDown className={`w-5 h-5 text-navy-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="px-5 pb-5 text-sm text-navy-500 leading-relaxed">{faq.a}</p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const { ref, visible } = useInView(0.05);

  return (
    <div className="pt-24 pb-20 bg-cream-50 min-h-screen">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <div className={`text-center max-w-3xl mx-auto mb-20 ${visible ? 'anim-fade-up' : 'opacity-0'}`}>
          <span className="text-accent-500 text-sm font-bold uppercase tracking-wider">About CareBridge</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 mt-3 mb-5">Connecting People Who Care</h1>
          <p className="text-lg text-navy-500 leading-relaxed">
            CareBridge was born from a simple idea: everyone deserves support when they need it, and there are always people willing to help. We built a platform to bridge that gap.
          </p>
        </div>

        {/* Mission */}
        <div className={`grid lg:grid-cols-2 gap-12 items-center mb-24 ${visible ? 'anim-fade-up d2' : 'opacity-0'}`}>
          <div>
            <span className="text-accent-500 text-sm font-bold uppercase tracking-wider">Our Mission</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mt-2 mb-5">Building Stronger Communities Through Kindness</h2>
            <p className="text-navy-500 leading-relaxed mb-5">
              We believe that community support shouldn't be complicated. CareBridge makes it easy for anyone to request help or offer it—whether it's a meal for a neighbor, tutoring for a child, or emergency relief for a family in crisis.
            </p>
            <p className="text-navy-500 leading-relaxed mb-6">
              Our platform has connected thousands of volunteers with people in need, resulting in real, measurable impact across communities worldwide.
            </p>
            <Link to="/volunteer" className="inline-flex items-center gap-2 px-6 py-3 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-all text-sm">
              Join Our Mission <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80"
              alt="Community volunteers"
              className="rounded-2xl shadow-lg w-full h-80 object-cover"
            />
            <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-lg p-4 border border-navy-100">
              <div className="text-2xl font-extrabold text-accent-500">120+</div>
              <div className="text-xs text-navy-500 font-medium">Communities served</div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className={`mb-24 ${visible ? 'anim-fade-up d3' : 'opacity-0'}`}>
          <div className="text-center mb-12">
            <span className="text-accent-500 text-sm font-bold uppercase tracking-wider">Our Values</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mt-2">What Drives Us</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl border border-navy-100 p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all text-center">
                <div className="inline-flex p-3 bg-accent-50 rounded-xl mb-4">
                  <v.icon className="w-6 h-6 text-accent-500" />
                </div>
                <h3 className="font-bold text-navy-900 mb-2">{v.title}</h3>
                <p className="text-sm text-navy-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className={`mb-24 ${visible ? 'anim-fade-up d4' : 'opacity-0'}`}>
          <div className="text-center mb-10">
            <span className="text-accent-500 text-sm font-bold uppercase tracking-wider">FAQ</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 mt-2">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-3">
            {faqs.map((faq) => <FaqItem key={faq.q} faq={faq} />)}
          </div>
        </div>

        {/* Contact */}
        <div className={`${visible ? 'anim-fade-up d5' : 'opacity-0'}`}>
          <div className="bg-white rounded-3xl border border-navy-100 overflow-hidden">
            <div className="grid lg:grid-cols-5">
              <div className="lg:col-span-2 bg-gradient-to-br from-navy-900 to-navy-800 p-8 lg:p-10 text-white">
                <h3 className="text-2xl font-extrabold mb-6">Get in Touch</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-white/10 rounded-lg"><Mail className="w-4 h-4" /></div>
                    <div><p className="font-medium text-sm">Email</p><p className="text-navy-300 text-sm">hello@carebridge.org</p></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-white/10 rounded-lg"><Phone className="w-4 h-4" /></div>
                    <div><p className="font-medium text-sm">Phone</p><p className="text-navy-300 text-sm">+1 (555) 123-4567</p></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-white/10 rounded-lg"><MapPin className="w-4 h-4" /></div>
                    <div><p className="font-medium text-sm">Address</p><p className="text-navy-300 text-sm">100 Community Drive,<br/>San Francisco, CA 94105</p></div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="font-medium text-sm mb-3">Follow Us</p>
                  <div className="flex gap-2">
                    {['Tw', 'Fb', 'In', 'Li'].map((s) => (
                      <a key={s} href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-xs font-bold transition-colors">{s}</a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-3 p-8 lg:p-10">
                <h3 className="text-xl font-bold text-navy-900 mb-5 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-accent-500" /> Send a Message</h3>
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Your name" className="px-4 py-3 rounded-xl border border-navy-200 bg-navy-50/40 text-sm text-navy-800 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500" />
                    <input type="email" placeholder="Your email" className="px-4 py-3 rounded-xl border border-navy-200 bg-navy-50/40 text-sm text-navy-800 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500" />
                  </div>
                  <input type="text" placeholder="Subject" className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-navy-50/40 text-sm text-navy-800 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500" />
                  <textarea rows={4} placeholder="Your message..." className="w-full px-4 py-3 rounded-xl border border-navy-200 bg-navy-50/40 text-sm text-navy-800 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500 resize-none" />
                  <button className="w-full py-3.5 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-all text-sm">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
