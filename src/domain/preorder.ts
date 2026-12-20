// Pre-order helpers (class diagram: PreOrder, OrderItem).
import type { MenuItem, OrderItem } from './types';

/** Total number of portions in the pre-order (sum of the quantities). */
export function preOrderItemCount(items: OrderItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

/** Returns a new list: the dish is added, or its quantity grows when it is already there. */
export function addToItems(items: OrderItem[], menuItem: MenuItem, quantity: number): OrderItem[] {
  if (items.some((i) => i.menuItem.id === menuItem.id)) {
    return items.map((i) => (i.menuItem.id === menuItem.id ? { ...i, quantity: i.quantity + quantity } : i));
  }
  return [...items, { menuItem, quantity }];
}
