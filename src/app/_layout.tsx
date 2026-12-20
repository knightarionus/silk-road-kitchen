import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { BookingProvider } from '@/state/booking-store';

export default function RootLayout() {
  return (
    <BookingProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </BookingProvider>
  );
}
