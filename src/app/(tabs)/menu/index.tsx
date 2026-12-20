import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { DishRow } from '@/components/dish-row';
import { Screen } from '@/components/screen';
import { MENU_CATEGORIES, menuItemsFor, type MenuFilter } from '@/data/menu';
import { preOrderItemCount } from '@/domain/preorder';
import { useBookingStore } from '@/state/booking-store';
import { colors, fontSize, spacing } from '@/theme';

export default function MenuScreen() {
  const router = useRouter();
  const { draft } = useBookingStore();
  const [filter, setFilter] = useState<MenuFilter>('All');
  const items = menuItemsFor(filter);
  return (
    <Screen
      footer={
        draft.tableNumber !== undefined ? (
          <Button large variant="secondary" label={`View pre-order (${preOrderItemCount(draft.items)})`} onPress={() => router.navigate('/bookings/preorder')} />
        ) : undefined
      }>
      <Text accessibilityRole="header" style={styles.title}>Menu</Text>
      <View style={styles.chips}>
        {MENU_CATEGORIES.map((c) => (
          <Chip key={c} label={c} selected={c === filter} onPress={() => setFilter(c)} style={styles.chip} />
        ))}
      </View>
      {items.map((item) => (
        <DishRow key={item.id} item={item} onPress={() => router.push(`/menu/${item.id}`)} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  chips: { flexDirection: 'row', gap: spacing.sm },
  chip: { flex: 1 },
});
