import type { Database } from './database.js';

/** The most orders that one page shows. */
export const PAGE_SIZE = 20;

/** Deletes one order of the signed-in customer. The order ID comes from the address of the page. */
export async function deleteOrder(database: Database, customerId: number, orderId: string): Promise<void> {
  await database.run(`DELETE FROM orders WHERE customer = ${customerId} AND id = ${orderId}`);
}
