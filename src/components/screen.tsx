import { useEffect, useRef, type ComponentRef, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme';

type Props = {
  children: ReactNode;
  footer?: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  /** when this value changes (and is not empty) the page scrolls to the bottom, e.g. to show a new result */
  scrollKey?: string;
};

/** A page: scrollable content on the cream background, optional footer that stays at the bottom. */
export function Screen({ children, footer, contentStyle, scrollKey }: Props) {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    if (scrollKey) setTimeout(() => ref.current?.scrollToEnd({ animated: true }), 50);
  }, [scrollKey]);
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView ref={ref} contentContainerStyle={[styles.content, contentStyle]} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, gap: spacing.md, paddingBottom: spacing.xl },
  footer: { padding: spacing.md, gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.background },
});
