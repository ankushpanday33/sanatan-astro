import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PANCHANG_DATES } from '../data/mockData';
import { colors, fonts, radii, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';
import {
  BhagyaHeader,
  BhagyaRoute,
  ExploreMoreStrip,
  LiveAstrologersStrip,
  PromptBanner,
} from './BhagyaShared';

interface PanchangDetailProps {
  onBack: () => void;
  onNavigateHome?: () => void;
  onSelectExplore: (route: BhagyaRoute) => void;
}

const CITIES = [
  { name: 'Delhi', offsetMin: 0 },
  { name: 'Mumbai', offsetMin: 24 },
  { name: 'Varanasi', offsetMin: -18 },
  { name: 'Bengaluru', offsetMin: 14 },
];

const DATE_LABELS: Record<string, { label: string; full: string }> = {
  '2026-12-02': { label: 'Today', full: 'Wednesday, 2 December 2026' },
  '2026-12-03': { label: 'Tomorrow', full: 'Thursday, 3 December 2026' },
  '2026-12-04': { label: 'Dec 04', full: 'Friday, 4 December 2026' },
};

// One almanac line: label on the left, value on the right, dotted rule between rows.
const AlmanacRow: React.FC<{ label: string; value: string; note?: string; tone?: 'good' | 'avoid' }> = ({
  label,
  value,
  note,
  tone,
}) => (
  <View style={styles.row}>
    <View style={{ flex: 1 }}>
      <Text style={styles.rowLabel}>{label}</Text>
      {note ? <Text style={styles.rowNote}>{note}</Text> : null}
    </View>
    <Text
      style={[
        styles.rowValue,
        tone === 'good' && { color: colors.success },
        tone === 'avoid' && { color: colors.danger },
      ]}
    >
      {value}
    </Text>
  </View>
);

export const PanchangDetail: React.FC<PanchangDetailProps> = ({
  onBack,
  onNavigateHome,
  onSelectExplore,
}) => {
  const dateKeys = Object.keys(PANCHANG_DATES);
  const [selectedDate, setSelectedDate] = useState(dateKeys[0]);
  const [cityIdx, setCityIdx] = useState(0);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const panchang = PANCHANG_DATES[selectedDate];
  const dateMeta = DATE_LABELS[selectedDate] || {
    label: selectedDate,
    full: selectedDate,
  };
  const city = CITIES[cityIdx];

  return (
    <View style={styles.container}>
      <BhagyaHeader
        title="Panchang"
        onBack={onBack}
        shareMessage={`Today's Panchang (${dateMeta.full}, ${city.name}): ${panchang.tithi} • Nakshatra: ${panchang.nakshatra} • Abhijeet Muhurat: ${panchang.abhijit}`}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 16, gap: 22, paddingBottom: 32 }}
      >
        <PromptBanner onNavigateHome={onNavigateHome} initialIndex={2} />

        {/* Masthead: date and city, like the top of a printed almanac page */}
        <View style={styles.masthead}>
          <View style={styles.mastheadRow}>
            <TouchableOpacity
              onPress={() => setShowDatePicker((prev) => !prev)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
            >
              <Text style={styles.todayHeading}>{dateMeta.label}</Text>
              <AppIcon name="chevronDown" size={16} color={colors.inkMuted} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setCityIdx((prev) => (prev + 1) % CITIES.length)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
              hitSlop={8}
            >
              <AppIcon name="mapPin" size={16} color={colors.inkMuted} />
              <Text style={styles.cityText}>{city.name}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.dateSub}>{dateMeta.full}</Text>
          <Text style={styles.tithiLine}>{panchang.tithi}</Text>

          {showDatePicker && (
            <View style={styles.dateChipRow}>
              {dateKeys.map((dk) => {
                const active = dk === selectedDate;
                return (
                  <TouchableOpacity
                    key={dk}
                    onPress={() => {
                      setSelectedDate(dk);
                      setShowDatePicker(false);
                    }}
                    style={[styles.dateChip, active && styles.dateChipActive]}
                  >
                    <Text style={[styles.dateChipText, active && styles.dateChipTextActive]}>
                      {DATE_LABELS[dk]?.label || dk}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        {/* Sun and moon timings in a single ruled strip */}
        <View style={styles.sunMoonGrid}>
          {[
            { label: 'Sunrise', time: panchang.sunrise },
            { label: 'Sunset', time: panchang.sunset },
            { label: 'Moonrise', time: '12:38 AM' },
            { label: 'Moonset', time: '01:08 PM' },
          ].map((item, i) => (
            <View key={item.label} style={[styles.sunMoonCell, i > 0 && styles.sunMoonDivider]}>
              <Text style={styles.sunMoonLabel}>{item.label}</Text>
              <Text style={styles.sunMoonTime}>{item.time}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.eyebrow}>Muhurat</Text>
          <Text style={styles.sectionTitle}>Good and difficult hours</Text>
          <View style={styles.ledger}>
            <AlmanacRow label="Abhijeet Muhurat" note="Best window to begin something" value={panchang.abhijit} tone="good" />
            <AlmanacRow label="Gulika Kaal" note="Fine for routine work" value="10:52 AM - 12:10 PM" />
            <AlmanacRow label="Rahu Kaal" note="Avoid new starts" value={panchang.rahuKaal} tone="avoid" />
            <AlmanacRow label="Yamaganda" note="Avoid travel if you can" value="08:15 AM - 09:34 AM" tone="avoid" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.eyebrow}>Panchang</Text>
          <Text style={styles.sectionTitle}>The five limbs of the day</Text>
          <View style={styles.ledger}>
            <AlmanacRow label="Tithi" value={panchang.tithi} />
            <AlmanacRow label="Nakshatra" value={panchang.nakshatra} />
            <AlmanacRow label="Yog" value={panchang.yoga} />
            <AlmanacRow label="Karan" value={panchang.karana} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.eyebrow}>Hindu calendar</Text>
          <Text style={styles.sectionTitle}>Samvat and signs</Text>
          <View style={styles.ledger}>
            <AlmanacRow label="Vikram Samvat" value="2083" />
            <AlmanacRow label="Shaka Samvat" value="1948" />
            <AlmanacRow label="Disha Shool" value="North" />
            <AlmanacRow label="Ayana" value="Dakshinayana" />
            <AlmanacRow label="Moon sign" value="Leo" />
            <AlmanacRow label="Sun sign" value="Scorpio" />
          </View>
        </View>

        <LiveAstrologersStrip onNavigateHome={onNavigateHome} />
        <ExploreMoreStrip current="panchang" onSelect={onSelectExplore} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  masthead: {
    gap: 4,
    paddingBottom: 14,
    borderBottomWidth: 2,
    borderBottomColor: colors.ink,
  },
  mastheadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  todayHeading: { ...typography.display, color: colors.ink },
  dateSub: { ...typography.caption, color: colors.inkMuted },
  tithiLine: {
    fontFamily: fonts.serif,
    fontStyle: 'italic',
    fontSize: 15,
    color: colors.primary,
    marginTop: 4,
  },
  cityText: { fontSize: 14, fontWeight: '600', color: colors.ink, textDecorationLine: 'underline' },
  dateChipRow: { flexDirection: 'row', gap: 16, marginTop: 8 },
  dateChip: { paddingVertical: 4, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  dateChipActive: { borderBottomColor: colors.primary },
  dateChipText: { fontSize: 13, fontWeight: '500', color: colors.inkMuted },
  dateChipTextActive: { color: colors.ink, fontWeight: '600' },
  sunMoonGrid: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sunMoonCell: { flex: 1, alignItems: 'center', gap: 3 },
  sunMoonDivider: { borderLeftWidth: 1, borderLeftColor: colors.borderSubtle },
  sunMoonLabel: { ...typography.eyebrow, fontSize: 9.5, color: colors.gold },
  sunMoonTime: { fontSize: 13.5, fontWeight: '600', color: colors.ink },
  section: { gap: 2 },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  sectionTitle: { ...typography.h2, color: colors.ink, marginBottom: 6 },
  ledger: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    borderStyle: 'dotted',
  },
  rowLabel: { fontSize: 14, color: colors.inkSecondary },
  rowNote: { fontSize: 11.5, color: colors.inkMuted, marginTop: 1 },
  rowValue: { fontSize: 14, fontWeight: '600', color: colors.ink, textAlign: 'right', flexShrink: 1 },
});
