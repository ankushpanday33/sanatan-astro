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
import { AppIcon } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';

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
  const [activeAspectIdx, setActiveAspectIdx] = useState(0);
  const [usefulVote, setUsefulVote] = useState<'up' | 'down' | null>(null);

  const activeRashi = RASHIS.find((r) => r.id === rashiId) ?? RASHIS[0];

  const timeframeSuffix: Record<Timeframe, string> = {
    Today: 'today',
    Weekly: 'this week',
    Monthly: 'this month',
    Yearly: 'this year',
  };

  const aspectCards = [
    {
      title: 'Love',
      icon: 'heartSolid' as const,
      color: '#E11D48',
      bg: '#FFE4E6',
      body: `${activeRashi.love} Planetary alignment ${timeframeSuffix[timeframe]} supports heartfelt honesty and deeper emotional trust.`,
    },
    {
      title: 'Emotions',
      icon: 'sparkles' as const,
      color: '#0284C7',
      bg: '#E0F2FE',
      body: `Moon & ${activeRashi.ruler} encourage calm, steady reflection ${timeframeSuffix[timeframe]}. Keep a grounded evening routine and chant "${activeRashi.mantra}" for inner clarity.`,
    },
    {
      title: 'Travel',
      icon: 'compass' as const,
      color: '#0D9488',
      bg: '#CCFBF1',
      body: `Short journeys or purposeful planning ${timeframeSuffix[timeframe]} bring fresh momentum. North and East directions favour productive meetings.`,
    },
    {
      title: 'Career & Finance',
      icon: 'star' as const,
      color: '#D97706',
      bg: '#FEF3C7',
      body: `${activeRashi.vedic} Stay consistent with long-term goals ${timeframeSuffix[timeframe]}.`,
    },
  ];

  // Reorder so Love is first if initialFocus === 'love', or Career/Vedic insight is highlighted
  const orderedCards =
    initialFocus === 'love'
      ? aspectCards
      : [aspectCards[0], aspectCards[1], aspectCards[2], aspectCards[3]];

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
      {/* Top Bar matching Video */}
      <View style={styles.topBar}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={styles.backBtn} accessibilityLabel="Back">
            <AppIcon name="arrowLeft" size={20} color="#111827" />
          </TouchableOpacity>
        )}
        <Text style={styles.topTitle}>
          {initialFocus === 'love' ? 'Love Horoscope' : 'Horoscope'}
        </Text>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <AppIcon name="send" size={16} color="#16A34A" />
          <Text style={styles.shareText}>Share</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 28, gap: 16 }}>
        {/* Prompt Banner */}
        <View style={{ paddingHorizontal: 16, paddingTop: 10 }}>
          <View style={styles.promptBanner}>
            <View style={styles.promptIcon}>
              <AppIcon name="refresh" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.promptText}>What changes are coming in my life?</Text>
            <TouchableOpacity onPress={onNavigateHome} style={styles.promptCircle}>
              <AppIcon name="phone" size={16} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onNavigateHome} style={styles.promptCircle}>
              <AppIcon name="chat" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 12 Zodiac Horizontal Selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 14 }}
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
                  <Text style={styles.zodiacSymbol}>{r.symbol}</Text>
                </View>
                <Text style={[styles.zodiacName, active && styles.zodiacNameActive]}>
                  {r.name.split(' ')[0]}
                </Text>
                {active && <Text style={styles.zodiacDates}>{r.dates}</Text>}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Today | Weekly | Monthly | Yearly Underline Tabs */}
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

        {/* Lucky items for you */}
        <View style={{ paddingHorizontal: 16, gap: 8 }}>
          <Text style={styles.sectionTitle}>Lucky items for you</Text>
          <View style={styles.luckyCard}>
            <View style={styles.luckyCol}>
              <Text style={styles.luckyLabel}>Colours</Text>
              <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                <View style={[styles.colorDot, { backgroundColor: '#16A34A' }]} />
                <View style={[styles.colorDot, { backgroundColor: '#F59E0B' }]} />
              </View>
              <Text style={styles.luckySub}>{activeRashi.luckyColor}</Text>
            </View>
            <View style={styles.luckyDivider} />
            <View style={styles.luckyCol}>
              <Text style={styles.luckyLabel}>Numbers</Text>
              <Text style={styles.luckyValue}>
                {activeRashi.luckyNumber}, 14, 23
              </Text>
            </View>
            <View style={styles.luckyDivider} />
            <View style={styles.luckyCol}>
              <Text style={styles.luckyLabel}>Alphabets</Text>
              <Text style={styles.luckyValue}>A, S, R</Text>
            </View>
          </View>
        </View>

        {/* What Horoscope says about you (Horizontal Cards + Dots) */}
        <View style={{ gap: 10 }}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>
            What Horoscope says about you
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / 280);
              setActiveAspectIdx(Math.min(orderedCards.length - 1, Math.max(0, idx)));
            }}
          >
            {orderedCards.map((card, i) => (
              <View key={i} style={styles.aspectCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={[styles.aspectIconBox, { backgroundColor: card.bg }]}>
                    <AppIcon name={card.icon} size={20} color={card.color} />
                  </View>
                  <Text style={styles.aspectTitle}>{card.title}</Text>
                </View>
                <Text style={styles.aspectBody}>{card.body}</Text>
              </View>
            ))}
          </ScrollView>
          <View style={styles.dotsRow}>
            {orderedCards.map((_, idx) => (
              <View
                key={idx}
                style={[styles.dot, idx === activeAspectIdx && styles.dotActive]}
              />
            ))}
          </View>
        </View>

        {/* Tips for you */}
        <View style={{ paddingHorizontal: 16, gap: 8 }}>
          <Text style={styles.sectionTitle}>Tips for you</Text>
          <View style={styles.tipsCard}>
            <View style={styles.tipItem}>
              <View style={[styles.tipIcon, { backgroundColor: '#FEF3C7' }]}>
                <AppIcon name="sun" size={16} color="#D97706" />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.tipTitle}>Cosmic Tip</Text>
                <Text style={styles.tipBody}>
                  Chant {activeRashi.mantra} 11 times before starting important tasks{' '}
                  {timeframeSuffix[timeframe]}.
                </Text>
              </View>
            </View>

            <View style={styles.tipItem}>
              <View style={[styles.tipIcon, { backgroundColor: '#FFE4E6' }]}>
                <AppIcon name="user" size={16} color="#E11D48" />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.tipTitle}>Tips for Singles</Text>
                <Text style={styles.tipBody}>
                  Jupiter deepens attraction through meaningful conversation; focus on shared values
                  over small talk.
                </Text>
              </View>
            </View>

            <View style={styles.tipItem}>
              <View style={[styles.tipIcon, { backgroundColor: '#DCFCE7' }]}>
                <AppIcon name="heart" size={16} color="#16A34A" />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.tipTitle}>Tips for Couples</Text>
                <Text style={styles.tipBody}>
                  Plan a quiet evening together and express gratitude; harmony score is{' '}
                  {activeRashi.loveScore}%.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* WAS THIS USEFUL? (Clean feedback, NO streaks/points popup) */}
        <View style={styles.usefulBar}>
          <Text style={styles.usefulText}>WAS THIS USEFUL?</Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TouchableOpacity
              onPress={() => setUsefulVote('up')}
              style={[styles.voteBtn, usefulVote === 'up' && styles.voteBtnActive]}
            >
              <AppIcon
                name="check"
                size={16}
                color={usefulVote === 'up' ? '#FFFFFF' : '#4B5563'}
              />
              <Text style={[styles.voteText, usefulVote === 'up' && { color: '#FFFFFF' }]}>
                Yes
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setUsefulVote('down')}
              style={[styles.voteBtn, usefulVote === 'down' && styles.voteBtnDown]}
            >
              <AppIcon
                name="close"
                size={16}
                color={usefulVote === 'down' ? '#FFFFFF' : '#4B5563'}
              />
              <Text style={[styles.voteText, usefulVote === 'down' && { color: '#FFFFFF' }]}>
                No
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Live Astrologers Row */}
        <View style={{ gap: 10 }}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>Live Astrologers</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
          >
            {ASTROLOGERS.map((astro) => (
              <TouchableOpacity
                key={astro.id}
                onPress={onNavigateHome}
                style={styles.liveAstroItem}
              >
                <View style={styles.liveRing}>
                  <AvatarBadge name={astro.name} size={50} ringColor="transparent" />
                  <View style={styles.livePill}>
                    <Text style={styles.livePillText}>
                      {astro.status === 'online' ? 'LIVE' : astro.badge}
                    </Text>
                  </View>
                </View>
                <Text style={styles.liveName} numberOfLines={1}>
                  {astro.name.split(' ').slice(0, 2).join(' ')}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Explore More Row */}
        {onSelectExplore && (
          <View style={{ gap: 10 }}>
            <Text style={[styles.sectionTitle, { paddingHorizontal: 16 }]}>Explore More</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}
            >
              {[
                { id: 'tarot' as const, label: 'Daily Tarot', icon: 'sparkles' as const, bg: '#FCE7F3', color: '#DB2777' },
                { id: 'panchang' as const, label: 'Panchang', icon: 'calendar' as const, bg: '#E0F2FE', color: '#0284C7' },
                { id: 'vaastu' as const, label: 'Vaastu', icon: 'compass' as const, bg: '#EDE9FE', color: '#7C3AED' },
                { id: 'love' as const, label: 'Love', icon: 'heart' as const, bg: '#DCFCE7', color: '#16A34A' },
              ].map((exp) => (
                <TouchableOpacity
                  key={exp.id}
                  onPress={() => onSelectExplore(exp.id)}
                  style={[styles.exploreCard, { backgroundColor: exp.bg }]}
                >
                  <AppIcon name={exp.icon} size={24} color={exp.color} />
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
  root: { flex: 1, backgroundColor: '#FFFFFF' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 10,
  },
  backBtn: { padding: 4 },
  topTitle: { flex: 1, color: '#111827', fontSize: 18, fontWeight: '800' },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  shareText: { color: '#111827', fontSize: 12, fontWeight: '700' },
  promptBanner: {
    backgroundColor: '#0F766E',
    borderRadius: 14,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  promptIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptText: { flex: 1, color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  promptCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zodiacItem: { alignItems: 'center', width: 74, gap: 4 },
  zodiacRing: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFFBEB',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zodiacRingActive: { borderColor: '#F97316', borderWidth: 2.5, backgroundColor: '#FFF7ED' },
  zodiacSymbol: { fontSize: 24, color: '#B45309' },
  zodiacName: { color: '#4B5563', fontSize: 12, fontWeight: '600' },
  zodiacNameActive: { color: '#111827', fontWeight: '800' },
  zodiacDates: { color: '#6B7280', fontSize: 9, textAlign: 'center' },
  timeTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingHorizontal: 16,
  },
  timeTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  timeTabActive: { borderBottomColor: '#F97316' },
  timeTabText: { color: '#6B7280', fontSize: 13, fontWeight: '700' },
  timeTabTextActive: { color: '#111827', fontWeight: '800' },
  sectionTitle: { color: '#111827', fontSize: 16, fontWeight: '800' },
  luckyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  luckyCol: { flex: 1, gap: 4 },
  luckyLabel: { color: '#6B7280', fontSize: 11, fontWeight: '600' },
  luckyValue: { color: '#111827', fontSize: 13, fontWeight: '800' },
  luckySub: { color: '#374151', fontSize: 10, fontWeight: '600' },
  colorDot: { width: 14, height: 14, borderRadius: 7 },
  luckyDivider: { width: 1, height: 36, backgroundColor: '#E5E7EB', marginHorizontal: 10 },
  aspectCard: {
    width: 280,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    gap: 10,
  },
  aspectIconBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aspectTitle: { color: '#111827', fontSize: 15, fontWeight: '800' },
  aspectBody: { color: '#374151', fontSize: 13, lineHeight: 20 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#D1D5DB' },
  dotActive: { backgroundColor: '#16A34A', width: 14 },
  tipsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    gap: 14,
  },
  tipItem: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  tipIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipTitle: { color: '#111827', fontSize: 13, fontWeight: '800' },
  tipBody: { color: '#4B5563', fontSize: 12, lineHeight: 18 },
  usefulBar: {
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },
  usefulText: { color: '#6B7280', fontSize: 12, fontWeight: '700' },
  voteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F3F4F6',
  },
  voteBtnActive: { backgroundColor: '#2563EB' },
  voteBtnDown: { backgroundColor: '#6B7280' },
  voteText: { color: '#374151', fontSize: 12, fontWeight: '700' },
  liveAstroItem: { alignItems: 'center', width: 70, gap: 6 },
  liveRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#DC2626',
    backgroundColor: '#FFF7ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  livePill: {
    position: 'absolute',
    bottom: -4,
    backgroundColor: '#DC2626',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  livePillText: { color: '#FFFFFF', fontSize: 8, fontWeight: '800' },
  liveName: { color: '#111827', fontSize: 11, fontWeight: '600' },
  exploreCard: {
    width: 96,
    height: 92,
    borderRadius: 16,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  exploreLabel: { color: '#111827', fontSize: 12, fontWeight: '700' },
});
