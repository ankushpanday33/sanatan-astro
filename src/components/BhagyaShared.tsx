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
import { colors } from '../theme/tokens';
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

const PROMPTS = [
  {
    text: 'What changes are coming in my life?',
    bg: '#2F6B63',
  },
  {
    text: 'What does my partner feel for me?',
    bg: '#8E2A1A',
  },
  {
    text: 'Will this year bring profits or loss?',
    bg: '#3B6E45',
  },
  {
    text: 'When will I get married?',
    bg: '#A23B4A',
  },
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
        <AppIcon name="arrowLeft" size={24} color="#2A211B" />
        <Text style={styles.headerTitle}>{title}</Text>
      </TouchableOpacity>
      {shareMessage !== undefined && (
        <TouchableOpacity onPress={handleShare} style={styles.sharePill}>
          <AppIcon name="share" size={16} color="#FFFFFF" />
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
    <View style={[styles.promptBanner, { backgroundColor: current.bg }]}>
      <TouchableOpacity
        onPress={() => setIdx((prev) => (prev + 1) % PROMPTS.length)}
        style={styles.promptIconBtn}
        accessibilityLabel="Next question"
      >
        <AppIcon name="refresh" size={20} color="#FFFFFF" />
      </TouchableOpacity>
      <View style={{ flex: 1 }}>
        <Text style={styles.promptText}>{current.text}</Text>
        <View style={styles.dotsRow}>
          {PROMPTS.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === idx && styles.dotActive]}
            />
          ))}
        </View>
      </View>
      <TouchableOpacity
        onPress={onNavigateHome}
        style={styles.circleBtn}
        accessibilityLabel="Call"
      >
        <AppIcon name="phone" size={16} color="#FFFFFF" />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={onNavigateHome}
        style={styles.circleBtn}
        accessibilityLabel="Chat"
      >
        <AppIcon name="chat" size={16} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

interface LiveAstrologersStripProps {
  title?: string;
  onNavigateHome?: () => void;
}

export const LiveAstrologersStrip: React.FC<LiveAstrologersStripProps> = ({
  title = 'Live Astrologers',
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
            <View style={styles.avatarRing}>
              <AvatarBadge name={astro.name} size={50} ringColor="transparent" />
              <View style={styles.liveBadge}>
                <Text style={styles.liveBadgeText}>+LIVE</Text>
              </View>
            </View>
            <Text style={styles.liveName} numberOfLines={1}>
              {astro.name.split(' ')[0]}
            </Text>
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
  icon: AppIconName;
  color: string;
  bg: string;
  border: string;
}[] = [
  { id: 'kundli', label: 'Kundli', icon: 'sun', color: '#3B6E45', bg: '#E7EFE1', border: '#C5D8BD' },
  { id: 'matchmaking', label: 'Match Making', icon: 'heart', color: '#A23B4A', bg: '#F5E3E2', border: '#E9C3C0' },
  { id: 'vaastu', label: 'Vaastu', icon: 'compass', color: '#6B3550', bg: '#F1E5EA', border: '#D9C1CC' },
  { id: 'vedic', label: 'Horoscope', icon: 'sparkles', color: '#B5761A', bg: '#F7EDD3', border: '#EBD597' },
  { id: 'panchang', label: 'Panchang', icon: 'calendar', color: '#245E6A', bg: '#E2EDEC', border: '#BCD5D3' },
  { id: 'tarot', label: 'Daily Tarot', icon: 'eye', color: '#A23B4A', bg: '#F5E3E2', border: '#E9C3C0' },
  { id: 'festivals', label: 'Festivals', icon: 'flame', color: '#C8531A', bg: '#F8E4CF', border: '#EFC9A4' },
];

export const ExploreMoreStrip: React.FC<ExploreMoreStripProps> = ({
  current,
  onSelect,
}) => {
  const items = EXPLORE_ITEMS.filter((item) => item.id !== current);

  return (
    <View style={{ gap: 10 }}>
      <Text style={styles.sectionTitle}>Explore More</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 10, paddingRight: 8 }}
      >
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => onSelect(item.id)}
            style={[
              styles.exploreCard,
              { backgroundColor: item.bg, borderColor: item.border },
            ]}
          >
            <AppIcon name={item.icon} size={32} color={item.color} />
            <Text style={styles.exploreLabel}>{item.label}</Text>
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
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F2EADC',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2A211B',
  },
  sharePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#4A8A55',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  shareText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  promptBanner: {
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  promptIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 5,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: {
    width: 14,
    backgroundColor: '#FFFFFF',
  },
  circleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2A211B',
  },
  liveItem: {
    alignItems: 'center',
    width: 66,
    gap: 6,
  },
  avatarRing: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: '#B3341F',
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarImg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F2EADC',
  },
  liveBadge: {
    position: 'absolute',
    bottom: -4,
    backgroundColor: '#B3341F',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 8,
  },
  liveBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  liveName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5B4E44',
  },
  exploreCard: {
    width: 96,
    height: 98,
    borderRadius: 14,
    borderWidth: 1,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  exploreLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2A211B',
    textAlign: 'center',
  },
});
