import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { PicturePlaceholder } from '@/components/picture-placeholder';
import { Screen } from '@/components/screen';
import { Stepper } from '@/components/stepper';
import { findMenuItem } from '@/data/menu';
import { formatUzs } from '@/domain/format';
import { useBookingStore } from '@/state/booking-store';
import { colors, fontSize, radius, spacing } from '@/theme';

const MAX_QUANTITY = 9;

export default function DishDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { draft, addItem } = useBookingStore();
  const [quantity, setQuantity] = useState(1);
  const item = findMenuItem(String(id));
  const bookingInProgress = draft.tableNumber !== undefined;

  const back = () => (router.canGoBack() ? router.back() : router.navigate('/menu'));

  if (!item) {
    return (
      <Screen footer={<Button large label="Back to menu" onPress={back} />}>
        <Text accessibilityRole="header" style={styles.title}>Dish not found</Text>
      </Screen>
    );
  }

  return (
    <Screen
      footer={
        bookingInProgress ? (
          <Button
            large
            label="Add to pre-order"
            onPress={() => {
              addItem(item, quantity);
              back();
            }}
          />
        ) : (
          <>
            <Text style={styles.hint}>To pre-order, first book a table.</Text>
            <Button large label="Book a table" onPress={() => router.navigate('/bookings/new')} />
          </>
        )
      }>
      <View style={styles.headerRow}>
        <Button label="< Menu" variant="secondary" onPress={back} style={styles.backButton} />
        <Text accessibilityRole="header" style={styles.title}>Dish details</Text>
      </View>
      <PicturePlaceholder emoji={item.emoji} height={200} />
      <View style={styles.nameRow}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{formatUzs(item.priceUzs)}</Text>
      </View>
      <View style={styles.chips}>
        <Text style={styles.tag}>{item.category}</Text>
        <Text style={styles.tag}>Cooking: {item.prepMinutes} min</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
      {bookingInProgress ? (
        <>
          <Text style={styles.label}>Quantity</Text>
          <Stepper label="Quantity" value={quantity} minusDisabled={quantity <= 1} plusDisabled={quantity >= MAX_QUANTITY} onMinus={() => setQuantity(quantity - 1)} onPlus={() => setQuantity(quantity + 1)} />
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  backButton: { minWidth: 110 },
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  nameRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: spacing.sm },
  name: { fontSize: fontSize.hero, fontWeight: '800', color: colors.text, flexShrink: 1 },
  price: { fontSize: fontSize.subtitle, fontWeight: '800', color: colors.primary },
  chips: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  tag: { minHeight: 40, paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface, fontSize: fontSize.body, fontWeight: '600', color: colors.text, overflow: 'hidden' },
  description: { fontSize: fontSize.body, lineHeight: 26, color: colors.text },
  label: { fontSize: fontSize.body, fontWeight: '700', color: colors.textMuted, marginBottom: -8 },
  hint: { fontSize: fontSize.body, fontWeight: '600', color: colors.textMuted, textAlign: 'center' },
});
