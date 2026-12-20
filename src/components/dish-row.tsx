import { Pressable, StyleSheet, Text, View } from 'react-native';

import { PicturePlaceholder } from '@/components/picture-placeholder';
import { formatUzs } from '@/domain/format';
import type { MenuItem } from '@/domain/types';
import { colors, fontSize, radius } from '@/theme';

type Props = { item: MenuItem; onPress?: () => void };

/** One dish in the menu list; the whole row is one big button when onPress is given. */
export function DishRow({ item, onPress }: Props) {
  const content = (
    <>
      <PicturePlaceholder emoji={item.emoji} height={88} width={88} />
      <View style={styles.texts}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{formatUzs(item.priceUzs)}</Text>
        <Text style={styles.minutes}>{item.prepMinutes} min</Text>
      </View>
      {onPress ? <Text style={styles.chevron}>›</Text> : null}
    </>
  );
  if (!onPress) return <View style={styles.row}>{content}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${item.name}, ${formatUzs(item.priceUzs)}`} onPress={onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.85 }]}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 16, minHeight: 112, padding: 12, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  texts: { flex: 1, gap: 2 },
  name: { fontSize: fontSize.subtitle, fontWeight: '700', color: colors.text },
  price: { fontSize: fontSize.price, fontWeight: '800', color: colors.primary },
  minutes: { fontSize: fontSize.small, color: colors.textMuted },
  chevron: { fontSize: 36, color: colors.primary, fontWeight: '700' },
});
