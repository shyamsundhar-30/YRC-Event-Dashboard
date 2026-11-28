import { type ReactNode } from 'react';

interface Props {
  icon: ReactNode;
  value: string | number;
  label: string;
  color?: string;
}

export default function StatCard({ icon, value, label, color = 'bg-accent-50 text-accent-600' }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-navy-100 p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
      <div className={`inline-flex p-2.5 rounded-xl ${color} mb-4`}>{icon}</div>
      <div className="text-3xl font-extrabold text-navy-900 mb-1">{value}</div>
      <div className="text-sm text-navy-500 font-medium">{label}</div>
    </div>
  );
}
