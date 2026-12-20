// Domain model = the class diagram in docs/uml/. Plain data types; the rules are in booking.ts.

export type MenuCategory = 'Mains' | 'Salads' | 'Drinks';

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  /** price in UZS (integer) */
  priceUzs: number;
  /** preparation time in minutes */
  prepMinutes: number;
  description: string;
  emoji: string;
};

// ---- booking side of the class diagram ----

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type Customer = { name: string; phone: string };

export type RestaurantTable = { number: number; seats: number };

/** One menu item in some quantity. The menu item is copied, so the price stays what the guest saw. */
export type OrderItem = { menuItem: MenuItem; quantity: number };

/** At most one per booking; cannot exist without its booking (it is stored inside it). */
export type PreOrder = { items: OrderItem[]; createdAt: string };

export type Booking = {
  id: string;
  /** confirmation number shown to the guest, e.g. SRK-1042 */
  number: string;
  customer: Customer;
  tableNumber: number;
  /** YYYY-MM-DD */
  date: string;
  /** HH:MM */
  time: string;
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder;
};
