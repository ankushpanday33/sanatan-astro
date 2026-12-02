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
import { colors } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';

const TAROT_ICONS: AppIconName[] = ['sun', 'crown', 'star', 'planet'];
import {
  BhagyaHeader,
  BhagyaRoute,
  ExploreMoreStrip,
  LiveAstrologersStrip,
  PromptBanner,
} from './BhagyaShared';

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
        <BhagyaHeader title="Daily Tarot Reading" onBack={onBack} />
        <View style={styles.preparingBox}>
          <View style={styles.preparingRing}>
            <AppIcon name="sparkles" size={48} color="#F97316" />
          </View>
          <ActivityIndicator size="small" color="#F97316" />
          <Text style={styles.preparingText}>Preparing your card reading...</Text>
        </View>
      </View>
    );
  }

  if (step === 'pick') {
    return (
      <View style={styles.container}>
        <BhagyaHeader title="Daily Tarot Reading" onBack={onBack} />
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.pickContainer}
        >
          <Text style={styles.pickSub}>
            Get your reading and obtain insight for the day ahead!
          </Text>

          {/* Mini card selector strip */}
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
                    size={24}
                    color={active ? colors.primary : colors.gold}
                  />
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Featured Tarot Card */}
          <View style={styles.tarotFrame}>
            <View style={styles.tarotInner}>
              <Text style={styles.arcanaTag}>{card.arcana}</Text>
              <AppIcon
                name={TAROT_ICONS[cardIdx % TAROT_ICONS.length]}
                size={48}
                color="#FCD34D"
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
            <Text style={styles.showBtnText}>Show my reading</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <BhagyaHeader
        title="Daily Tarot Reading"
        onBack={() => setStep('pick')}
        shareMessage={`My Daily Tarot Card: ${card.name} (${card.keywords}) — ${card.meaning}`}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}
      >
        <PromptBanner onNavigateHome={onNavigateHome} initialIndex={1} />

        {/* Card Summary Pill */}
        <View style={styles.cardSummaryPill}>
          <View style={styles.summaryIconBox}>
            <AppIcon
              name={TAROT_ICONS[cardIdx % TAROT_ICONS.length]}
              size={24}
              color={colors.gold}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardSummaryTitle}>{card.name}</Text>
            <Text style={styles.cardSummarySub}>{card.keywords}</Text>
          </View>
          <TouchableOpacity
            onPress={() => setStep('pick')}
            style={styles.redrawBtn}
          >
            <Text style={styles.redrawText}>Redraw</Text>
          </TouchableOpacity>
        </View>

        {/* Detailed Reading Sections */}
        <View style={styles.readingSection}>
          <Text style={styles.readingHeading}>Finance</Text>
          <Text style={styles.readingBody}>
            {card.meaning} Re-evaluate ongoing commitments and avoid impulsive
            spending—steady discipline brings lasting financial clarity.
          </Text>
        </View>

        <View style={styles.readingSection}>
          <Text style={styles.readingHeading}>Career</Text>
          <Text style={styles.readingBody}>
            {card.arcana} highlights a pivotal moment at work. Trust your
            intuition, step away from stagnant routines, and embrace growth and
            advancement.
          </Text>
        </View>

        <View style={styles.readingSection}>
          <Text style={styles.readingHeading}>Love & Relationships</Text>
          <Text style={styles.readingBody}>
            Open, honest communication deepens mutual understanding today. Let
            warmth and patience guide important conversations.
          </Text>
        </View>

        {/* Was this useful? */}
        <View style={styles.usefulRow}>
          <Text style={styles.usefulLabel}>WAS THIS USEFUL?</Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TouchableOpacity
              onPress={() => setUsefulVote('up')}
              style={[
                styles.voteBtn,
                usefulVote === 'up' && styles.voteBtnActive,
              ]}
            >
              <AppIcon
                name="thumbsUp"
                size={16}
                color={usefulVote === 'up' ? colors.primary : colors.inkSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setUsefulVote('down')}
              style={[
                styles.voteBtn,
                usefulVote === 'down' && styles.voteBtnActive,
              ]}
            >
              <AppIcon
                name="thumbsDown"
                size={16}
                color={usefulVote === 'down' ? colors.primary : colors.inkSecondary}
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
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  pickContainer: {
    padding: 20,
    alignItems: 'center',
    gap: 20,
    paddingBottom: 36,
  },
  pickSub: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
    lineHeight: 22,
  },
  miniCard: {
    width: 54,
    height: 72,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFBEB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniCardActive: {
    borderColor: '#F97316',
    borderWidth: 2,
    backgroundColor: '#FFF7ED',
  },
  tarotFrame: {
    width: 200,
    height: 300,
    borderRadius: 16,
    padding: 10,
    backgroundColor: '#1E1B4B',
    borderWidth: 3,
    borderColor: '#F59E0B',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  tarotInner: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.5)',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 12,
  },
  arcanaTag: {
    color: '#FDE68A',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  cardSymbol: { fontSize: 64 },
  cardKeywords: {
    color: '#FCD34D',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  showBtn: {
    backgroundColor: '#F97316',
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  showBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  preparingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  preparingRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#FFF7ED',
    borderWidth: 2,
    borderColor: '#FDBA74',
    alignItems: 'center',
    justifyContent: 'center',
  },
  preparingText: { fontSize: 15, fontWeight: '700', color: '#4B5563' },
  cardSummaryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  summaryIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardSummaryTitle: { fontSize: 15, fontWeight: '800', color: '#111827' },
  cardSummarySub: { fontSize: 12, fontWeight: '600', color: '#B45309' },
  redrawBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FDBA74',
  },
  redrawText: { fontSize: 12, fontWeight: '700', color: '#EA580C' },
  readingSection: { gap: 6 },
  readingHeading: { fontSize: 15, fontWeight: '800', color: '#111827' },
  readingBody: { fontSize: 13.5, lineHeight: 20, color: '#374151' },
  usefulRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },
  usefulLabel: { fontSize: 12, fontWeight: '800', color: '#6B7280' },
  voteBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
  },
  voteBtnActive: {
    backgroundColor: '#FFEDD5',
    borderWidth: 1,
    borderColor: '#F97316',
  },
  voteEmoji: { fontSize: 16 },
});
