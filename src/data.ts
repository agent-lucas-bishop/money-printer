export interface Tier {
  label: string;
  hourly: number; // dollars per hour
  category: 'income' | 'corporate' | 'government' | 'absurd';
  emoji?: string;
}

// All figures converted to $/hour based on ~2,080 work hours/year or 8,760 hours/year for orgs
export const tiers: Tier[] = [
  // Individual incomes
  { label: 'Federal Minimum Wage', hourly: 7.25, category: 'income' },
  { label: 'Fast Food Worker', hourly: 13, category: 'income' },
  { label: 'Teacher', hourly: 33, category: 'income' },
  { label: 'Nurse', hourly: 42, category: 'income' },
  { label: 'Software Engineer', hourly: 75, category: 'income' },
  { label: 'Doctor', hourly: 150, category: 'income' },
  { label: 'Lawyer (Big Law)', hourly: 290, category: 'income' },
  { label: 'US Congress Member', hourly: 99, category: 'income' },
  { label: 'NFL Average Salary', hourly: 1_600, category: 'income' },
  { label: 'Fortune 500 CEO', hourly: 8_200, category: 'income' },
  { label: 'Top Hedge Fund Manager', hourly: 570_000, category: 'income' },

  // Corporate revenue (per hour, 24/7/365)
  { label: 'Starbucks Revenue', hourly: 4_200_000, category: 'corporate' },
  { label: 'McDonald\'s Revenue', hourly: 2_900_000, category: 'corporate' },
  { label: 'Tesla Revenue', hourly: 11_000_000, category: 'corporate' },
  { label: 'Google Revenue', hourly: 37_000_000, category: 'corporate' },
  { label: 'Amazon Revenue', hourly: 69_000_000, category: 'corporate' },
  { label: 'Apple Revenue', hourly: 44_000_000, category: 'corporate' },

  // Government spending (per hour, 24/7/365)
  { label: 'NASA Budget', hourly: 3_000_000, category: 'government' },
  { label: 'US Education Budget', hourly: 10_300_000, category: 'government' },
  { label: 'US Military Spending', hourly: 100_000_000, category: 'government' },
  { label: 'US Federal Budget', hourly: 760_000_000, category: 'government' },

  // Absurd
  { label: 'US National Debt Growth', hourly: 400_000_000, category: 'absurd' },
  { label: 'Global GDP', hourly: 11_600_000_000, category: 'absurd' },
];

// Sort by hourly rate
tiers.sort((a, b) => a.hourly - b.hourly);

export function getBillType(hourly: number): { denomination: number; label: string; visual: 'single' | 'stack' | 'pallet' } {
  if (hourly < 500) return { denomination: 1, label: '$1', visual: 'single' };
  if (hourly < 50_000) return { denomination: 100, label: '$100', visual: 'single' };
  if (hourly < 5_000_000) return { denomination: 10_000, label: '$10K stack', visual: 'stack' };
  if (hourly < 500_000_000) return { denomination: 1_000_000, label: '$1M pallet', visual: 'pallet' };
  return { denomination: 100_000_000, label: '$100M vault', visual: 'pallet' };
}

export function formatMoney(amount: number): string {
  if (amount < 1000) return `$${amount.toFixed(2)}`;
  if (amount < 1_000_000) return `$${(amount / 1000).toFixed(1)}K`;
  if (amount < 1_000_000_000) return `$${(amount / 1_000_000).toFixed(2)}M`;
  if (amount < 1_000_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  return `$${(amount / 1_000_000_000_000).toFixed(2)}T`;
}

export function formatHourly(hourly: number): string {
  if (hourly < 1000) return `$${hourly.toFixed(2)}/hr`;
  if (hourly < 1_000_000) return `$${(hourly / 1000).toFixed(0)}K/hr`;
  if (hourly < 1_000_000_000) return `$${(hourly / 1_000_000).toFixed(0)}M/hr`;
  return `$${(hourly / 1_000_000_000).toFixed(1)}B/hr`;
}
