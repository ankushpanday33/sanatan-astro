import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, fonts, radii, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';
import { BhagyaHeader } from './BhagyaShared';

interface FestivalEntry {
  name: string;
  paksha: string;
  tithi: string;
}

interface FestivalDayGroup {
  day: number;
  weekday: string;
  tithiShort: string;
  items: FestivalEntry[];
}

interface MonthData {
  key: string;
  title: string;
  year: string;
  startOffset: number; // 0 = Mon ... 6 = Sun
  daysInMonth: number;
  groups: FestivalDayGroup[];
}

const MONTHS: MonthData[] = [
  {
    key: '2026-11',
    title: 'November',
    year: '2026',
    startOffset: 6, // Nov 1, 2026 is Sunday
    daysInMonth: 30,
    groups: [
      {
        day: 8,
        weekday: 'Sun',
        tithiShort: 'Amavasya',
        items: [
          {
            name: 'Diwali / Lakshmi Puja',
            paksha: 'Krishna-Paksha',
            tithi: 'Amavasya',
          },
          {
            name: 'Narak Chaturdashi',
            paksha: 'Krishna-Paksha',
            tithi: 'Chaturdashi',
          },
        ],
      },
      {
        day: 10,
        weekday: 'Tue',
        tithiShort: 'Dwitiya',
        items: [
          { name: 'Bhai Dooj', paksha: 'Shukla-Paksha', tithi: 'Dwitiya' },
        ],
      },
      {
        day: 24,
        weekday: 'Tue',
        tithiShort: 'Purnima',
        items: [
          {
            name: 'Kartik Purnima / Dev Deepawali',
            paksha: 'Shukla-Paksha',
            tithi: 'Purnima',
          },
        ],
      },
    ],
  },
  {
    key: '2026-12',
    title: 'December',
    year: '2026',
    startOffset: 1, // Dec 1, 2026 is Tuesday
    daysInMonth: 31,
    groups: [
      {
        day: 1,
        weekday: 'Tue',
        tithiShort: 'Saptami',
        items: [
          {
            name: 'Kalabhairav Jayanti',
            paksha: 'Krishna-Paksha',
            tithi: 'Krishna Saptami',
          },
          {
            name: 'Kalashtami',
            paksha: 'Krishna-Paksha',
            tithi: 'Krishna Saptami',
          },
          {
            name: 'Masik Krishna Janmashtami',
            paksha: 'Krishna-Paksha',
            tithi: 'Krishna Saptami',
          },
        ],
      },
      {
        day: 2,
        weekday: 'Wed',
        tithiShort: 'Navami',
        items: [
          {
            name: 'Margashirsha Ashtami Vrat',
            paksha: 'Krishna-Paksha',
            tithi: 'Krishna Navami',
          },
        ],
      },
      {
        day: 20,
        weekday: 'Sun',
        tithiShort: 'Ekadashi',
        items: [
          {
            name: 'Mokshada Ekadashi & Gita Jayanti',
            paksha: 'Shukla-Paksha',
            tithi: 'Ekadashi',
          },
        ],
      },
      {
        day: 24,
        weekday: 'Thu',
        tithiShort: 'Purnima',
        items: [
          {
            name: 'Annapurna Jayanti',
            paksha: 'Shukla-Paksha',
            tithi: 'Purnima',
          },
          {
            name: 'Arudra Darshan',
            paksha: 'Shukla-Paksha',
            tithi: 'Purnima',
          },
          {
            name: 'Bhairavi Jayanti',
            paksha: 'Shukla-Paksha',
            tithi: 'Purnima',
          },
          {
            name: 'Margashirsha Purnima',
            paksha: 'Shukla-Paksha',
            tithi: 'Purnima',
          },
        ],
      },
      {
        day: 25,
        weekday: 'Fri',
        tithiShort: 'Pratipada',
        items: [
          {
            name: 'Pausha Begins *North',
            paksha: 'Krishna-Paksha',
            tithi: 'Krishna Pratipada',
          },
        ],
      },
    ],
  },
  {
    key: '2027-01',
    title: 'January',
    year: '2027',
    startOffset: 4, // Jan 1, 2027 is Friday
    daysInMonth: 31,
    groups: [
      {
        day: 14,
        weekday: 'Thu',
        tithiShort: 'Saptami',
        items: [
          {
            name: 'Makar Sankranti / Pongal',
            paksha: 'Shukla-Paksha',
            tithi: 'Saptami',
          },
        ],
      },
      {
        day: 22,
        weekday: 'Fri',
        tithiShort: 'Purnima',
        items: [
          {
            name: 'Pausha Purnima',
            paksha: 'Shukla-Paksha',
            tithi: 'Purnima',
          },
        ],
      },
    ],
  },
];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface FestivalsDetailProps {
  onBack: () => void;
}

