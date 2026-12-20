import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { dateLabel } from '@/domain/dates';
import { formatUzs, groupThousands } from '@/domain/format';
import { kitchenStartTime, orderItemSubtotal, preOrderTotal } from '@/domain/preorder';
import { useBookingStore } from '@/state/booking-store';
import { colors, fontSize, radius, spacing } from '@/theme';

export default function BookingConfirmedScreen() {
  const router = useRouter();
  const { lastBooking } = useBookingStore();

  if (!lastBooking) {
    return (
      <Screen footer={<Button large label="Back to Home" onPress={() => router.navigate('/')} />}>
        <Text accessibilityRole="header" style={styles.title}>Booking confirmed</Text>
        <Text style={styles.body}>There is no booking to show yet.</Text>
      </Screen>
    );
  }

  const items = lastBooking.preOrder?.items ?? [];
  const start = kitchenStartTime(lastBooking.time, items);

  return (
    <Screen
      footer={
        <>
          <Button large label="My bookings" onPress={() => router.navigate('/bookings')} />
          <Button label="Back to Home" variant="secondary" onPress={() => router.navigate('/')} />
        </>
      }>
      <View style={styles.tick} accessibilityLabel="Done">
        <Text style={styles.tickText}>✓</Text>
      </View>
      <Text accessibilityRole="header" style={styles.thanks}>Thank you!</Text>
      <Text style={styles.number}>Confirmation No. {lastBooking.number}</Text>

      <View style={styles.box}>
        <Text style={styles.main}>{dateLabel(lastBooking.date)} - {lastBooking.time}</Text>
        <Text style={styles.sub}>{lastBooking.guests} {lastBooking.guests === 1 ? 'guest' : 'guests'} - Table {lastBooking.tableNumber}</Text>
        {items.length > 0 ? (
          <>
            <Text style={[styles.sub, styles.gap]}>Pre-order:</Text>
            {items.map((i) => (
              <Text key={i.menuItem.id} style={styles.line}>{i.quantity} x {i.menuItem.name} - {groupThousands(orderItemSubtotal(i))} UZS</Text>
            ))}
            <Text style={styles.total}>Total {formatUzs(preOrderTotal(items))}</Text>
          </>
        ) : (
          <Text style={[styles.sub, styles.gap]}>No pre-order.</Text>
        )}
      </View>

      {start ? <Text style={styles.body}>The kitchen starts cooking at {start}, so your food is ready when you arrive.</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  body: { fontSize: fontSize.body, color: colors.text, lineHeight: 26 },
  tick: { alignSelf: 'center', width: 112, height: 112, borderRadius: 56, borderWidth: 4, borderColor: colors.success, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F5E9' },
  tickText: { fontSize: 64, color: colors.success, fontWeight: '800', lineHeight: 76 },
  thanks: { fontSize: fontSize.hero, fontWeight: '800', color: colors.text, textAlign: 'center' },
  number: { fontSize: fontSize.subtitle, fontWeight: '700', color: colors.primary, textAlign: 'center' },
  box: { padding: spacing.md, borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface, gap: 2 },
  main: { fontSize: fontSize.subtitle, fontWeight: '700', color: colors.text },
  sub: { fontSize: fontSize.body, color: colors.textMuted },
  gap: { marginTop: spacing.sm },
  line: { fontSize: fontSize.body, color: colors.text },
  total: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.text, marginTop: spacing.sm },
});
