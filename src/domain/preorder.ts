// Pre-order helpers (class diagram: PreOrder, OrderItem).
import { fromMinutes, toMinutes } from './dates';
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

/** OrderItem.subtotal(): quantity x price in UZS. */
export function orderItemSubtotal(item: OrderItem): number {
  return item.quantity * item.menuItem.priceUzs;
}

/** PreOrder.total(): sum of the subtotals in UZS. */
export function preOrderTotal(items: OrderItem[]): number {
  return items.reduce((sum, i) => sum + orderItemSubtotal(i), 0);
}

/** When the kitchen must start cooking: arrival time minus the longest preparation time. */
export function kitchenStartTime(bookingTime: string, items: OrderItem[]): string | undefined {
  if (items.length === 0) return undefined;
  const longest = Math.max(...items.map((i) => i.menuItem.prepMinutes));
  return fromMinutes(toMinutes(bookingTime) - longest);
}

/** New list with the quantity of one dish set; a quantity of 0 or less removes the dish. */
export function setItemQuantity(items: OrderItem[], menuItemId: string, quantity: number): OrderItem[] {
  if (quantity <= 0) return items.filter((i) => i.menuItem.id !== menuItemId);
  return items.map((i) => (i.menuItem.id === menuItemId ? { ...i, quantity } : i));
}
