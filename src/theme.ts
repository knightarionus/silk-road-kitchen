// All colours and sizes of the app live here (see specs/tech-stack.md, "Design rules").

export const colors = {
  background: '#FFF8EE', // warm cream
  surface: '#FFFFFF',
  primary: '#B5451B', // terracotta
  primaryText: '#FFFFFF',
  text: '#3B2A20', // dark brown
  textMuted: '#6B5A4E',
  border: '#D9C7B3',
  selected: '#F3D9C4',
  success: '#2E7D32',
  danger: '#B3261E',
  pictureBackground: '#EBD9C4',
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const radius = { md: 14, lg: 20 } as const;

// Font sizes in points. Body text is never smaller than 18.
export const fontSize = { body: 18, small: 18, button: 20, price: 20, subtitle: 22, title: 30, hero: 34 } as const;

// Minimum sizes: buttons and tap targets are at least 56 px high.
export const BUTTON_MIN_HEIGHT = 56;
export const MAIN_BUTTON_HEIGHT = 64;
export const TAB_BAR_HEIGHT = 72;

export const RESTAURANT = {
  name: 'Silk Road Kitchen',
  hours: 'Open daily 11:00-23:00',
  welcome: 'Plov, lagman and shashlik in the heart of Tashkent. Book your table and pre-order your dishes: your food is ready when you arrive.',
} as const;
