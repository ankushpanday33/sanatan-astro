import React, { useState } from 'react';
import {
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ASTROLOGERS, RASHIS } from '../data/mockData';
import { colors, radii, typography } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';
import { PromptBanner } from './BhagyaShared';

type Timeframe = 'Today' | 'Weekly' | 'Monthly' | 'Yearly';

interface HoroscopeDetailProps {
  initialFocus?: 'vedic' | 'love';
  onBack?: () => void;
  onNavigateHome?: () => void;
  onSelectExplore?: (target: 'tarot' | 'panchang' | 'vaastu' | 'love') => void;
}

export const HoroscopeDetail: React.FC<HoroscopeDetailProps> = ({
  initialFocus = 'vedic',
  onBack,
  onNavigateHome,
  onSelectExplore,
}) => {
  const [rashiId, setRashiId] = useState(RASHIS[0].id);
  const [timeframe, setTimeframe] = useState<Timeframe>('Today');
  const [usefulVote, setUsefulVote] = useState<'up' | 'down' | null>(null);

  const activeRashi = RASHIS.find((r) => r.id === rashiId) ?? RASHIS[0];

  const timeframeSuffix: Record<Timeframe, string> = {
    Today: 'today',
    Weekly: 'this week',
    Monthly: 'this month',
    Yearly: 'this year',
  };

  const aspects = [
    {
      title: 'Love',
      body: `${activeRashi.love} The planets ${timeframeSuffix[timeframe]} favour honest words and a deeper kind of trust.`,
    },
    {
      title: 'Man aur bhavnayein',
      body: `Chandra and ${activeRashi.ruler} ask for calm, steady reflection ${timeframeSuffix[timeframe]}. Keep your evenings simple and chant "${activeRashi.mantra}" when the mind feels crowded.`,
    },
    {
      title: 'Travel',
      body: `A short trip or some careful planning ${timeframeSuffix[timeframe]} gets things moving again. North and East are good directions for meetings.`,
    },
    {
      title: 'Career and money',
      body: `${activeRashi.vedic} Stay with your long-term plan ${timeframeSuffix[timeframe]}; small daily effort counts.`,
    },
  ];

  const tips: { title: string; body: string }[] = [
    {
      title: 'Aaj ka upay',
      body: `Chant ${activeRashi.mantra} 11 times before you begin anything important ${timeframeSuffix[timeframe]}.`,
    },
    {
      title: 'If you are single',
      body: 'Guru deepens attraction through real conversation. Talk about values, not just plans for the weekend.',
    },
    {
      title: 'If you are together',
      body: `Keep one quiet evening for each other and say thank you out loud. Your harmony score is ${activeRashi.loveScore}%.`,
    },
  ];

  const exploreItems: {
    id: 'tarot' | 'panchang' | 'vaastu' | 'love';
    label: string;
    icon: AppIconName;
  }[] = [
    { id: 'tarot', label: 'Daily Tarot', icon: 'eye' },
    { id: 'panchang', label: 'Panchang', icon: 'calendar' },
    { id: 'vaastu', label: 'Vaastu', icon: 'compass' },
    { id: 'love', label: 'Love', icon: 'heart' },
  ];

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Sanatan Astro ${timeframe} Horoscope for ${activeRashi.name}: ${activeRashi.vedic}`,
      });
    } catch {
      // Ignore cancelled share
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.topBar}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={styles.backBtn} accessibilityLabel="Back">
            <AppIcon name="arrowLeft" size={20} color={colors.ink} />
          </TouchableOpacity>
        )}
        <Text style={styles.topTitle}>
          {initialFocus === 'love' ? 'Love Rashifal' : 'Rashifal'}
        </Text>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn} hitSlop={8}>
          <AppIcon name="send" size={16} color={colors.primary} />
          <Text style={styles.shareText}>Share</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 32, gap: 22 }}>
        <View style={{ paddingHorizontal: 16, paddingTop: 12 }}>
          <PromptBanner onNavigateHome={onNavigateHome} initialIndex={0} />
        </View>

        {/* Rashi selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}
        >
          {RASHIS.map((r) => {
            const active = r.id === rashiId;
            return (
              <TouchableOpacity
                key={r.id}
                onPress={() => setRashiId(r.id)}
                style={styles.zodiacItem}
              >
                <View style={[styles.zodiacRing, active && styles.zodiacRingActive]}>
                  <Text style={[styles.zodiacSymbol, active && { color: colors.primary }]}>
                    {r.symbol}
                  </Text>
                </View>
                <Text style={[styles.zodiacName, active && styles.zodiacNameActive]}>
                  {r.name.split(' ')[0]}
                </Text>
                {active && <Text style={styles.zodiacDates}>{r.dates}</Text>}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Timeframe tabs */}
        <View style={styles.timeTabs}>
          {(['Today', 'Weekly', 'Monthly', 'Yearly'] as Timeframe[]).map((tf) => {
            const active = timeframe === tf;
            return (
              <TouchableOpacity
                key={tf}
                onPress={() => setTimeframe(tf)}
                style={[styles.timeTab, active && styles.timeTabActive]}
              >
                <Text style={[styles.timeTabText, active && styles.timeTabTextActive]}>{tf}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Reading, set like a printed page */}
        <View style={styles.page}>
          <Text style={styles.eyebrow}>
            {activeRashi.name} · {timeframeSuffix[timeframe]}
          </Text>
          <Text style={styles.pageTitle}>What the stars say about you</Text>
          {aspects.map((a, i) => (
            <View key={a.title} style={[styles.aspect, i > 0 && styles.aspectDivider]}>
              <Text style={styles.aspectTitle}>{a.title}</Text>
              <Text style={styles.aspectBody}>{a.body}</Text>
            </View>
          ))}
        </View>

        {/* Lucky items */}
        <View style={{ paddingHorizontal: 16, gap: 10 }}>
          <Text style={styles.sectionTitle}>Aaj ke shubh sanket</Text>
          <View style={styles.luckyRow}>
            <View style={styles.luckyCol}>
              <Text style={styles.luckyLabel}>Colour</Text>
              <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                <View style={[styles.colorDot, { backgroundColor: colors.success }]} />
                <View style={[styles.colorDot, { backgroundColor: colors.gold }]} />
              </View>
              <Text style={styles.luckySub}>{activeRashi.luckyColor}</Text>
            </View>
            <View style={styles.luckyDivider} />
            <View style={styles.luckyCol}>
              <Text style={styles.luckyLabel}>Numbers</Text>
              <Text style={styles.luckyValue}>{activeRashi.luckyNumber}, 14, 23</Text>
            </View>
            <View style={styles.luckyDivider} />
            <View style={styles.luckyCol}>
              <Text style={styles.luckyLabel}>Letters</Text>
              <Text style={styles.luckyValue}>A, S, R</Text>
            </View>
          </View>
        </View>

        {/* Tips */}
        <View style={{ paddingHorizontal: 16, gap: 4 }}>
          <Text style={styles.sectionTitle}>A few small things to try</Text>
          {tips.map((t, i) => (
            <View key={t.title} style={[styles.tipItem, i > 0 && styles.aspectDivider]}>
              <Text style={styles.tipNum}>{i + 1}</Text>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.tipTitle}>{t.title}</Text>
                <Text style={styles.tipBody}>{t.body}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Feedback */}
        <View style={styles.usefulBar}>
          <Text style={styles.usefulText}>Did this help?</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              onPress={() => setUsefulVote('up')}
              style={[styles.voteBtn, usefulVote === 'up' && styles.voteBtnActive]}
            >
              <Text style={[styles.voteText, usefulVote === 'up' && { color: colors.inkInverse }]}>
                Haan
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setUsefulVote('down')}
              style={[styles.voteBtn, usefulVote === 'down' && styles.voteBtnActive]}
            >
              <Text style={[styles.voteText, usefulVote === 'down' && { color: colors.inkInverse }]}>
                Nahi
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Live astrologers */}
        <View style={{ gap: 10 }}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>Talk it over with someone</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 14 }}
          >
            {ASTROLOGERS.map((astro) => {
              const live = astro.status === 'online';
              return (
                <TouchableOpacity
                  key={astro.id}
                  onPress={onNavigateHome}
                  style={styles.liveAstroItem}
                >
                  <AvatarBadge
                    name={astro.name}
                    size={52}
                    ringColor={live ? colors.danger : colors.border}
                  />
                  <Text style={styles.liveName} numberOfLines={1}>
                    {astro.name.split(' ').slice(0, 2).join(' ')}
                  </Text>
                  <Text style={[styles.liveTag, { color: live ? colors.danger : colors.inkMuted }]}>
                    {live ? 'Live' : astro.badge}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Explore more */}
        {onSelectExplore && (
          <View style={{ gap: 10 }}>
            <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>Aur dekhiye</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}
            >
              {exploreItems.map((exp) => (
                <TouchableOpacity
                  key={exp.id}
                  onPress={() => onSelectExplore(exp.id)}
                  style={styles.exploreCard}
                >
                  <AppIcon name={exp.icon} size={20} color={colors.gold} strokeWidth={1.4} />
                  <Text style={styles.exploreLabel}>{exp.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
    gap: 10,
  },
  backBtn: { padding: 4 },
  topTitle: { ...typography.h2, flex: 1, color: colors.ink },
  shareBtn: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  shareText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  eyebrow: { ...typography.eyebrow, color: colors.gold },

  zodiacItem: { alignItems: 'center', width: 68, gap: 4 },
  zodiacRing: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zodiacRingActive: { borderColor: colors.primary, borderWidth: 1.5, backgroundColor: colors.primarySoft },
  zodiacSymbol: { fontSize: 22, color: colors.inkSecondary },
  zodiacName: { color: colors.inkMuted, fontSize: 12, fontWeight: '500' },
  zodiacNameActive: { color: colors.ink, fontWeight: '600' },
  zodiacDates: { color: colors.inkMuted, fontSize: 9.5, textAlign: 'center' },

  timeTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginHorizontal: 16,
  },
  timeTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginBottom: -1,
  },
  timeTabActive: { borderBottomColor: colors.primary },
  timeTabText: { color: colors.inkMuted, fontSize: 13.5, fontWeight: '500' },
  timeTabTextActive: { color: colors.ink, fontWeight: '600' },

  page: {
    marginHorizontal: 16,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 18,
    paddingVertical: 18,
    gap: 4,
  },
  pageTitle: { ...typography.h1, color: colors.ink, marginBottom: 6 },
  aspect: { paddingVertical: 12, gap: 4 },
  aspectDivider: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  aspectTitle: { fontFamily: typography.h2.fontFamily, fontSize: 16, fontWeight: '600', color: colors.ink },
  aspectBody: { fontSize: 14.5, lineHeight: 23, color: colors.inkSecondary },

  sectionTitle: { ...typography.h2, color: colors.ink },
  luckyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  luckyCol: { flex: 1, gap: 4 },
  luckyLabel: { ...typography.eyebrow, fontSize: 9.5, color: colors.inkMuted },
  luckyValue: { fontFamily: typography.h2.fontFamily, color: colors.ink, fontSize: 16, fontWeight: '600' },
  luckySub: { color: colors.inkSecondary, fontSize: 11 },
  colorDot: { width: 14, height: 14, borderRadius: 7 },
  luckyDivider: { width: 1, height: 36, backgroundColor: colors.border, marginHorizontal: 10 },

  tipItem: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingVertical: 12 },
  tipNum: { fontFamily: typography.h1.fontFamily, fontSize: 20, color: colors.gold, width: 16 },
  tipTitle: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  tipBody: { color: colors.inkSecondary, fontSize: 13.5, lineHeight: 20 },

  usefulBar: {
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.borderSubtle,
  },
  usefulText: { color: colors.inkSecondary, fontSize: 13.5, fontWeight: '500' },
  voteBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  voteBtnActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  voteText: { color: colors.inkSecondary, fontSize: 13, fontWeight: '600' },

  liveAstroItem: { alignItems: 'center', width: 70, gap: 3 },
  liveName: { color: colors.ink, fontSize: 11.5, fontWeight: '500', marginTop: 3 },
  liveTag: { ...typography.eyebrow, fontSize: 9 },

  exploreCard: {
    width: 112,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 12,
    gap: 10,
  },
  exploreLabel: { color: colors.ink, fontSize: 13.5, fontWeight: '600' },
});
