import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { PicturePlaceholder } from '@/components/picture-placeholder';
import { Screen } from '@/components/screen';
import { RESTAURANT, colors, fontSize, spacing } from '@/theme';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <Screen>
      <Text accessibilityRole="header" style={styles.title}>{RESTAURANT.name}</Text>
      <PicturePlaceholder emoji="🍲" height={200} />
      <Text style={styles.hours}>{RESTAURANT.hours}</Text>
      <Text style={styles.welcome}>{RESTAURANT.welcome}</Text>
      <View style={styles.buttons}>
        <Button large label="Book a table" onPress={() => router.navigate('/bookings/new')} />
        <Button large variant="secondary" label="View menu" onPress={() => router.navigate('/menu')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.hero, fontWeight: '800', color: colors.text, textAlign: 'center' },
  hours: { fontSize: fontSize.subtitle, fontWeight: '700', color: colors.primary },
  welcome: { fontSize: fontSize.body, color: colors.text, lineHeight: 26 },
  buttons: { gap: spacing.md, marginTop: spacing.sm },
});
