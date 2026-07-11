/** Formats an integer with Indian digit grouping: 248750 -> "2,48,750". */
function groupINR(intPart: string): string {
  if (intPart.length <= 3) return intPart;
  const last3 = intPart.slice(-3);
  let rest = intPart.slice(0, -3);
  const groups: string[] = [];
  while (rest.length > 2) {
    groups.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  if (rest.length) groups.unshift(rest);
  return `${groups.join(',')},${last3}`;
}

export function formatINR(value: number, opts?: { decimals?: number; signed?: boolean }): string {
  const decimals = opts?.decimals ?? 0;
  const sign = value < 0 ? '-' : opts?.signed && value > 0 ? '+' : '';
  const abs = Math.abs(value);
  const fixed = abs.toFixed(decimals);
  const [intPart, fracPart] = fixed.split('.');
  const grouped = groupINR(intPart);
  return `${sign}₹${grouped}${fracPart ? `.${fracPart}` : ''}`;
}

export function formatINRCompact(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1e7) return `${sign}₹${trimZeros((abs / 1e7).toFixed(2))}Cr`;
  if (abs >= 1e5) return `${sign}₹${trimZeros((abs / 1e5).toFixed(2))}L`;
  if (abs >= 1e3) return `${sign}₹${trimZeros((abs / 1e3).toFixed(1))}K`;
  return `${sign}₹${Math.round(abs)}`;
}

function trimZeros(s: string): string {
  return s.replace(/\.?0+$/, '');
}

export function formatPercent(value: number, decimals = 2): string {
  return `${trimZeros(value.toFixed(decimals))}%`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Parses a yyyy-mm-dd string as LOCAL midnight. `new Date('yyyy-mm-dd')`
 * parses as UTC and shifts the calendar date in some timezones.
 */
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function formatDate(iso: string): string {
  const d = parseISODate(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateShort(iso: string): string {
  const d = parseISODate(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function monthLabel(iso: string): string {
  const d = parseISODate(iso);
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function weekdayLabel(iso: string): string {
  return ['S', 'M', 'T', 'W', 'T', 'F', 'S'][parseISODate(iso).getDay()];
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return (first + last).toUpperCase();
}

export function maskAccount(accountNumber: string): string {
  const tail = accountNumber.slice(-4);
  return `•••• ${tail}`;
}

export function greetingForNow(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

/** "today" as a local yyyy-mm-dd string. */
export function todayISO(): string {
  return toISODate(new Date());
}

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function daysAgoISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return toISODate(d);
}
