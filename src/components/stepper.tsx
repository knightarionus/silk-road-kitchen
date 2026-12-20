import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BUTTON_MIN_HEIGHT, colors, fontSize, radius } from '@/theme';

type Props = { value: number | string; onMinus: () => void; onPlus: () => void; minusDisabled?: boolean; plusDisabled?: boolean; label: string; testID?: string };

/** Big  [ - ]  value  [ + ]  control. Each button is 56 x 56 px. */
export function Stepper({ value, onMinus, onPlus, minusDisabled, plusDisabled, label, testID }: Props) {
  return (
    <View style={styles.row} testID={testID}>
      <Pressable accessibilityRole="button" accessibilityLabel={`${label}: less`} disabled={minusDisabled} onPress={onMinus} style={[styles.button, minusDisabled && styles.disabled]}>
        <Text style={styles.sign}>-</Text>
      </Pressable>
      <Text accessibilityLabel={`${label}: ${value}`} style={styles.value}>{value}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`${label}: more`} disabled={plusDisabled} onPress={onPlus} style={[styles.button, plusDisabled && styles.disabled]}>
        <Text style={styles.sign}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  button: { width: BUTTON_MIN_HEIGHT, height: BUTTON_MIN_HEIGHT, borderRadius: radius.md, borderWidth: 2, borderColor: colors.primary, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  disabled: { opacity: 0.35 },
  sign: { fontSize: 34, fontWeight: '700', color: colors.primary, lineHeight: 38 },
  value: { flex: 1, textAlign: 'center', fontSize: fontSize.title, fontWeight: '800', color: colors.text },
});
