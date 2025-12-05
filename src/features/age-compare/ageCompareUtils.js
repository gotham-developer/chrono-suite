import { calculateExactYMD } from '../date-period/periodUtils.js';

export function compareAges(d1, d2) {
  if (!d1 || !d2) return null;

  if (d1.getTime() === d2.getTime()) {
    return {
      older: 'Both',
      difference: { years: 0, months: 0, days: 0 },
    };
  }

  const older = d1 < d2 ? 'Person 1' : 'Person 2';
  const start = d1 < d2 ? d1 : d2;
  const end = d1 < d2 ? d2 : d1;

  return {
    older,
    difference: calculateExactYMD(start, end),
  };
}
