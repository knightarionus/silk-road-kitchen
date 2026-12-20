import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { dateLabel } from '@/domain/dates';
import { formatUzs, groupThousands } from '@/domain/format';
import { kitchenStartTime, orderItemSubtotal, preOrderTotal, preOrderItemCount } from '@/domain/preorder';
import type { Booking, BookingStatus } from '@/domain/types';
import { BUTTON_MIN_HEIGHT, colors, fontSize, radius, spacing } from '@/theme';

type Props = { booking: Booking; canCancel: boolean; onCancel: () => void };

const STATUS_LABEL: Record<BookingStatus, string> = { requested: 'Requested', confirmed: 'Confirmed', cancelled: 'Cancelled' };

export function BookingCard({ booking, canCancel, onCancel }: Props) {
  const [details, setDetails] = useState(false);
  const [asking, setAsking] = useState(false);
  const items = booking.preOrder?.items ?? [];
  const start = kitchenStartTime(booking.time, items);
  const cancelled = booking.status === 'cancelled';

  return (
    <View style={styles.card} testID={`booking-${booking.number}`}>
      <View style={styles.head}>
        <View style={{ flex: 1 }}>
          <Text style={styles.main}>{dateLabel(booking.date)} - {booking.time}</Text>
          <Text style={styles.sub}>{booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} - Table {booking.tableNumber}</Text>
        </View>
        <Text style={[styles.chip, booking.status === 'confirmed' && styles.chipOk, cancelled && styles.chipCancelled]}>{STATUS_LABEL[booking.status]}</Text>
      </View>
      <Text style={styles.line}>
        {items.length > 0 ? `Pre-order: ${preOrderItemCount(items)} ${preOrderItemCount(items) === 1 ? 'dish' : 'dishes'}, ${formatUzs(preOrderTotal(items))}` : 'No pre-order'}
      </Text>

      {details ? (
        <View style={styles.details}>
          <Text style={styles.line}>Confirmation No. {booking.number}</Text>
          <Text style={styles.line}>{booking.customer.name}, {booking.customer.phone}</Text>
          {items.map((i) => (
            <Text key={i.menuItem.id} style={styles.line}>{i.quantity} x {i.menuItem.name} - {groupThousands(orderItemSubtotal(i))} UZS</Text>
          ))}
          {start ? <Text style={styles.line}>Kitchen starts cooking at {start}</Text> : null}
        </View>
      ) : null}

      {asking ? (
        <View style={styles.ask}>
          <Text accessibilityRole="alert" style={styles.askText}>Cancel this booking?</Text>
          <View style={styles.buttons}>
            <Button variant="danger" label="Yes, cancel" style={styles.half} onPress={() => { setAsking(false); onCancel(); }} />
            <Button variant="secondary" label="No, keep it" style={styles.half} onPress={() => setAsking(false)} />
          </View>
        </View>
      ) : (
        <View style={styles.buttons}>
          <Button variant="secondary" label={details ? 'Hide details' : 'Details'} style={styles.half} onPress={() => setDetails(!details)} />
          {canCancel && !cancelled ? <Button variant="danger" label="Cancel" style={styles.half} onPress={() => setAsking(true)} /> : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface, gap: spacing.sm },
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  main: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.text },
  sub: { fontSize: fontSize.body, color: colors.textMuted },
  chip: { minHeight: 40, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, fontSize: fontSize.body, fontWeight: '700', color: colors.text, overflow: 'hidden' },
  chipOk: { borderColor: colors.success, color: colors.success, backgroundColor: '#E8F5E9' },
  chipCancelled: { borderColor: colors.danger, color: colors.danger, backgroundColor: '#FDECEA' },
  line: { fontSize: fontSize.body, color: colors.text },
  details: { gap: 2, padding: spacing.sm, backgroundColor: colors.background, borderRadius: radius.md },
  buttons: { flexDirection: 'row', gap: spacing.sm },
  half: { flex: 1, minHeight: BUTTON_MIN_HEIGHT },
  ask: { gap: spacing.sm },
  askText: { fontSize: fontSize.subtitle, fontWeight: '700', color: colors.danger },
});
