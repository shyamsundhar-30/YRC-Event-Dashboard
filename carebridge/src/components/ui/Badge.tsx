interface Props {
  label: string;
  level: 'low' | 'medium' | 'high' | 'critical';
}

const styles: Record<string, string> = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
  open: 'bg-blue-100 text-blue-700',
  'in-progress': 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
};

export default function Badge({ label, level }: Props) {
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[level] || 'bg-navy-100 text-navy-600'}`}>
      {label}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${styles[status] || 'bg-navy-100 text-navy-600'}`}>
      {status.replace('-', ' ')}
    </span>
  );
}
