import { Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-field-600 text-white shadow-glow">
        <Sprout size={23} />
      </span>
      {!compact && (
        <span>
          <span className="block text-lg font-extrabold tracking-tight">AgroPulse</span>
          <span className="block text-xs font-semibold text-field-600 dark:text-field-300">Smart Crop Management</span>
        </span>
      )}
    </Link>
  );
}
