import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  MessageSquare,
  Share2,
  Link,
  AtSign,
  Play,
  User,
} from 'lucide-react';

const coordinator = {
  name: 'Dr. R. Meenakshi',
  role: 'YRC Programme Officer & Faculty Coordinator',
  email: 'yrc@ourcollege.edu.in',
  phone: '+91 98765 43210',
  phone2: '+91 044-2345 6789',
  address: '123 College Road, Pallikaranai,\nChennai – 600 100, Tamil Nadu, India.',
  collegeEmail: 'principal@ourcollege.edu.in',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address.';
    if (!form.subject.trim()) errs.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.length < 10) errs.message = 'Message must be at least 10 characters.';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
    className: `w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white ${
      errors[key] ? 'border-red-400 bg-red-50' : 'border-gray-200'
    }`,
  });

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 font-semibold text-sm px-4 py-2 rounded-full border border-red-200 mb-4">
            <MessageSquare className="w-4 h-4" />
            Contact Us
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Get in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">
              Touch
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Have questions about YRC events, volunteering, or partnerships? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info panel */}
          <div className="space-y-6">
            {/* Coordinator card */}
            <div className="bg-gradient-to-br from-red-600 to-rose-700 rounded-3xl p-8 text-white shadow-2xl shadow-red-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="font-black text-xl">{coordinator.name}</div>
                  <div className="text-red-200 text-sm">{coordinator.role}</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-0.5 text-red-200 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-red-100">Email</div>
                    <a href={`mailto:${coordinator.email}`} className="hover:underline">{coordinator.email}</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-0.5 text-red-200 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-red-100">Phone</div>
                    <a href={`tel:${coordinator.phone}`} className="hover:underline">{coordinator.phone}</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-red-200 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-red-100">Address</div>
                    <p className="whitespace-pre-line">{coordinator.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional info */}
            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-4 text-lg">Contact Details</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-600 text-sm">
                  <Mail className="w-4 h-4 text-red-500" />
                  <span>{coordinator.collegeEmail}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 text-sm">
                  <Phone className="w-4 h-4 text-red-500" />
                  <span>{coordinator.phone2} (College Office)</span>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-4 text-lg">Follow Us</h4>
              <div className="flex gap-3">
                {[
                  { icon: Share2, label: 'Facebook', color: 'hover:bg-blue-600' },
                  { icon: AtSign, label: 'Instagram', color: 'hover:bg-pink-600' },
                  { icon: Link, label: 'Twitter/X', color: 'hover:bg-sky-500' },
                  { icon: Play, label: 'YouTube', color: 'hover:bg-red-600' },
                ].map(({ icon: Icon, label, color }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className={`w-10 h-10 bg-gray-100 ${color} hover:text-white text-gray-600 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">Message Sent!</h3>
                <p className="text-gray-500 mb-8 max-w-sm">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-black text-gray-900 mb-6">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                    <input type="text" placeholder="Your full name" {...field('name')} />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                    <input type="email" placeholder="your@email.com" {...field('email')} />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject *</label>
                    <input type="text" placeholder="What is your message about?" {...field('subject')} />
                    {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                    <textarea
                      rows={5}
                      placeholder="Write your message here..."
                      {...field('message')}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white resize-none ${
                        errors.message ? 'border-red-400 bg-red-50' : 'border-gray-200'
                      }`}
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-bold py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-red-200"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
