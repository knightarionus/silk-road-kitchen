import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius } from '@/theme';

type Props = { emoji: string; height?: number; width?: number; style?: StyleProp<ViewStyle>; fontSize?: number };

/** Stands for the crossed "picture" boxes of the wireframes (no real photos yet). */
export function PicturePlaceholder({ emoji, height = 160, width, style, fontSize }: Props) {
  return (
    <View accessibilityRole="image" style={[styles.box, { height, width }, style]}>
      <Text style={{ fontSize: fontSize ?? Math.round(height * 0.5) }}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.pictureBackground, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
});
