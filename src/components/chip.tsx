import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { BUTTON_MIN_HEIGHT, colors, fontSize, radius } from '@/theme';

type Props = { label: string; selected?: boolean; onPress: () => void; testID?: string; style?: StyleProp<ViewStyle> };

/** Small choice button (category, time of day). Selected = tinted background and thick border. */
export function Chip({ label, selected = false, onPress, testID, style }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      testID={testID}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected, style]}>
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { minHeight: BUTTON_MIN_HEIGHT, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center', borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface },
  selected: { borderColor: colors.primary, backgroundColor: colors.selected },
  label: { fontSize: fontSize.body, fontWeight: '600', color: colors.text },
  selectedLabel: { color: colors.primary, fontWeight: '800' },
});
