import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { Stepper } from '@/components/stepper';
import { dateLabel } from '@/domain/dates';
import { formatUzs, groupThousands } from '@/domain/format';
import { kitchenStartTime, orderItemSubtotal, preOrderTotal } from '@/domain/preorder';
import { useBookingStore } from '@/state/booking-store';
import { colors, fontSize, radius, spacing } from '@/theme';

const MAX_QUANTITY = 9;

export default function PreOrderScreen() {
  const router = useRouter();
  const { draft, setQuantity, confirmBooking, updateDraft } = useBookingStore();
  const [taken, setTaken] = useState(false);

  if (draft.tableNumber === undefined) {
    return (
      <Screen footer={<Button large label="Book a table" onPress={() => router.navigate('/bookings/new')} />}>
        <Text accessibilityRole="header" style={styles.title}>Pre-order</Text>
        <Text style={styles.body}>No booking in progress.</Text>
      </Screen>
    );
  }

  const start = kitchenStartTime(draft.time, draft.items);

  const confirm = () => {
    try {
      confirmBooking();
      router.replace('/bookings/confirmed');
    } catch {
      // the table was taken by someone else in the meantime: the guest has to choose again
      updateDraft({ tableNumber: undefined });
      setTaken(true);
    }
  };

  if (taken) {
    return (
      <Screen footer={<Button large label="Book a table" onPress={() => router.navigate('/bookings/new')} />}>
        <Text accessibilityRole="header" style={styles.title}>Pre-order</Text>
        <Text accessibilityRole="alert" style={styles.body}>Sorry, this table was just taken. Please choose another time.</Text>
      </Screen>
    );
  }

  return (
    <Screen footer={<Button large label="Confirm booking" onPress={confirm} />}>
      <Text accessibilityRole="header" style={styles.title}>Pre-order</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryMain}>{dateLabel(draft.date)} - {draft.time}</Text>
        <Text style={styles.summarySub}>{draft.guests} {draft.guests === 1 ? 'guest' : 'guests'} - Table {draft.tableNumber}</Text>
      </View>

      <Text style={styles.label}>Your dishes</Text>
      {draft.items.length === 0 ? <Text style={styles.body}>No dishes yet. You can also book without dishes.</Text> : null}
      {draft.items.map((item) => (
        <View key={item.menuItem.id} style={styles.dishRow}>
          <View style={styles.dishTop}>
            <Text style={styles.dishName}>{item.menuItem.name}</Text>
            <View style={styles.stepper}>
              <Stepper
                label={item.menuItem.name}
                value={item.quantity}
                plusDisabled={item.quantity >= MAX_QUANTITY}
                onMinus={() => setQuantity(item.menuItem.id, item.quantity - 1)}
                onPlus={() => setQuantity(item.menuItem.id, item.quantity + 1)}
              />
            </View>
          </View>
          <Text style={styles.dishSum}>{item.quantity} x {groupThousands(item.menuItem.priceUzs)} = {groupThousands(orderItemSubtotal(item))} UZS</Text>
        </View>
      ))}

      <Button label="+ Add more dishes" variant="secondary" onPress={() => router.navigate('/menu')} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatUzs(preOrderTotal(draft.items))}</Text>
      </View>
      {start ? <Text style={styles.kitchen}>Kitchen starts cooking at {start}</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  body: { fontSize: fontSize.body, color: colors.text },
  label: { fontSize: fontSize.body, fontWeight: '700', color: colors.textMuted },
  summary: { padding: spacing.md, borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface, gap: 2 },
  summaryMain: { fontSize: fontSize.subtitle, fontWeight: '700', color: colors.text },
  summarySub: { fontSize: fontSize.body, color: colors.textMuted },
  dishRow: { gap: 4, paddingBottom: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  dishTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  dishName: { flex: 1, fontSize: fontSize.subtitle, fontWeight: '700', color: colors.text },
  dishSum: { fontSize: fontSize.body, color: colors.textMuted },
  stepper: { width: 176 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', borderTopWidth: 2, borderTopColor: colors.text, paddingTop: spacing.md },
  totalLabel: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  totalValue: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  kitchen: { fontSize: fontSize.body, color: colors.textMuted, fontWeight: '600' },
});
