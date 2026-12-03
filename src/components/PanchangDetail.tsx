import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PANCHANG_DATES } from '../data/mockData';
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
  '2026-12-02': { label: 'Today', full: 'Wednesday | December 2, 2026' },
  '2026-12-03': { label: 'Tomorrow', full: 'Thursday | December 3, 2026' },
  '2026-12-04': { label: 'Dec 04', full: 'Friday | December 4, 2026' },
};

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
        contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}
      >
        <PromptBanner onNavigateHome={onNavigateHome} initialIndex={2} />

        {/* Date & City Selector Row */}
        <View style={styles.topMetaRow}>
          <TouchableOpacity
            onPress={() => setShowDatePicker((prev) => !prev)}
            style={{ gap: 2 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Text style={styles.todayHeading}>{dateMeta.label}</Text>
              <AppIcon name="chevronDown" size={16} color="#2A211B" />
            </View>
            <Text style={styles.dateSub}>{dateMeta.full}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setCityIdx((prev) => (prev + 1) % CITIES.length)}
            style={styles.cityPill}
          >
            <Text style={styles.cityText}>{city.name}</Text>
            <AppIcon name="chevronDown" size={16} color="#5B4E44" />
          </TouchableOpacity>
        </View>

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
                  <Text
                    style={[
                      styles.dateChipText,
                      active && { color: '#FFFFFF' },
                    ]}
                  >
                    {DATE_LABELS[dk]?.label || dk}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* 4-Column Sun / Moon Timings */}
        <View style={styles.sunMoonGrid}>
          {[
            { label: 'Sunrise', time: panchang.sunrise, icon: 'sun' as const },
            { label: 'Sunset', time: panchang.sunset, icon: 'sun' as const },
            { label: 'Moonrise', time: '12:38 AM', icon: 'planet' as const },
            { label: 'Moonset', time: '01:08 PM', icon: 'planet' as const },
          ].map((item) => (
            <View key={item.label} style={styles.sunMoonCell}>
              <AppIcon name={item.icon} size={24} color="#B5761A" />
              <Text style={styles.sunMoonLabel}>{item.label}</Text>
              <Text style={styles.sunMoonTime}>{item.time}</Text>
            </View>
          ))}
        </View>

        {/* Auspicious / Inauspicious Time 2x2 Grid */}
        <View style={{ gap: 10 }}>
          <Text style={styles.sectionTitle}>Auspicious/ Inauspicious Time</Text>
          <View style={styles.timeGrid}>
            <View style={[styles.timeCard, { backgroundColor: '#E2EDEC' }]}>
              <Text style={styles.timeTitle}>Abhijeet Muhurat</Text>
              <Text style={styles.timeValue}>{panchang.abhijit}</Text>
            </View>
            <View style={[styles.timeCard, { backgroundColor: '#F7EDD3' }]}>
              <Text style={styles.timeTitle}>GuliKaal</Text>
              <Text style={styles.timeValue}>10:52 AM - 12:10 PM</Text>
            </View>
            <View style={[styles.timeCard, { backgroundColor: '#F5E3E2' }]}>
              <Text style={styles.timeTitle}>Rahukaal</Text>
              <Text style={styles.timeValue}>{panchang.rahuKaal}</Text>
            </View>
            <View style={[styles.timeCard, { backgroundColor: '#F1E5EA' }]}>
              <Text style={styles.timeTitle}>Yamghant kaal</Text>
              <Text style={styles.timeValue}>08:15 AM - 09:34 AM</Text>
            </View>
          </View>
        </View>

        {/* Panchang Card */}
        <View style={{ gap: 10 }}>
          <Text style={styles.sectionTitle}>Panchang</Text>
          <View style={styles.panchangBox}>
            <View style={styles.panchangTop}>
              <Text style={styles.panchangLabel}>Tithi</Text>
              <Text style={styles.panchangVal}>{panchang.tithi}</Text>
            </View>
            <View style={styles.panchangBottomRow}>
              <View style={styles.panchangSubCell}>
                <Text style={styles.panchangLabel}>Nakshatra</Text>
                <Text style={styles.panchangSubVal}>{panchang.nakshatra}</Text>
              </View>
              <View style={[styles.panchangSubCell, styles.cellDivider]}>
                <Text style={styles.panchangLabel}>Yog</Text>
                <Text style={styles.panchangSubVal}>{panchang.yoga}</Text>
              </View>
              <View style={styles.panchangSubCell}>
                <Text style={styles.panchangLabel}>Karan</Text>
                <Text style={styles.panchangSubVal}>{panchang.karana}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Hindu Calendar Card */}
        <View style={{ gap: 10 }}>
          <Text style={styles.sectionTitle}>Hindu Calendar</Text>
          <View style={styles.tableBox}>
            <View style={styles.tableRow}>
              <View style={styles.tableCell}>
                <Text style={styles.panchangLabel}>Vikram Samvat</Text>
                <Text style={styles.panchangVal}>2083</Text>
              </View>
              <View style={[styles.tableCell, styles.cellLeftBorder]}>
                <Text style={styles.panchangLabel}>Shaka Samvat</Text>
                <Text style={styles.panchangVal}>1948</Text>
              </View>
            </View>
            <View style={[styles.tableRow, styles.rowTopBorder]}>
              <View style={styles.tableCell}>
                <Text style={styles.panchangLabel}>Disha Shool</Text>
                <Text style={styles.panchangVal}>NORTH</Text>
              </View>
              <View style={[styles.tableCell, styles.cellLeftBorder]}>
                <Text style={styles.panchangLabel}>Ayana</Text>
                <Text style={styles.panchangVal}>Dakshinayana</Text>
              </View>
            </View>
            <View style={[styles.tableRow, styles.rowTopBorder]}>
              <View style={styles.tableCell}>
                <Text style={styles.panchangLabel}>Moon Sign</Text>
                <Text style={styles.panchangVal}>Leo</Text>
              </View>
              <View style={[styles.tableCell, styles.cellLeftBorder]}>
                <Text style={styles.panchangLabel}>Sun Sign</Text>
                <Text style={styles.panchangVal}>Scorpio</Text>
              </View>
            </View>
          </View>
        </View>

        <LiveAstrologersStrip onNavigateHome={onNavigateHome} />
        <ExploreMoreStrip current="panchang" onSelect={onSelectExplore} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  topMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  todayHeading: { fontSize: 16, fontWeight: '800', color: '#2A211B' },
  dateSub: { fontSize: 12, color: '#7A6B5E' },
  cityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#EBD597',
    backgroundColor: '#F7EDD3',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  cityText: { fontSize: 13, fontWeight: '700', color: '#2A211B' },
  dateChipRow: { flexDirection: 'row', gap: 8 },
  dateChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: '#F2EADC',
  },
  dateChipActive: { backgroundColor: '#C8531A' },
  dateChipText: { fontSize: 12, fontWeight: '700', color: '#5B4E44' },
  sunMoonGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 14,
    backgroundColor: '#F7EDD3',
    borderWidth: 1,
    borderColor: '#F7EDD3',
  },
  sunMoonCell: { flex: 1, alignItems: 'center', gap: 4 },
  sunMoonLabel: { fontSize: 11, fontWeight: '600', color: '#7A6B5E' },
  sunMoonTime: { fontSize: 12, fontWeight: '800', color: '#2A211B' },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#2A211B' },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeCard: {
    width: '48%',
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  timeTitle: { fontSize: 13, fontWeight: '800', color: '#2A211B' },
  timeValue: { fontSize: 12, fontWeight: '600', color: '#5B4E44' },
  panchangBox: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8DECD',
    backgroundColor: '#FAF5EC',
    overflow: 'hidden',
  },
  panchangTop: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8DECD',
    gap: 4,
  },
  panchangLabel: { fontSize: 11, color: '#7A6B5E', fontWeight: '600' },
  panchangVal: { fontSize: 13, color: '#2A211B', fontWeight: '800' },
  panchangBottomRow: { flexDirection: 'row' },
  panchangSubCell: { flex: 1, padding: 12, gap: 4 },
  panchangSubVal: { fontSize: 12, color: '#2A211B', fontWeight: '800' },
  cellDivider: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#E8DECD',
  },
  tableBox: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8DECD',
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  tableRow: { flexDirection: 'row' },
  tableCell: { flex: 1, padding: 12, gap: 4 },
  cellLeftBorder: { borderLeftWidth: 1, borderLeftColor: '#E8DECD' },
  rowTopBorder: { borderTopWidth: 1, borderTopColor: '#E8DECD' },
});
