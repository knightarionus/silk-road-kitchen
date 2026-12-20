import type { MenuItem } from '../domain/types';

export const MENU_CATEGORIES = ['All', 'Mains', 'Salads', 'Drinks'] as const;
export type MenuFilter = (typeof MENU_CATEGORIES)[number];

// Sample data (README: "confirm with the owner"). Prices in UZS.
export const MENU_ITEMS: MenuItem[] = [
  { id: 'plov', name: 'Plov', category: 'Mains', priceUzs: 65000, prepMinutes: 60, emoji: '🍛', description: 'Rice with beef, carrots, chickpeas and garlic, cooked slowly in a big kazan.' },
  { id: 'lagman', name: 'Lagman', category: 'Mains', priceUzs: 48000, prepMinutes: 25, emoji: '🍜', description: 'Hand-pulled noodles with beef and vegetables in a rich, warm sauce.' },
  { id: 'shashlik', name: 'Shashlik', category: 'Mains', priceUzs: 70000, prepMinutes: 30, emoji: '🍢', description: 'Lamb skewers grilled over charcoal, served with onion and flatbread.' },
  { id: 'manti', name: 'Manti', category: 'Mains', priceUzs: 40000, prepMinutes: 40, emoji: '🥟', description: 'Steamed dumplings filled with juicy minced meat and onion.' },
  { id: 'samsa', name: 'Samsa', category: 'Mains', priceUzs: 18000, prepMinutes: 20, emoji: '🥐', description: 'Crispy baked pastry with a meat and onion filling.' },
  { id: 'achichuk', name: 'Achichuk salad', category: 'Salads', priceUzs: 22000, prepMinutes: 5, emoji: '🍅', description: 'Fresh tomatoes and onion, thinly sliced, with herbs.' },
  { id: 'vitamin', name: 'Vitamin salad', category: 'Salads', priceUzs: 20000, prepMinutes: 10, emoji: '🥗', description: 'Crunchy cabbage, carrot and cucumber with sunflower oil.' },
  { id: 'green-tea', name: 'Green tea', category: 'Drinks', priceUzs: 8000, prepMinutes: 5, emoji: '🍵', description: 'A big pot of hot green tea for the table.' },
  { id: 'compote', name: 'Compote', category: 'Drinks', priceUzs: 12000, prepMinutes: 5, emoji: '🥤', description: 'Cold homemade fruit drink.' },
];

export function menuItemsFor(filter: MenuFilter): MenuItem[] {
  return filter === 'All' ? MENU_ITEMS : MENU_ITEMS.filter((m) => m.category === filter);
}

export function findMenuItem(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((m) => m.id === id);
}
