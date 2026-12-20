import { Text } from 'react-native';

import { Screen } from '@/components/screen';
import { colors, fontSize } from '@/theme';

export default function BookingsScreen() {
  return (
    <Screen>
      <Text accessibilityRole="header" style={{ fontSize: fontSize.title, fontWeight: '800', color: colors.text }}>My bookings</Text>
      <Text style={{ fontSize: fontSize.body, color: colors.textMuted }}>Coming soon.</Text>
    </Screen>
  );
}
