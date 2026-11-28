import { useState } from 'react';
import { User, Mail, Phone, MapPin, FileText, AlertTriangle, CheckCircle } from 'lucide-react';
import { CATEGORIES } from '../types';
import type { HelpRequest } from '../types';
import { loadRequests, saveRequests } from '../data/sampleData';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  category: string;
  location: string;
  description: string;
  urgency: string;
}

const empty: FormData = { fullName: '', phone: '', email: '', category: '', location: '', description: '', urgency: '' };

export default function RequestHelpPage() {
  const [form, setForm] = useState<FormData>({ ...empty });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormData, v: string) => {
    setForm((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone.trim()) e.phone = 'Required';
    else if (!/^\d{7,15}$/.test(form.phone.replace(/\D/g, ''))) e.phone = 'Invalid phone';
    if (!form.category) e.category = 'Required';
    if (!form.location.trim()) e.location = 'Required';
    if (!form.description.trim()) e.description = 'Required';
    if (!form.urgency) e.urgency = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const newReq: HelpRequest = {
      id: `req-${Date.now()}`,
      title: form.description.slice(0, 60) + (form.description.length > 60 ? '...' : ''),
      category: form.category as HelpRequest['category'],
      description: form.description,
      location: form.location,
      urgency: form.urgency as HelpRequest['urgency'],
      status: 'open',
      requesterName: form.fullName,
      requesterEmail: form.email,
      requesterPhone: form.phone,
      createdAt: new Date().toISOString(),
    };
    const all = loadRequests();
    all.unshift(newReq);
    saveRequests(all);
    setSubmitted(true);
  };

  const inputCls = (k: keyof FormData) =>
    `w-full pl-11 pr-4 py-3 rounded-xl border ${errors[k] ? 'border-red-300 bg-red-50/50' : 'border-navy-200 bg-navy-50/40'} text-navy-800 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all text-sm`;

  if (submitted) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-cream-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-10 sm:p-14 max-w-lg text-center shadow-lg border border-navy-100 anim-scale-up">
          <div className="inline-flex p-4 bg-green-100 rounded-full mb-5">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-extrabold text-navy-900 mb-3">Request Submitted!</h2>
          <p className="text-navy-500 mb-6">Thank you, <strong>{form.fullName}</strong>. Your request has been posted. Volunteers in your area will be notified.</p>
          <button
            onClick={() => { setSubmitted(false); setForm({ ...empty }); }}
            className="px-6 py-3 bg-accent-500 text-white font-semibold rounded-xl hover:bg-accent-600 transition-all"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-cream-50 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-2">Request Assistance</h1>
          <p className="text-navy-500">Tell us what you need — our volunteer community is here to help.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-navy-100 p-6 sm:p-8 shadow-sm space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-navy-700 mb-1.5">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
              <input type="text" placeholder="Your full name" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} className={inputCls('fullName')} />
            </div>
            {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-navy-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
                <input type="email" placeholder="email@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} className={inputCls('email')} />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>
            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold text-navy-700 mb-1.5">Contact Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
                <input type="tel" placeholder="Phone number" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={inputCls('phone')} />
              </div>
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-navy-700 mb-1.5">Assistance Category</label>
              <select value={form.category} onChange={(e) => set('category', e.target.value)} className={`w-full px-4 py-3 rounded-xl border ${errors.category ? 'border-red-300 bg-red-50/50' : 'border-navy-200 bg-navy-50/40'} text-navy-800 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500`}>
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
            </div>
            {/* Urgency */}
            <div>
              <label className="block text-xs font-semibold text-navy-700 mb-1.5">Urgency Level</label>
              <div className="relative">
                <AlertTriangle className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
                <select value={form.urgency} onChange={(e) => set('urgency', e.target.value)} className={`w-full pl-11 pr-4 py-3 rounded-xl border ${errors.urgency ? 'border-red-300 bg-red-50/50' : 'border-navy-200 bg-navy-50/40'} text-navy-800 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500`}>
                  <option value="">Select urgency</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              {errors.urgency && <p className="text-xs text-red-500 mt-1">{errors.urgency}</p>}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-xs font-semibold text-navy-700 mb-1.5">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
              <input type="text" placeholder="Your area or address" value={form.location} onChange={(e) => set('location', e.target.value)} className={inputCls('location')} />
            </div>
            {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-navy-700 mb-1.5">Description of Need</label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-navy-400" />
              <textarea rows={4} placeholder="Describe what help you need in detail..." value={form.description} onChange={(e) => set('description', e.target.value)}
                className={`w-full pl-11 pr-4 py-3 rounded-xl border ${errors.description ? 'border-red-300 bg-red-50/50' : 'border-navy-200 bg-navy-50/40'} text-navy-800 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-accent-500 transition-all text-sm resize-none`}
              />
            </div>
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
          </div>

          <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-bold rounded-xl hover:from-accent-600 hover:to-accent-700 transition-all shadow-md hover:shadow-lg text-sm">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
}
