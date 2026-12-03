import React, { useState } from 'react';
import {
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ASTROLOGERS } from '../data/mockData';
import { colors, radii, typography } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';

export type BhagyaRoute =
  | 'overview'
  | 'vedic'
  | 'panchang'
  | 'tarot'
  | 'love'
  | 'vaastu'
  | 'kundli'
  | 'matchmaking'
  | 'festivals'
  | 'quotes'
  | 'numerology';

// One deep surface for every prompt; the question changes, the colour does not.
const PROMPTS = [
  'Mere jeevan mein kya badlav aane wale hain?',
  'What does my partner really feel for me?',
  'Is saal profit hoga ya loss?',
  'Shaadi kab hogi?',
];

interface BhagyaHeaderProps {
  title: string;
  onBack: () => void;
  shareMessage?: string;
}

export const BhagyaHeader: React.FC<BhagyaHeaderProps> = ({
  title,
  onBack,
  shareMessage,
}) => {
  const handleShare = async () => {
    try {
      await Share.share({
        message: shareMessage || `Check out ${title} on Sanatan Astro!`,
      });
    } catch {
      // ignore cancelled share
    }
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn} hitSlop={8}>
        <AppIcon name="arrowLeft" size={20} color={colors.ink} />
        <Text style={styles.headerTitle}>{title}</Text>
      </TouchableOpacity>
      {shareMessage !== undefined && (
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn} hitSlop={8}>
          <AppIcon name="share" size={16} color={colors.primary} />
          <Text style={styles.shareText}>Share</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

interface PromptBannerProps {
  onNavigateHome?: () => void;
  initialIndex?: number;
}

export const PromptBanner: React.FC<PromptBannerProps> = ({
  onNavigateHome,
  initialIndex = 0,
}) => {
  const [idx, setIdx] = useState(initialIndex % PROMPTS.length);
  const current = PROMPTS[idx];

  return (
    <View style={styles.promptBanner}>
      <Text style={styles.promptEyebrow}>Ask an astrologer</Text>
      <TouchableOpacity
        onPress={() => setIdx((prev) => (prev + 1) % PROMPTS.length)}
        accessibilityLabel="Next question"
        activeOpacity={0.8}
      >
        <Text style={styles.promptText}>{current}</Text>
      </TouchableOpacity>
      <View style={styles.promptFooter}>
        <View style={styles.dotsRow}>
          {PROMPTS.map((_, i) => (
            <View key={i} style={[styles.dot, i === idx && styles.dotActive]} />
          ))}
        </View>
        <View style={{ flexDirection: 'row', gap: 18 }}>
          <TouchableOpacity
            onPress={onNavigateHome}
            accessibilityLabel="Call"
            style={styles.promptAction}
            hitSlop={8}
          >
            <AppIcon name="phone" size={16} color={colors.goldBorder} strokeWidth={1.4} />
            <Text style={styles.promptActionText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onNavigateHome}
            accessibilityLabel="Chat"
            style={styles.promptAction}
            hitSlop={8}
          >
            <AppIcon name="chat" size={16} color={colors.goldBorder} strokeWidth={1.4} />
            <Text style={styles.promptActionText}>Chat</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

interface LiveAstrologersStripProps {
  title?: string;
  onNavigateHome?: () => void;
}

export const LiveAstrologersStrip: React.FC<LiveAstrologersStripProps> = ({
  title = 'Live right now',
  onNavigateHome,
}) => {
  return (
    <View style={{ gap: 10 }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 14, paddingRight: 8 }}
      >
        {ASTROLOGERS.slice(0, 6).map((astro) => (
          <TouchableOpacity
            key={astro.id}
            onPress={onNavigateHome}
            style={styles.liveItem}
          >
            <AvatarBadge name={astro.name} size={52} ringColor={colors.danger} />
            <Text style={styles.liveName} numberOfLines={1}>
              {astro.name.split(' ')[0]}
            </Text>
            <View style={styles.liveRow}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>Live</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

interface ExploreMoreStripProps {
  current?: BhagyaRoute;
  onSelect: (route: BhagyaRoute) => void;
}

const EXPLORE_ITEMS: {
  id: BhagyaRoute;
  label: string;
  note: string;
  icon: AppIconName;
}[] = [
  { id: 'kundli', label: 'Kundli', note: 'Your birth chart', icon: 'sun' },
  { id: 'matchmaking', label: 'Match Making', note: 'Guna milan', icon: 'heart' },
  { id: 'vaastu', label: 'Vaastu', note: 'Home and office', icon: 'compass' },
  { id: 'vedic', label: 'Rashifal', note: 'Aaj ka din', icon: 'sparkles' },
  { id: 'panchang', label: 'Panchang', note: 'Tithi, muhurat', icon: 'calendar' },
  { id: 'tarot', label: 'Tarot', note: 'One card a day', icon: 'eye' },
  { id: 'festivals', label: 'Festivals', note: '2026 calendar', icon: 'flame' },
];

export const ExploreMoreStrip: React.FC<ExploreMoreStripProps> = ({
  current,
  onSelect,
}) => {
  const items = EXPLORE_ITEMS.filter((item) => item.id !== current);

  return (
    <View style={{ gap: 10 }}>
      <Text style={styles.sectionTitle}>Aur dekhiye</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 10, paddingRight: 8 }}
      >
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => onSelect(item.id)}
            style={styles.exploreCard}
          >
            <AppIcon name={item.icon} size={20} color={colors.gold} strokeWidth={1.4} />
            <View style={{ gap: 1 }}>
              <Text style={styles.exploreLabel}>{item.label}</Text>
              <Text style={styles.exploreNote}>{item.note}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    ...typography.h2,
    color: colors.ink,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  shareText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  promptBanner: {
    borderRadius: radii.lg,
    padding: 16,
    gap: 8,
    backgroundColor: colors.indigoDeep,
  },
  promptEyebrow: {
    ...typography.eyebrow,
    color: colors.goldBorder,
  },
  promptText: {
    ...typography.h2,
    color: colors.inkInverse,
  },
  promptFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  promptAction: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  promptActionText: { color: colors.goldBorder, fontSize: 13, fontWeight: '600' },
  dotsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255,253,248,0.3)',
  },
  dotActive: {
    width: 14,
    backgroundColor: colors.goldBorder,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.ink,
  },
  liveItem: {
    alignItems: 'center',
    width: 66,
    gap: 4,
  },
  liveName: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.inkSecondary,
    marginTop: 2,
  },
  liveRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.danger },
  liveText: {
    ...typography.eyebrow,
    fontSize: 9.5,
    color: colors.danger,
  },
  exploreCard: {
    width: 128,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 12,
    gap: 10,
  },
  exploreLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.ink,
  },
  exploreNote: {
    fontSize: 11.5,
    color: colors.inkMuted,
  },
});
