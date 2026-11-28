import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  User, GraduationCap, Mail,
  CheckCircle, Heart, ArrowLeft, Send, AlertCircle
} from 'lucide-react';
import { departments, interestOptions } from '../data';
import type { Volunteer } from '../types';

const years = ['I Year', 'II Year', 'III Year', 'IV Year', 'PG I Year', 'PG II Year'];

function InputField({
  label, required, error, children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [registeredName, setRegisteredName] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    registerNumber: '',
    department: '',
    year: '',
    email: '',
    phone: '',
    interests: [] as string[],
    motivation: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>> & { interests?: string }>({});

  // Pre-fill event context from query string
  const eventName = searchParams.get('event');
  useEffect(() => {
    if (eventName) {
      setForm((f) => ({
        ...f,
        motivation: `I would like to volunteer for the event: ${decodeURIComponent(eventName)}. `,
      }));
    }
    window.scrollTo(0, 0);
  }, [eventName]);

  const validate = () => {
    const errs: Partial<Record<keyof typeof form, string>> & { interests?: string } = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!form.registerNumber.trim()) errs.registerNumber = 'Register number is required.';
    if (!form.department) errs.department = 'Please select your department.';
    if (!form.year) errs.year = 'Please select your year of study.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (!form.phone.trim()) errs.phone = 'Phone number is required.';
    else if (!/^\+?[0-9\s\-()]{10,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number.';
    if (form.interests.length === 0) errs.interests = 'Please select at least one area of interest.';
    if (!form.motivation.trim() || form.motivation.length < 20)
      errs.motivation = 'Please write at least 20 characters.';
    return errs;
  };

  const toggleInterest = (interest: string) => {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests.filter((i) => i !== interest)
        : [...f.interests, interest],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setErrors({});
    setLoading(true);

    setTimeout(() => {
      const volunteer: Volunteer = {
        id: Date.now().toString(),
        ...form,
        registeredAt: new Date().toISOString(),
      };
      // Store in localStorage
      const existing: Volunteer[] = JSON.parse(
        localStorage.getItem('yrc_volunteers') || '[]'
      );
      localStorage.setItem('yrc_volunteers', JSON.stringify([...existing, volunteer]));
      setRegisteredName(form.fullName);
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1800);
  };

  const inputClass = (key: string) =>
    `w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white ${
      (errors as Record<string, string>)[key] ? 'border-red-400 bg-red-50/50' : 'border-gray-200'
    }`;

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50 flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full text-center">
          <div className="relative inline-flex">
            <div className="w-28 h-28 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-14 h-14 text-green-600" />
            </div>
            <div className="absolute -top-2 -right-2 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-red-600 fill-red-600" />
            </div>
          </div>
          <h1 className="text-3xl font-black text-gray-900 mb-3">
            Welcome, {registeredName}! 🎉
          </h1>
          <p className="text-gray-500 leading-relaxed mb-3">
            Your volunteer registration has been successfully submitted.
          </p>
          <p className="text-gray-500 leading-relaxed mb-8">
            Our YRC team will reach out to you within <strong className="text-red-600">2–3 business days</strong> with your onboarding details.
          </p>
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-left mb-8">
            <p className="text-red-800 font-semibold text-sm mb-2">📌 What happens next?</p>
            <ul className="text-red-700 text-sm space-y-1.5">
              <li>✓ Check your email for a confirmation</li>
              <li>✓ Attend the YRC orientation session</li>
              <li>✓ Get your volunteer ID card</li>
              <li>✓ Start participating in events!</li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/"
              className="flex-1 flex items-center justify-center gap-2 border-2 border-red-600 text-red-600 hover:bg-red-50 font-semibold py-3 rounded-full transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <button
              onClick={() => { setSubmitted(false); setForm({ fullName: '', registerNumber: '', department: '', year: '', email: '', phone: '', interests: [], motivation: '' }); }}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-full transition-all"
            >
              Register Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-red-800 via-red-700 to-rose-700 pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-300 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-medium px-5 py-2 rounded-full border border-white/20 mb-6">
            <Heart className="w-4 h-4 fill-white" />
            Volunteer Registration
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Join the YRC Family
          </h1>
          <p className="text-red-200 text-lg leading-relaxed">
            Fill in the form below to become a registered Youth Red Cross volunteer.
            {eventName && (
              <span className="block mt-2 text-white font-semibold">
                Registering for: {decodeURIComponent(eventName)}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Error summary */}
          {Object.keys(errors).length > 0 && (
            <div className="bg-red-50 border-b border-red-200 p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-red-800 font-semibold text-sm">Please fix the errors below before submitting.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="p-8 space-y-6" noValidate>
            {/* Section: Personal Info */}
            <div>
              <h3 className="text-lg font-black text-gray-900 mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
                <User className="w-5 h-5 text-red-600" />
                Personal Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <InputField label="Full Name" required error={errors.fullName}>
                  <input
                    type="text"
                    placeholder="e.g. Priya Rajan"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    className={inputClass('fullName')}
                  />
                </InputField>
                <InputField label="Register Number" required error={errors.registerNumber}>
                  <input
                    type="text"
                    placeholder="e.g. 22CS001"
                    value={form.registerNumber}
                    onChange={(e) => setForm((f) => ({ ...f, registerNumber: e.target.value }))}
                    className={inputClass('registerNumber')}
                  />
                </InputField>
              </div>
            </div>

            {/* Section: Academic Info */}
            <div>
              <h3 className="text-lg font-black text-gray-900 mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-red-600" />
                Academic Details
              </h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <InputField label="Department" required error={errors.department}>
                  <select
                    value={form.department}
                    onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
                    className={`${inputClass('department')} appearance-none`}
                  >
                    <option value="">Select your department</option>
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </InputField>
                <InputField label="Year of Study" required error={errors.year}>
                  <select
                    value={form.year}
                    onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                    className={`${inputClass('year')} appearance-none`}
                  >
                    <option value="">Select year</option>
                    {years.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </InputField>
              </div>
            </div>

            {/* Section: Contact */}
            <div>
              <h3 className="text-lg font-black text-gray-900 mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
                <Mail className="w-5 h-5 text-red-600" />
                Contact Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <InputField label="Email Address" required error={errors.email}>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className={inputClass('email')}
                  />
                </InputField>
                <InputField label="Phone Number" required error={errors.phone}>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className={inputClass('phone')}
                  />
                </InputField>
              </div>
            </div>

            {/* Section: Interests */}
            <div>
              <h3 className="text-lg font-black text-gray-900 mb-2 flex items-center gap-2">
                <Heart className="w-5 h-5 text-red-600" />
                Areas of Interest <span className="text-red-500">*</span>
              </h3>
              <p className="text-sm text-gray-500 mb-4">Select all areas you'd like to volunteer in.</p>
              <div className="flex flex-wrap gap-2.5">
                {interestOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => toggleInterest(option)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                      form.interests.includes(option)
                        ? 'bg-red-600 text-white border-red-600 shadow-md'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-red-300 hover:text-red-600'
                    }`}
                  >
                    {form.interests.includes(option) && '✓ '}
                    {option}
                  </button>
                ))}
              </div>
              {errors.interests && (
                <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.interests}
                </p>
              )}
            </div>

            {/* Section: Motivation */}
            <div>
              <h3 className="text-lg font-black text-gray-900 mb-5 pb-3 border-b border-gray-100">
                Why Do You Want to Volunteer? <span className="text-red-500">*</span>
              </h3>
              <InputField label="Your Motivation" required error={errors.motivation}>
                <textarea
                  rows={5}
                  placeholder="Share your inspiration to join YRC — your goals, experiences, and what you hope to contribute..."
                  value={form.motivation}
                  onChange={(e) => setForm((f) => ({ ...f, motivation: e.target.value }))}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white resize-none ${
                    errors.motivation ? 'border-red-400 bg-red-50/50' : 'border-gray-200'
                  }`}
                />
                <div className="text-right text-xs text-gray-400 mt-1">
                  {form.motivation.length} characters
                </div>
              </InputField>
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-bold py-4 rounded-xl text-lg transition-all duration-300 hover:shadow-xl hover:shadow-red-200 hover:-translate-y-0.5"
              >
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting your registration...
                  </>
                ) : (
                  <>
                    <Heart className="w-5 h-5 fill-white" />
                    Submit Registration
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
              <p className="text-center text-gray-400 text-xs mt-4">
                Your data is stored locally and will be used only for YRC coordination purposes.
              </p>
            </div>
          </form>
        </div>

        <div className="text-center mt-8">
          <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
