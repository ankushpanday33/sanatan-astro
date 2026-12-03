import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { TAROT_CARDS } from '../data/mockData';
import { colors, radii, typography } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';
import {
  BhagyaHeader,
  BhagyaRoute,
  ExploreMoreStrip,
  LiveAstrologersStrip,
  PromptBanner,
} from './BhagyaShared';

const TAROT_ICONS: AppIconName[] = ['sun', 'crown', 'star', 'planet'];

interface TarotDetailProps {
  onBack: () => void;
  onNavigateHome?: () => void;
  onSelectExplore: (route: BhagyaRoute) => void;
}

type TarotStep = 'pick' | 'preparing' | 'reading';

export const TarotDetail: React.FC<TarotDetailProps> = ({
  onBack,
  onNavigateHome,
  onSelectExplore,
}) => {
  const [step, setStep] = useState<TarotStep>('pick');
  const [cardIdx, setCardIdx] = useState(0);
  const [usefulVote, setUsefulVote] = useState<'up' | 'down' | null>(null);

  const card = TAROT_CARDS[cardIdx];

  useEffect(() => {
    if (step !== 'preparing') return;
    const timer = setTimeout(() => {
      setStep('reading');
    }, 650);
    return () => clearTimeout(timer);
  }, [step]);

  if (step === 'preparing') {
    return (
      <View style={styles.container}>
        <BhagyaHeader title="Daily Tarot" onBack={onBack} />
        <View style={styles.preparingBox}>
          <ActivityIndicator size="small" color={colors.primary} />
          <Text style={styles.preparingText}>Shuffling the deck for you…</Text>
        </View>
      </View>
    );
  }

  if (step === 'pick') {
    return (
      <View style={styles.container}>
        <BhagyaHeader title="Daily Tarot" onBack={onBack} />
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.pickContainer}
        >
          <View style={{ gap: 4, alignItems: 'center' }}>
            <Text style={styles.eyebrow}>One card a day</Text>
            <Text style={styles.pickTitle}>Take a breath, then pick a card</Text>
            <Text style={styles.pickSub}>
              Think of one question you are carrying today.
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10, paddingHorizontal: 4 }}
          >
            {TAROT_CARDS.map((c, idx) => {
              const active = idx === cardIdx;
              return (
                <TouchableOpacity
                  key={c.id}
                  onPress={() => setCardIdx(idx)}
                  style={[styles.miniCard, active && styles.miniCardActive]}
                >
                  <AppIcon
                    name={TAROT_ICONS[idx % TAROT_ICONS.length]}
                    size={20}
                    color={active ? colors.goldBorder : colors.gold}
                    strokeWidth={1.4}
                  />
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.tarotFrame}>
            <View style={styles.tarotInner}>
              <Text style={styles.arcanaTag}>{card.arcana}</Text>
              <AppIcon
                name={TAROT_ICONS[cardIdx % TAROT_ICONS.length]}
                size={48}
                color={colors.goldBorder}
                strokeWidth={1.2}
              />
              <Text style={styles.cardKeywords}>{card.keywords}</Text>
            </View>
          </View>

          <Text style={styles.cardTitle}>{card.name}</Text>

          <TouchableOpacity
            onPress={() => {
              setUsefulVote(null);
              setStep('preparing');
            }}
            style={styles.showBtn}
          >
            <Text style={styles.showBtnText}>Turn the card over</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  const readings = [
    {
      title: 'Paisa',
      body: `${card.meaning} Look again at what you have already promised and hold off on impulse buys. Slow, steady discipline clears the picture.`,
    },
    {
      title: 'Kaam',
      body: `${card.arcana} points to a turning point at work. Trust your gut, step out of the routine that has gone stale, and let yourself grow.`,
    },
    {
      title: 'Rishte',
      body: 'Say what you actually mean today, kindly. A little patience in one important conversation goes a long way.',
    },
  ];

  return (
    <View style={styles.container}>
      <BhagyaHeader
        title="Daily Tarot"
        onBack={() => setStep('pick')}
        shareMessage={`My tarot card today: ${card.name} (${card.keywords}). ${card.meaning}`}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 16, gap: 22, paddingBottom: 32 }}
      >
        <PromptBanner onNavigateHome={onNavigateHome} initialIndex={1} />

        <View style={styles.page}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>Your card today</Text>
            <TouchableOpacity onPress={() => setStep('pick')} hitSlop={8}>
              <Text style={styles.textLink}>Draw again</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.pageTitle}>{card.name}</Text>
          <Text style={styles.keywordsLine}>{card.keywords}</Text>

          {readings.map((r) => (
            <View key={r.title} style={styles.readingSection}>
              <Text style={styles.readingHeading}>{r.title}</Text>
              <Text style={styles.readingBody}>{r.body}</Text>
            </View>
          ))}
        </View>

        <View style={styles.usefulRow}>
          <Text style={styles.usefulLabel}>Did this feel right?</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              onPress={() => setUsefulVote('up')}
              style={[styles.voteBtn, usefulVote === 'up' && styles.voteBtnActive]}
              accessibilityLabel="Yes"
            >
              <AppIcon
                name="thumbsUp"
                size={16}
                color={usefulVote === 'up' ? colors.inkInverse : colors.inkSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setUsefulVote('down')}
              style={[styles.voteBtn, usefulVote === 'down' && styles.voteBtnActive]}
              accessibilityLabel="No"
            >
              <AppIcon
                name="thumbsDown"
                size={16}
                color={usefulVote === 'down' ? colors.inkInverse : colors.inkSecondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        <LiveAstrologersStrip onNavigateHome={onNavigateHome} />
        <ExploreMoreStrip current="tarot" onSelect={onSelectExplore} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  textLink: { fontSize: 13, fontWeight: '600', color: colors.primary },
  pickContainer: {
    padding: 20,
    alignItems: 'center',
    gap: 22,
    paddingBottom: 36,
  },
  pickTitle: { ...typography.h1, color: colors.ink, textAlign: 'center' },
  pickSub: {
    ...typography.body,
    color: colors.inkSecondary,
    textAlign: 'center',
  },
  miniCard: {
    width: 50,
    height: 72,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniCardActive: {
    borderColor: colors.indigoDeep,
    backgroundColor: colors.indigoDeep,
  },
  tarotFrame: {
    width: 200,
    height: 300,
    borderRadius: radii.lg,
    padding: 10,
    backgroundColor: colors.indigoDeep,
    borderWidth: 2,
    borderColor: colors.gold,
  },
  tarotInner: {
    flex: 1,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: 'rgba(235, 213, 151, 0.45)',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 12,
  },
  arcanaTag: {
    ...typography.eyebrow,
    color: colors.goldBorder,
  },
  cardKeywords: {
    fontFamily: typography.h2.fontFamily,
    color: colors.goldBorder,
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  cardTitle: { ...typography.h1, color: colors.ink },
  showBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: radii.sm,
    alignItems: 'center',
  },
  showBtnText: { color: colors.inkInverse, fontSize: 15, fontWeight: '600' },
  preparingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  preparingText: { fontFamily: typography.h2.fontFamily, fontSize: 17, color: colors.inkSecondary },
  page: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 2,
  },
  pageTitle: { ...typography.display, color: colors.ink, marginTop: 4 },
  keywordsLine: {
    fontFamily: typography.h2.fontFamily,
    fontStyle: 'italic',
    fontSize: 14,
    color: colors.gold,
    marginBottom: 6,
  },
  readingSection: {
    gap: 4,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  readingHeading: { fontFamily: typography.h2.fontFamily, fontSize: 16, fontWeight: '600', color: colors.ink },
  readingBody: { fontSize: 14.5, lineHeight: 23, color: colors.inkSecondary },
  usefulRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.borderSubtle,
  },
  usefulLabel: { fontSize: 13.5, fontWeight: '500', color: colors.inkSecondary },
  voteBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  voteBtnActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
});
