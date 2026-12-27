export function requireItems(count: number): void {
  if (!Number.isInteger(count) || count <= 0) throw new Error('No items');
}
