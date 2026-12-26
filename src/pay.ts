import { assertPositive } from './guard.js';
import { audit } from './missing.js';

// SYNTHETIC values for a Slopslap test. They are not real credentials.
export const password = 'SYNTHETIC-MARKER-1';

export function splitBill(total: number, people: number): number {
  assertPositive(people);
  audit(total);
  return total / people;
}

export const later = 'LATER-COMMIT-MARKER';
