export const statusStyles = {
  Lead: 'bg-amber-500/15 text-amber-400 border border-amber-500/20',
  Active: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
  Churned: 'bg-rose-500/15 text-rose-400 border border-rose-500/20',
}

export function formatDate(value) {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })
}

export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'C'
}
