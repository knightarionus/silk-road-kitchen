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
