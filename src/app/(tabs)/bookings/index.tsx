import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BookingCard } from '@/components/booking-card';
import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Screen } from '@/components/screen';
import { isUpcoming, sortPast, sortUpcoming } from '@/domain/booking';
import { useBookingStore } from '@/state/booking-store';
import { colors, fontSize, spacing } from '@/theme';

export default function MyBookingsScreen() {
  const router = useRouter();
  const { myBookings, cancelBooking } = useBookingStore();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  const now = new Date();
  const upcoming = sortUpcoming(myBookings.filter((b) => isUpcoming(b, now)));
  const past = sortPast(myBookings.filter((b) => !isUpcoming(b, now)));
  const list = tab === 'upcoming' ? upcoming : past;

  return (
    <Screen>
      <Text accessibilityRole="header" style={styles.title}>My bookings</Text>
      <View style={styles.tabs}>
        <Chip label="Upcoming" selected={tab === 'upcoming'} onPress={() => setTab('upcoming')} style={styles.tab} />
        <Chip label="Past" selected={tab === 'past'} onPress={() => setTab('past')} style={styles.tab} />
      </View>

      {list.map((b) => (
        <BookingCard key={b.id} booking={b} canCancel={tab === 'upcoming'} onCancel={() => cancelBooking(b.id)} />
      ))}

      {list.length === 0 && tab === 'upcoming' ? (
        <>
          <Text style={styles.empty}>No bookings yet.</Text>
          <Button large label="Book a table" onPress={() => router.navigate('/bookings/new')} />
        </>
      ) : null}
      {list.length === 0 && tab === 'past' ? <Text style={styles.empty}>No past bookings.</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  tabs: { flexDirection: 'row', gap: spacing.sm },
  tab: { flex: 1 },
  empty: { fontSize: fontSize.subtitle, color: colors.textMuted, fontWeight: '600' },
});
