import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';

import { MIN_GUESTS, bookableDates } from '@/data/restaurant';
import { seedBookings } from '@/data/seed';
import { todayString } from '@/domain/dates';
import type { Booking } from '@/domain/types';

/** The booking in progress (what the guest has chosen so far). */
export type Draft = {
  date: string;
  time: string;
  guests: number;
  name: string;
  phone: string;
  /** set when a free table was found for the current date/time/guests */
  tableNumber?: number;
};

type State = { bookings: Booking[]; draft: Draft };

type Action = { type: 'draft/update'; patch: Partial<Draft> } | { type: 'draft/reset' };

function initialDraft(today: string): Draft {
  return { date: bookableDates(today)[0], time: '19:00', guests: Math.max(MIN_GUESTS, 2), name: '', phone: '' };
}

function initialState(): State {
  const today = todayString();
  return { bookings: seedBookings(today), draft: initialDraft(today) };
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
    case 'draft/reset':
      return { ...state, draft: initialDraft(todayString()) };
  }
}

type Store = {
  bookings: Booking[];
  draft: Draft;
  updateDraft: (patch: Partial<Draft>) => void;
  resetDraft: () => void;
};

const BookingContext = createContext<Store | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const value = useMemo<Store>(
    () => ({
      bookings: state.bookings,
      draft: state.draft,
      updateDraft: (patch) => dispatch({ type: 'draft/update', patch }),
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
