import { Text } from 'react-native';

import { Screen } from '@/components/screen';
import { colors, fontSize } from '@/theme';

export default function MenuScreen() {
  return (
    <Screen>
      <Text accessibilityRole="header" style={{ fontSize: fontSize.title, fontWeight: '800', color: colors.text }}>Menu</Text>
      <Text style={{ fontSize: fontSize.body, color: colors.textMuted }}>Coming soon.</Text>
    </Screen>
  );
}
