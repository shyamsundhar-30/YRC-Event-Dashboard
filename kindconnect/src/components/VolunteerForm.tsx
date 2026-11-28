import { useState } from 'react';
import { User, Mail, Phone, Building, GraduationCap, CheckCircle, AlertCircle } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  department: string;
  year: string;
  activities: string[];
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  department?: string;
  year?: string;
  activities?: string;
}

const activityOptions = [
  'Food Donation Drive',
  'Blood Donation Camp',
  'Tree Plantation',
  'Teaching Underprivileged Children',
  'Beach Cleaning',
  'Clothes Donation Drive',
];

const yearOptions = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export default function VolunteerForm() {
  const { ref, isInView } = useInView(0.05);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    department: '',
    year: '',
    activities: [],
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.year) newErrors.year = 'Year of study is required';
    if (formData.activities.length === 0) newErrors.activities = 'Select at least one activity';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('kindconnect_volunteers') || '[]');
    existing.push({ ...formData, registeredAt: new Date().toISOString() });
    localStorage.setItem('kindconnect_volunteers', JSON.stringify(existing));

    setSubmitted(true);
  };

  const handleActivityToggle = (activity: string) => {
    setFormData((prev) => ({
      ...prev,
      activities: prev.activities.includes(activity)
        ? prev.activities.filter((a) => a !== activity)
        : [...prev.activities, activity],
    }));
    if (errors.activities) setErrors((prev) => ({ ...prev, activities: undefined }));
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full pl-11 pr-4 py-3 rounded-xl border ${
      errors[field] ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'
    } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-gray-800`;

  if (submitted) {
    return (
      <section id="volunteer" className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-lg border border-gray-100 animate-scale-in">
            <div className="inline-flex p-4 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome Aboard! 🎉</h2>
            <p className="text-lg text-gray-600 mb-8">
              Thank you for registering as a volunteer, <strong>{formData.fullName}</strong>!
              We'll reach out to you soon with exciting opportunities.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ fullName: '', email: '', phone: '', department: '', year: '', activities: [] });
              }}
              className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full hover:shadow-lg transition-all"
            >
              Register Another Volunteer
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="volunteer" className="py-20 md:py-28 bg-gray-50">
      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-12 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-4">
            Volunteer Registration
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-green-600">Team</span>
          </h2>
          <p className="text-lg text-gray-600">
            Fill in the form below and become part of our amazing volunteer community.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className={`bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100 ${
            isInView ? 'animate-fade-in-up delay-200' : 'opacity-0'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => {
                    setFormData({ ...formData, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  className={inputClass('fullName')}
                />
              </div>
              {errors.fullName && (
                <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  className={inputClass('email')}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  className={inputClass('phone')}
                />
              </div>
              {errors.phone && (
                <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.phone}
                </p>
              )}
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
              <div className="relative">
                <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="e.g., Computer Science"
                  value={formData.department}
                  onChange={(e) => {
                    setFormData({ ...formData, department: e.target.value });
                    if (errors.department) setErrors({ ...errors, department: undefined });
                  }}
                  className={inputClass('department')}
                />
              </div>
              {errors.department && (
                <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.department}
                </p>
              )}
            </div>

            {/* Year */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Year of Study</label>
              <div className="relative">
                <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={formData.year}
                  onChange={(e) => {
                    setFormData({ ...formData, year: e.target.value });
                    if (errors.year) setErrors({ ...errors, year: undefined });
                  }}
                  className={inputClass('year')}
                >
                  <option value="">Select your year</option>
                  {yearOptions.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
              {errors.year && (
                <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.year}
                </p>
              )}
            </div>

            {/* Activities */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Interested Activities</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {activityOptions.map((activity) => (
                  <label
                    key={activity}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      formData.activities.includes(activity)
                        ? 'border-primary-400 bg-primary-50 text-primary-700'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.activities.includes(activity)}
                      onChange={() => handleActivityToggle(activity)}
                      className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm font-medium">{activity}</span>
                  </label>
                ))}
              </div>
              {errors.activities && (
                <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.activities}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 w-full py-4 bg-gradient-to-r from-primary-500 to-green-500 text-white text-lg font-bold rounded-xl hover:from-primary-600 hover:to-green-600 transition-all shadow-lg hover:shadow-xl"
          >
            Register as Volunteer
          </button>
        </form>
      </div>
    </section>
  );
}
