import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/chip';
import { DishRow } from '@/components/dish-row';
import { Screen } from '@/components/screen';
import { MENU_CATEGORIES, menuItemsFor, type MenuFilter } from '@/data/menu';
import { colors, fontSize, spacing } from '@/theme';

export default function MenuScreen() {
  const [filter, setFilter] = useState<MenuFilter>('All');
  const items = menuItemsFor(filter);
  return (
    <Screen>
      <Text accessibilityRole="header" style={styles.title}>Menu</Text>
      <View style={styles.chips}>
        {MENU_CATEGORIES.map((c) => (
          <Chip key={c} label={c} selected={c === filter} onPress={() => setFilter(c)} style={styles.chip} />
        ))}
      </View>
      {items.map((item) => (
        <DishRow key={item.id} item={item} />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  chips: { flexDirection: 'row', gap: spacing.sm },
  chip: { flex: 1 },
});
