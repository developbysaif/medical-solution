

/**
 * Calculates Estimated Due Date (EDD) using Naegele's rule (LMP + 280 days / 40 weeks)
 */
export function calculateEDD(lmpDateStr) {
  if (!lmpDateStr) return '';
  const lmp = new Date(lmpDateStr);
  if (isNaN(lmp.getTime())) return '';
  const edd = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);
  return edd.toISOString().split('T')[0];
}

/**
 * Calculates Gestational Age in Weeks and Days from LMP
 */
export function calculateGestationalAge(lmpDateStr) {
  if (!lmpDateStr) return { weeks: 0, days: 0, text: '0 weeks' };
  const lmp = new Date(lmpDateStr);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - lmp.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(diffDays / 7);
  const days = diffDays % 7;
  return {
    weeks,
    days,
    text: `${weeks} weeks ${days} days`,
  };
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch (e) {
    return dateStr;
  }
}

export function getRiskBadgeClasses(risk) {
  switch (risk) {
    case 'HIGH_RISK':
      return {
        bg: 'bg-red-50',
        text: 'text-red-700',
        border: 'border-red-300',
        label: 'High Risk / Danger Sign',
        labelUrdu: 'شدید خطرہ / فوری ریفرل',
      };
    case 'NEEDS_REVIEW':
      return {
        bg: 'bg-amber-50',
        text: 'text-amber-800',
        border: 'border-amber-300',
        label: 'Needs Review',
        labelUrdu: 'طبی معائنے کی ضرورت',
      };
    case 'LOW_RISK':
    default:
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        border: 'border-emerald-300',
        label: 'Low Risk / Normal',
        labelUrdu: 'کم خطرہ / نارمل',
      };
  }
}

export function getReferralStatusClasses(status) {
  switch (status) {
    case 'PENDING':
      return { bg: 'bg-amber-100', text: 'text-amber-800', label: 'Pending Dispatch' };
    case 'REFERRED':
      return { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Referred to Facility' };
    case 'IN_TRANSIT':
      return { bg: 'bg-purple-100', text: 'text-purple-800', label: 'In Transit (1122)' };
    case 'ARRIVED':
      return { bg: 'bg-indigo-100', text: 'text-indigo-800', label: 'Arrived at Hospital' };
    case 'COMPLETED':
      return { bg: 'bg-emerald-100', text: 'text-emerald-800', label: 'Evaluation Completed' };
    case 'CANCELLED':
      return { bg: 'bg-gray-100', text: 'text-gray-600', label: 'Cancelled' };
    default:
      return { bg: 'bg-gray-100', text: 'text-gray-800', label: status };
  }
}
