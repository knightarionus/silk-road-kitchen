import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { useBookingStore } from '@/state/booking-store';
import { colors, fontSize } from '@/theme';

// Phase 4: plain list (stub). Phase 5 turns this into the full Pre-order screen.
export default function PreOrderScreen() {
  const router = useRouter();
  const { draft } = useBookingStore();
  return (
    <Screen footer={<Button large variant="secondary" label="+ Add more dishes" onPress={() => router.navigate('/menu')} />}>
      <Text accessibilityRole="header" style={styles.title}>Pre-order</Text>
      {draft.items.length === 0 ? <Text style={styles.line}>No dishes yet.</Text> : null}
      {draft.items.map((i) => (
        <Text key={i.menuItem.id} style={styles.line}>{i.quantity} x {i.menuItem.name}</Text>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  line: { fontSize: fontSize.subtitle, color: colors.text },
});