export const FestivalsDetail: React.FC<FestivalsDetailProps> = ({ onBack }) => {
  const [monthIdx, setMonthIdx] = useState(1); // December 2026
  const [selectedDay, setSelectedDay] = useState<number | null>(2);

  const month = MONTHS[monthIdx];
  const festivalDayMap = new Map<number, FestivalDayGroup>();
  month.groups.forEach((g) => festivalDayMap.set(g.day, g));

  const cells: (number | null)[] = [
    ...Array(month.startOffset).fill(null),
    ...Array.from({ length: month.daysInMonth }, (_, i) => i + 1),
  ];

  const displayedGroups =
    selectedDay && festivalDayMap.has(selectedDay)
      ? [
          festivalDayMap.get(selectedDay)!,
          ...month.groups.filter((g) => g.day !== selectedDay),
        ]
      : month.groups;

  return (
    <View style={styles.container}>
      <BhagyaHeader
        title="Festivals"
        onBack={onBack}
        shareMessage={`Hindu festivals in ${month.title} ${month.year}, from Sanatan Astro`}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 32 }}
      >
        {/* Month switcher */}
        <View style={styles.monthHeader}>
          <TouchableOpacity
            onPress={() => {
              setMonthIdx((prev) => Math.max(0, prev - 1));
              setSelectedDay(null);
            }}
            disabled={monthIdx === 0}
            style={{ opacity: monthIdx === 0 ? 0.3 : 1, padding: 6 }}
            accessibilityLabel="Previous month"
          >
            <AppIcon name="chevronLeft" size={20} color={colors.ink} />
          </TouchableOpacity>
          <View style={{ alignItems: 'center' }}>
            <Text style={styles.monthYear}>{month.year}</Text>
            <Text style={styles.monthTitle}>{month.title}</Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setMonthIdx((prev) => Math.min(MONTHS.length - 1, prev + 1));
              setSelectedDay(null);
            }}
            disabled={monthIdx === MONTHS.length - 1}
            style={{
              opacity: monthIdx === MONTHS.length - 1 ? 0.3 : 1,
              padding: 6,
            }}
            accessibilityLabel="Next month"
          >
            <AppIcon name="chevronRight" size={20} color={colors.ink} />
          </TouchableOpacity>
        </View>

        {/* Calendar grid */}
        <View style={styles.calendarBox}>
          <View style={styles.weekRow}>
            {WEEKDAYS.map((wd) => (
              <Text key={wd} style={[styles.weekLabel, wd === 'Sun' && { color: colors.primary }]}>
                {wd}
              </Text>
            ))}
          </View>
          <View style={styles.daysGrid}>
            {cells.map((day, i) => {
              if (day === null) {
                return <View key={`empty-${i}`} style={styles.dayCell} />;
              }
              const group = festivalDayMap.get(day);
              const isSelected = selectedDay === day;
              return (
                <TouchableOpacity
                  key={day}
                  onPress={() => setSelectedDay(day === selectedDay ? null : day)}
                  style={styles.dayCell}
                >
                  <View style={[styles.dayCircle, isSelected && styles.dayCircleSelected]}>
                    <Text style={[styles.dayNum, isSelected && styles.dayNumSelected]}>{day}</Text>
                  </View>
                  {group ? (
                    <Text style={styles.dayTithi} numberOfLines={1}>
                      {group.tithiShort}
                    </Text>
                  ) : (
                    <Text style={styles.dayTithi}> </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Festival list grouped by day */}
        <View>
          {displayedGroups.map((group, gi) => (
            <View key={group.day} style={[styles.groupRow, gi > 0 && styles.groupDivider]}>
              <View style={styles.dateCol}>
                <Text style={styles.groupDayNum}>{group.day}</Text>
                <Text style={styles.groupWeekday}>{group.weekday}</Text>
              </View>
              <View style={{ flex: 1, gap: 12 }}>
                {group.items.map((fest) => (
                  <View key={fest.name} style={{ gap: 2 }}>
                    <Text style={styles.festName}>{fest.name}</Text>
                    <Text style={styles.festMeta}>
                      {fest.paksha.replace('-', ' ')} · {fest.tithi}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  monthTitle: { ...typography.h1, color: colors.ink },
  monthYear: { ...typography.eyebrow, color: colors.gold },
  calendarBox: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    backgroundColor: colors.surface,
    gap: 8,
  },
  weekRow: {
    flexDirection: 'row',
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  weekLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.6,
    color: colors.inkMuted,
  },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: {
    width: '14.28%',
    alignItems: 'center',
    paddingVertical: 5,
    gap: 1,
  },
  dayCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleSelected: {
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  dayNum: { fontSize: 14, fontWeight: '500', color: colors.ink },
  dayNumSelected: { fontWeight: '700', color: colors.primary },
  dayTithi: { fontSize: 9, color: colors.gold, fontWeight: '500' },
  groupRow: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
    paddingVertical: 14,
  },
  groupDivider: { borderTopWidth: 1, borderTopColor: colors.border },
  dateCol: {
    width: 44,
    alignItems: 'center',
  },
  groupDayNum: { fontFamily: fonts.serif, fontSize: 26, fontWeight: '600', color: colors.primary, lineHeight: 30 },
  groupWeekday: { ...typography.eyebrow, fontSize: 9.5, color: colors.inkMuted },
  festName: { fontFamily: fonts.serif, fontSize: 16, fontWeight: '600', color: colors.ink },
  festMeta: { fontSize: 12.5, color: colors.inkMuted },
});