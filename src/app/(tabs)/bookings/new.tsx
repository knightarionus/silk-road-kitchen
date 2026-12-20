import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Screen } from '@/components/screen';
import { Stepper } from '@/components/stepper';
import { TextField } from '@/components/text-field';
import { MAX_GUESTS, MIN_GUESTS, TABLES, TIME_SLOTS, bookableDates } from '@/data/restaurant';
import { findFreeTable, suggestOtherTimes } from '@/domain/booking';
import { dateLabel, todayString } from '@/domain/dates';
import { useBookingStore } from '@/state/booking-store';
import { BUTTON_MIN_HEIGHT, colors, fontSize, radius, spacing } from '@/theme';

type Result = { kind: 'free'; tableNumber: number } | { kind: 'none'; suggestions: string[] };

const phoneDigits = (s: string) => s.replace(/\D/g, '');

export default function BookATableScreen() {
  const router = useRouter();
  const { bookings, draft, updateDraft } = useBookingStore();
  const [result, setResult] = useState<Result | null>(null);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const dates = bookableDates(todayString());
  const dateIndex = Math.max(0, dates.indexOf(draft.date));

  // any change of the slot clears the old result (see requirements)
  const changeSlot = (patch: { date?: string; time?: string; guests?: number }) => {
    updateDraft(patch);
    setResult(null);
  };

  const findTable = () => {
    const next: { name?: string; phone?: string } = {};
    if (draft.name.trim().length === 0) next.name = 'Please enter your name.';
    if (phoneDigits(draft.phone).length < 9) next.phone = 'Please enter your phone number (at least 9 digits).';
    setErrors(next);
    if (next.name || next.phone) {
      setResult(null);
      return;
    }
    const table = findFreeTable(TABLES, bookings, draft.date, draft.time, draft.guests);
    if (table) {
      updateDraft({ tableNumber: table.number });
      setResult({ kind: 'free', tableNumber: table.number });
    } else {
      updateDraft({ tableNumber: undefined });
      setResult({ kind: 'none', suggestions: suggestOtherTimes(TABLES, bookings, draft.date, draft.time, draft.guests, TIME_SLOTS) });
    }
  };

  return (
    <Screen
      scrollKey={result ? `${result.kind}-${draft.date}-${draft.time}-${draft.guests}` : undefined}
      footer={
        result?.kind === 'free' ? (
          <Button large label="Choose dishes" onPress={() => router.navigate('/menu')} />
        ) : (
          <Button large label="Find a table" onPress={findTable} />
        )
      }>
      <Text accessibilityRole="header" style={styles.title}>Book a table</Text>

      <Text style={styles.label}>Date</Text>
      <View style={styles.dateRow}>
        <Button label="<" variant="secondary" style={styles.arrow} disabled={dateIndex === 0} onPress={() => changeSlot({ date: dates[dateIndex - 1] })} />
        <Text style={styles.dateText}>{dateLabel(draft.date)}</Text>
        <Button label=">" variant="secondary" style={styles.arrow} disabled={dateIndex === dates.length - 1} onPress={() => changeSlot({ date: dates[dateIndex + 1] })} />
      </View>

      <Text style={styles.label}>Time</Text>
      <View style={styles.times}>
        {TIME_SLOTS.map((t) => (
          <Chip key={t} label={t} selected={t === draft.time} onPress={() => changeSlot({ time: t })} style={styles.timeChip} />
        ))}
      </View>

      <Text style={styles.label}>Guests</Text>
      <Stepper label="Guests" value={draft.guests} minusDisabled={draft.guests <= MIN_GUESTS} plusDisabled={draft.guests >= MAX_GUESTS} onMinus={() => changeSlot({ guests: draft.guests - 1 })} onPlus={() => changeSlot({ guests: draft.guests + 1 })} />

      <TextField placeholder="Your name" value={draft.name} onChangeText={(name) => updateDraft({ name })} autoComplete="name" textContentType="name" error={errors.name} />
      <TextField placeholder="Phone number" value={draft.phone} onChangeText={(phone) => updateDraft({ phone })} keyboardType="phone-pad" autoComplete="tel" textContentType="telephoneNumber" error={errors.phone} />

      {result?.kind === 'free' ? (
        <View style={[styles.box, styles.boxFree]} accessibilityRole="alert">
          <Text style={styles.boxFreeText}>✓ A table for {draft.guests} is free at {draft.time} (Table {result.tableNumber}).</Text>
        </View>
      ) : null}
      {result?.kind === 'none' ? (
        <View style={[styles.box, styles.boxNone]} accessibilityRole="alert">
          <Text style={styles.boxNoneText}>Sorry, no table for {draft.guests} at {draft.time} on {dateLabel(draft.date)}.</Text>
          {result.suggestions.length > 0 ? (
            <>
              <Text style={styles.boxNoneText}>Try another time:</Text>
              <View style={styles.times}>
                {result.suggestions.map((t) => (
                  <Chip key={t} label={t} onPress={() => changeSlot({ time: t })} style={styles.timeChip} />
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.boxNoneText}>No table is free on this day. Please try another date.</Text>
          )}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  label: { fontSize: fontSize.body, fontWeight: '700', color: colors.textMuted, marginBottom: -8 },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  arrow: { width: BUTTON_MIN_HEIGHT, paddingHorizontal: 0 },
  dateText: { flex: 1, textAlign: 'center', fontSize: fontSize.subtitle, fontWeight: '800', color: colors.text },
  times: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  timeChip: { width: '31.5%', flexGrow: 0 },
  box: { borderRadius: radius.md, borderWidth: 2, padding: spacing.md, gap: spacing.sm },
  boxFree: { borderColor: colors.success, backgroundColor: '#E8F5E9' },
  boxFreeText: { fontSize: fontSize.body, fontWeight: '700', color: colors.success },
  boxNone: { borderColor: colors.danger, backgroundColor: '#FDECEA' },
  boxNoneText: { fontSize: fontSize.body, fontWeight: '600', color: colors.text },
});
