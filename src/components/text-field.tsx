import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { BUTTON_MIN_HEIGHT, colors, fontSize, radius } from '@/theme';

type Props = Pick<TextInputProps, 'value' | 'onChangeText' | 'placeholder' | 'keyboardType' | 'autoComplete' | 'textContentType'> & { error?: string };

export function TextField({ error, ...input }: Props) {
  return (
    <View style={{ gap: 4 }}>
      <TextInput accessibilityLabel={input.placeholder} placeholderTextColor={colors.textMuted} style={[styles.input, !!error && styles.inputError]} {...input} />
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: { minHeight: BUTTON_MIN_HEIGHT, borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 16, fontSize: fontSize.body, color: colors.text },
  inputError: { borderColor: colors.danger },
  error: { fontSize: fontSize.small, color: colors.danger, fontWeight: '600' },
});
