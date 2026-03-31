import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSeason(): 'summer' | 'autumn' | 'winter' | 'spring' {
  const month = new Date().getMonth();
  // Southern Hemisphere Seasons
  // Summer: Dec, Jan, Feb (11, 0, 1)
  // Autumn: Mar, Apr, May (2, 3, 4)
  // Winter: Jun, Jul, Aug (5, 6, 7)
  // Spring: Sep, Oct, Nov (8, 9, 10)
  
  if (month >= 2 && month <= 4) return 'autumn';
  if (month >= 5 && month <= 7) return 'winter';
  if (month >= 8 && month <= 10) return 'spring';
  return 'summer';
}
