import { createContext, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from 'react';

import { MIN_GUESTS, TABLES, bookableDates } from '@/data/restaurant';
import { seedBookings } from '@/data/seed';
import { cancelBooking, createBooking } from '@/domain/booking';
import { todayString } from '@/domain/dates';
import { addToItems, setItemQuantity } from '@/domain/preorder';
import type { Booking, MenuItem, OrderItem } from '@/domain/types';
import { loadMyBookings, saveMyBookings } from './storage';

/** The booking in progress (what the guest has chosen so far). */
export type Draft = {
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  /** set when a free table was found for the current date/time/guests */
  tableNumber?: number;
  /** the pre-order in progress */
  items: OrderItem[];
};

type State = {
  /** sample bookings of other guests: they only block tables */
  sample: Booking[];
  /** the guest's own bookings on this phone (saved) */
  mine: Booking[];
  draft: Draft;
  lastBookingId?: string;
  /** true once the saved bookings were read */
  loaded: boolean;
};

type Action =
  | { type: 'draft/update'; patch: Partial<Draft> }
  | { type: 'draft/addItem'; menuItem: MenuItem; quantity: number }
  | { type: 'draft/setQuantity'; menuItemId: string; quantity: number }
  | { type: 'draft/reset' }
  | { type: 'bookings/add'; booking: Booking }
  | { type: 'bookings/cancel'; id: string }
  | { type: 'bookings/loaded'; mine: Booking[] };

function initialDraft(today: string): Draft {
  return { date: bookableDates(today)[0], time: '19:00', guests: Math.max(MIN_GUESTS, 2), name: '', phone: '', items: [] };
}

function initialState(): State {
  const today = todayString();
  return { sample: seedBookings(today), mine: [], draft: initialDraft(today), loaded: false };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'draft/update': {
      const next = { ...state.draft, ...action.patch };
      const slotChanged = next.date !== state.draft.date || next.time !== state.draft.time || next.guests !== state.draft.guests;
      // a found table is only valid for the slot it was found for
      if (slotChanged && !('tableNumber' in action.patch)) next.tableNumber = undefined;
      return { ...state, draft: next };
    }
    case 'draft/addItem':
      return { ...state, draft: { ...state.draft, items: addToItems(state.draft.items, action.menuItem, action.quantity) } };
    case 'draft/setQuantity':
      return { ...state, draft: { ...state.draft, items: setItemQuantity(state.draft.items, action.menuItemId, action.quantity) } };
    case 'draft/reset':
      return { ...state, draft: initialDraft(todayString()) };
    case 'bookings/add':
      return { ...state, mine: [...state.mine, action.booking], lastBookingId: action.booking.id, draft: initialDraft(todayString()) };
    case 'bookings/cancel':
      return { ...state, mine: cancelBooking(state.mine, action.id) };
    case 'bookings/loaded': {
      // bookings made before the saved ones arrived are kept too
      const ids = new Set(action.mine.map((b) => b.id));
      return { ...state, mine: [...action.mine, ...state.mine.filter((b) => !ids.has(b.id))], loaded: true };
    }
  }
}

type Store = {
  /** every booking (sample + mine): decides which tables are free */
  bookings: Booking[];
  /** the guest's own bookings */
  myBookings: Booking[];
  loaded: boolean;
  draft: Draft;
  /** the booking confirmed last (for the Booking confirmed screen) */
  lastBooking?: Booking;
  /** creates and stores the booking in progress; throws 'TABLE_TAKEN' when the table is gone */
  confirmBooking: () => Booking;
  cancelBooking: (id: string) => void;
  updateDraft: (patch: Partial<Draft>) => void;
  addItem: (menuItem: MenuItem, quantity: number) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  resetDraft: () => void;
};

const BookingContext = createContext<Store | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  // Replan 1: read the saved bookings once at start ...
  useEffect(() => {
    let alive = true;
    loadMyBookings().then((mine) => alive && dispatch({ type: 'bookings/loaded', mine }));
    return () => {
      alive = false;
    };
  }, []);

  // ... and save after every change (but never before the first read, so nothing is overwritten)
  const first = useRef(true);
  useEffect(() => {
    if (!state.loaded) return;
    if (first.current) {
      first.current = false;
      return;
    }
    void saveMyBookings(state.mine);
  }, [state.mine, state.loaded]);

  const value = useMemo<Store>(
    () => ({
      bookings: [...state.sample, ...state.mine],
      myBookings: state.mine,
      loaded: state.loaded,
      draft: state.draft,
      lastBooking: state.mine.find((b) => b.id === state.lastBookingId),
      confirmBooking: () => {
        const d = state.draft;
        const table = TABLES.find((t) => t.number === d.tableNumber);
        if (!table) throw new Error('NO_TABLE');
        const booking = createBooking(
          { customer: { name: d.name, phone: d.phone }, table, date: d.date, time: d.time, guests: d.guests, items: d.items },
          [...state.sample, ...state.mine],
        );
        dispatch({ type: 'bookings/add', booking });
        return booking;
      },
      cancelBooking: (id) => dispatch({ type: 'bookings/cancel', id }),
      updateDraft: (patch) => dispatch({ type: 'draft/update', patch }),
      addItem: (menuItem, quantity) => dispatch({ type: 'draft/addItem', menuItem, quantity }),
      setQuantity: (menuItemId, quantity) => dispatch({ type: 'draft/setQuantity', menuItemId, quantity }),
      resetDraft: () => dispatch({ type: 'draft/reset' }),
    }),
    [state],
  );
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBookingStore(): Store {
  const store = useContext(BookingContext);
  if (!store) throw new Error('useBookingStore must be used inside <BookingProvider>');
  return store;
}
