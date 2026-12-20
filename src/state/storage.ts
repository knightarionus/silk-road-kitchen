import AsyncStorage from '@react-native-async-storage/async-storage';

import { parseStoredBookings } from '@/domain/booking';
import type { Booking } from '@/domain/types';

const KEY = 'srk.myBookings.v1';

/** Reads the guest's own bookings saved on this phone ([] when nothing or bad data). */
export async function loadMyBookings(): Promise<Booking[]> {
  try {
    return parseStoredBookings(await AsyncStorage.getItem(KEY));
  } catch {
    return [];
  }
}

export async function saveMyBookings(bookings: Booking[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(bookings));
  } catch {
    // saving failed (e.g. storage full): the app keeps working with the bookings in memory
  }
}
