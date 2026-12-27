import { requireItems } from './check.js';

export function average(total: number, count: number): number {
  requireItems(count);
  return total / count;
}
