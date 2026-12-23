import type { YearMonth } from '../types/portfolio';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parse = (value: YearMonth) => {
  const [year, month] = value.split('-').map(Number);
  return { year, month: month - 1 };
};

/** Calendar months from start to end, counting both the first and the last month. */
export function monthsBetween(start: YearMonth, end: YearMonth | null, today: Date = new Date()): number {
  const from = parse(start);
  const to = end ? parse(end) : { year: today.getFullYear(), month: today.getMonth() };
  return Math.max(1, (to.year - from.year) * 12 + (to.month - from.month) + 1);
}

/** '2025-08' → 'Aug 2025' */
export function formatYearMonth(value: YearMonth): string {
  const { year, month } = parse(value);
  return `${MONTH_NAMES[month]} ${year}`;
}

/** 17 → '1 yr 5 mos' */
export function formatDuration(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  if (rest) parts.push(`${rest} ${rest === 1 ? 'mo' : 'mos'}`);
  return parts.join(' ');
}

/**
 * Years to one decimal, e.g. 19 months → '1.6'. Counted in calendar months,
 * so the value is recalculated in the browser from the 1st of every month.
 */
export function yearsOfExperience(start: YearMonth, today: Date = new Date()): string {
  return String(Number((monthsBetween(start, null, today) / 12).toFixed(1)));
}
