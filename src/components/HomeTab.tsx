import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ASTROLOGERS,
  MEDIA_COVERAGE,
  MODALITIES_FILTER,
  PROBLEMS_FILTER,
  REEL_TESTIMONIALS,
  REPORTS,
  STORIES,
} from '../data/mockData';
import { Astrologer, StoryItem, TabId } from '../types';
import { colors, radii, shadows } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';
import { EmptyState } from './ui';

const STORY_ICON_MAP: { icon: AppIconName; color: string; bg: string }[] = [
  { icon: 'sun', color: '#B5761A', bg: '#F7EDD3' },
  { icon: 'sparkles', color: '#A23B4A', bg: '#F5E3E2' },
  { icon: 'compass', color: '#6B3550', bg: '#F1E5EA' },
  { icon: 'calendar', color: '#245E6A', bg: '#E2EDEC' },
  { icon: 'heart', color: '#3B6E45', bg: '#E7EFE1' },
  { icon: 'flame', color: '#C8531A', bg: '#FBEFE2' },
];

interface HomeTabProps {
  onOpenStory: (story: StoryItem) => void;
  onSelectAstrologer: (astro: Astrologer, mode: 'profile' | 'chat') => void;
  onNavigateTab: (tab: TabId) => void;
  couponApplied: boolean;
  onApplyCoupon: () => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  onOpenStory,
  onSelectAstrologer,
  onNavigateTab,
  couponApplied,
  onApplyCoupon,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [selectedModality, setSelectedModality] = useState('All');
  const [selectedProblem, setSelectedProblem] = useState('All');
  const [badgeFilter, setBadgeFilter] = useState<'All' | 'VIP' | 'Celebrity'>('All');
  const [likedReels, setLikedReels] = useState<Record<string, boolean>>({});
  const [playingReel, setPlayingReel] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const filteredAstrologers = ASTROLOGERS.filter((a) => {
    const q = searchQuery.trim().toLowerCase();
    const qMatch =
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.modalities.some((m) => m.toLowerCase().includes(q)) ||
      a.problemsSolved.some((p) => p.toLowerCase().includes(q)) ||
      a.languages.some((l) => l.toLowerCase().includes(q));
    const modMatch = selectedModality === 'All' || a.modalities.includes(selectedModality);
    const probMatch = selectedProblem === 'All' || a.problemsSolved.includes(selectedProblem);
    const badgeMatch = badgeFilter === 'All' || a.badge === badgeFilter;
    return qMatch && modMatch && probMatch && badgeMatch;
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32, gap: 18 }}>
      {/* Search + Filter Bar matching Reference 1 */}
      <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <AppIcon name="search" size={16} color="#7A6B5E" />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search by name, modality, problem..."
            placeholderTextColor="#A39484"
            style={styles.searchInput}
          />
          <TouchableOpacity
            onPress={() => setShowFilters((s) => !s)}
            style={styles.filterToggle}
          >
            <AppIcon name="filter" size={16} color="#5B4E44" />
            <Text style={styles.filterToggleText}>Filter</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 1. WhatsApp-style Stories Row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}
      >
        {STORIES.map((story, idx) => {
          const storyMeta = STORY_ICON_MAP[idx % STORY_ICON_MAP.length];
          return (
            <TouchableOpacity
              key={story.id}
              onPress={() => onOpenStory(story)}
              style={styles.storyItem}
              activeOpacity={0.8}
            >
              <View style={styles.storyRing}>
                <View style={[styles.storyInner, { backgroundColor: storyMeta.bg }]}>
                  <AppIcon name={storyMeta.icon} size={24} color={storyMeta.color} />
                </View>
                {story.badge && (
                  <View
                    style={[
                      styles.storyBadge,
                      { backgroundColor: story.badge === 'LIVE' ? colors.danger : colors.primary },
                    ]}
                  >
                    <Text style={styles.storyBadgeText}>{story.badge}</Text>
                  </View>
                )}
              </View>
              <Text style={styles.storyTitle} numberOfLines={1}>
                {story.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* 2. Deep Indigo/Purple Promo Banner matching Reference 1 */}
      <View style={styles.section}>
        <View style={styles.promoBanner}>
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={styles.promoTop}>First Month Subscription</Text>
            <View style={styles.promoHighlightRow}>
              <View style={styles.redPill}>
                <Text style={styles.redPillText}>20% OFF</Text>
              </View>
              <Text style={styles.promoExtra}>Astro20</Text>
            </View>
            <Text style={styles.promoSub}>+ Get 2 Vedic Reports FREE</Text>
            <TouchableOpacity onPress={onApplyCoupon} style={styles.claimBtn} activeOpacity={0.85}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                {couponApplied && <AppIcon name="check" size={16} color={colors.success} />}
                <Text style={styles.claimBtnText}>
                  {couponApplied ? 'Astro20 Active' : 'Claim Now'}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.promoRightIcon}>
            <AppIcon name="lotus" size={48} color="#EBD597" strokeWidth={1.5} />
            <Text style={styles.limitedText}>Limited Time Offer</Text>
          </View>
        </View>
      </View>

      {/* 3. Our Astrologers (6 Personas + Filters) */}
      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.heading}>Our Astrologers</Text>
          <View style={styles.segment}>
            {(['All', 'VIP', 'Celebrity'] as const).map((b) => (
              <TouchableOpacity
                key={b}
                onPress={() => setBadgeFilter(b)}
                style={[styles.segBtn, badgeFilter === b && styles.segBtnActive]}
              >
                <Text style={[styles.segText, badgeFilter === b && styles.segTextActive]}>{b}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {showFilters && (
          <View style={{ marginTop: 10, gap: 8 }}>
            <Text style={styles.filterLabel}>Modalities</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {MODALITIES_FILTER.map((mod) => (
                <TouchableOpacity
                  key={mod}
                  onPress={() => setSelectedModality(mod)}
                  style={[styles.filterPill, selectedModality === mod && styles.filterPillActive]}
                >
                  <Text
                    style={[
                      styles.filterPillText,
                      selectedModality === mod && styles.filterPillTextActive,
                    ]}
                  >
                    {mod}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.filterLabel}>Problems They Solve</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {PROBLEMS_FILTER.map((prob) => (
                <TouchableOpacity
                  key={prob}
                  onPress={() => setSelectedProblem(prob)}
                  style={[styles.filterPill, selectedProblem === prob && styles.filterPillGreen]}
                >
                  <Text
                    style={[
                      styles.filterPillText,
                      selectedProblem === prob && styles.filterPillTextActive,
                    ]}
                  >
                    {prob}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Astrologer Cards matching Reference 1 */}
        <View style={{ gap: 12, marginTop: 12 }}>
          {filteredAstrologers.length === 0 ? (
            <EmptyState
              icon="search"
              title="No matching astrologers"
              description="Try clearing your search or switching modality and problem filters."
              actionLabel="Reset Filters"
              onAction={() => {
                setSearchQuery('');
                setSelectedModality('All');
                setSelectedProblem('All');
                setBadgeFilter('All');
              }}
            />
          ) : (
            filteredAstrologers.map((astro) => {
              const statusColor =
                astro.status === 'online'
                  ? '#4A8A55'
                  : astro.status === 'busy'
                  ? '#C68A1E'
                  : '#A39484';
              const statusLabel =
                astro.status === 'online'
                  ? 'Available'
                  : astro.status === 'busy'
                  ? `Busy (${astro.waitMinutes}m)`
                  : `Offline (${astro.waitMinutes}m)`;

              return (
                <View key={astro.id} style={styles.astroCard}>
                  <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
                    {/* Left Avatar + Star Rating Pill */}
                    <TouchableOpacity
                      onPress={() => onSelectAstrologer(astro, 'profile')}
                      style={{ alignItems: 'center' }}
                      activeOpacity={0.8}
                    >
                      <AvatarBadge name={astro.name} size={58} ringColor={statusColor} />
                      <View style={styles.ratingBadge}>
                        <Text style={styles.ratingBadgeText}>{astro.rating}</Text>
                        <AppIcon name="star" size={16} color={colors.ink} />
                      </View>
                    </TouchableOpacity>

                    {/* Center Info */}
                    <View style={{ flex: 1, gap: 2 }}>
                      <View style={styles.rowBetween}>
                        <TouchableOpacity
                          onPress={() => onSelectAstrologer(astro, 'profile')}
                          style={{ flex: 1, marginRight: 6 }}
                        >
                          <Text style={styles.astroName} numberOfLines={1}>
                            {astro.name}
                          </Text>
                        </TouchableOpacity>
                        <View
                          style={[
                            styles.badgePill,
                            astro.badge === 'Celebrity' ? styles.celebBadge : styles.vipBadge,
                          ]}
                        >
                          <Text
                            style={[
                              styles.badgePillText,
                              astro.badge === 'Celebrity' && { color: '#6E4614' },
                            ]}
                          >
                            {astro.badge}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.astroSub}>{astro.modalities.join(', ')}</Text>
                      <Text style={styles.astroSub}>{astro.languages.join(', ')}</Text>
                      <Text style={styles.astroSub}>
                        Exp: {astro.experienceYears} Years •{' '}
                        <Text style={{ color: statusColor, fontWeight: '700' }}>{statusLabel}</Text>
                      </Text>
                      <Text style={styles.priceText}>₹{astro.pricePerMin}/min</Text>
                    </View>
                  </View>

                  <View style={styles.astroActions}>
                    <TouchableOpacity
                      onPress={() => onSelectAstrologer(astro, 'profile')}
                      style={styles.outlineBtn}
                    >
                      <Text style={styles.outlineBtnText}>View Profile</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => onSelectAstrologer(astro, 'chat')}
                      style={styles.chatCtaBtn}
                    >
                      <AppIcon name="chat" size={16} color="#FFFFFF" />
                      <Text style={styles.chatCtaText}>Connect Chat</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}
        </View>
      </View>

      {/* 4. Reports You Can Buy */}
      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.heading}>Reports You Can Buy</Text>
            <Text style={styles.muted}>₹149/report • Or 2 FREE with Subscription</Text>
          </View>
          <TouchableOpacity onPress={() => onNavigateTab('reports')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, marginTop: 10 }}
        >
          {REPORTS.slice(0, 4).map((rep) => (
            <TouchableOpacity
              key={rep.id}
              onPress={() => onNavigateTab('reports')}
              style={styles.reportCard}
            >
              <View style={styles.rowBetween}>
                <View style={styles.reportIconBox}>
                  <AppIcon name="book" size={20} color={colors.primary} />
                </View>
                <View style={styles.pricePill}>
                  <Text style={styles.pricePillText}>₹{rep.price}</Text>
                </View>
              </View>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {rep.title}
              </Text>
              <Text style={styles.muted} numberOfLines={2}>
                {rep.shortDesc}
              </Text>
              <Text style={styles.orangeLink}>{rep.pages} Pages PDF • Buy →</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 5. Testimonials as Reels */}
      <View style={styles.section}>
        <Text style={styles.heading}>Devotee Reels</Text>
        <Text style={styles.muted}>Real stories of clarity & transformation</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, marginTop: 10 }}
        >
          {REEL_TESTIMONIALS.map((reel) => {
            const isPlaying = playingReel === reel.id;
            const isLiked = !!likedReels[reel.id];
            return (
              <View key={reel.id} style={styles.reelCard}>
                <View style={styles.rowBetween}>
                  <Text style={styles.reelTopic}>{reel.topic}</Text>
                  <Text style={{ color: '#E8DECD', fontSize: 11 }}>{reel.duration}</Text>
                </View>

                <TouchableOpacity
                  onPress={() => setPlayingReel(isPlaying ? null : reel.id)}
                  style={styles.reelPlayBtn}
                  accessibilityLabel={isPlaying ? 'Pause reel' : 'Play reel'}
                >
                  <AppIcon name={isPlaying ? 'pause' : 'play'} size={20} color="#2A211B" />
                </TouchableOpacity>

                <View style={{ gap: 6 }}>
                  <Text style={styles.reelQuote} numberOfLines={3}>
                    {reel.quote}
                  </Text>
                  <View style={styles.rowBetween}>
                    <View>
                      <Text style={{ color: '#EBD597', fontSize: 12, fontWeight: '700' }}>
                        {reel.userName}
                      </Text>
                      <Text style={{ color: '#D9CCB8', fontSize: 10 }}>
                        {reel.city} • {reel.astrologerName}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => setLikedReels((p) => ({ ...p, [reel.id]: !p[reel.id] }))}
                      style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
                    >
                      <AppIcon
                        name={isLiked ? 'heartSolid' : 'heart'}
                        size={16}
                        color={isLiked ? '#D46A6A' : '#FFFFFF'}
                      />
                      <Text style={{ color: isLiked ? '#D46A6A' : '#FFFFFF', fontSize: 12 }}>
                        {reel.likes + (isLiked ? 1 : 0)}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* 6. News & Media */}
      <View style={styles.section}>
        <Text style={styles.heading}>In the News & Media</Text>
        <View style={{ gap: 8, marginTop: 8 }}>
          {MEDIA_COVERAGE.map((m) => (
            <View key={m.outlet} style={styles.mediaCard}>
              <View style={styles.rowBetween}>
                <Text style={{ color: '#C8531A', fontSize: 12, fontWeight: '800' }}>{m.outlet}</Text>
                <Text style={styles.muted}>{m.tag}</Text>
              </View>
              <Text style={{ color: '#5B4E44', fontSize: 12, marginTop: 4 }}>{m.headline}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 7. Feedback to the CEO Office! + 3-Column Trust Row matching Reference */}
      <View style={styles.section}>
        <View style={styles.feedbackCard}>
          <Text style={styles.feedbackTitle}>Feedback to the CEO Office!</Text>
          <Text style={styles.feedbackSub}>Share your feedback to help us improve the app</Text>
          <TextInput
            value={feedbackText}
            onChangeText={(t) => {
              setFeedbackText(t);
              if (feedbackSent) setFeedbackSent(false);
            }}
            placeholder="Start typing here..."
            placeholderTextColor="#A39484"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            style={styles.feedbackInput}
          />
          {feedbackSent && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <AppIcon name="check" size={16} color={colors.success} />
              <Text style={styles.feedbackSuccess}>
                Thank you! Your feedback was sent to the CEO Office.
              </Text>
            </View>
          )}
          <TouchableOpacity
            onPress={() => {
              if (!feedbackText.trim()) return;
              setFeedbackText('');
              setFeedbackSent(true);
            }}
            style={styles.sendFeedbackBtn}
          >
            <Text style={styles.sendFeedbackText}>Send Feedback</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 3-Column Trust Badges */}
      <View style={styles.trustGrid}>
        <View style={styles.trustCol}>
          <View style={styles.trustIconCircle}>
            <AppIcon name="lock" size={24} color="#2A211B" strokeWidth={1.75} />
          </View>
          <Text style={styles.trustColText}>Private &amp;{'\n'}Confidential</Text>
        </View>

        <View style={styles.trustDivider} />

        <View style={styles.trustCol}>
          <View style={styles.trustIconCircle}>
            <AppIcon name="user" size={24} color="#2A211B" strokeWidth={1.75} />
          </View>
          <Text style={styles.trustColText}>Verified{'\n'}Astrologers</Text>
        </View>

        <View style={styles.trustDivider} />

        <View style={styles.trustCol}>
          <View style={styles.trustIconCircle}>
            <AppIcon name="shield" size={24} color="#2A211B" strokeWidth={1.75} />
          </View>
          <Text style={styles.trustColText}>Secure{'\n'}Payments</Text>
        </View>
      </View>

      {/* 8. Footer */}
      <View style={[styles.section, styles.footerBox]}>
        <Text style={{ color: '#C8531A', fontSize: 16, fontWeight: '800' }}>Sanatan Astro</Text>
        <View style={styles.footerRow}>
          <AppIcon name="mail" size={16} color="#7A6B5E" />
          <Text style={styles.muted}>care@sanatanastro.ai</Text>
        </View>
        <View style={styles.footerRow}>
          <AppIcon name="phone" size={16} color="#7A6B5E" />
          <Text style={styles.muted}>+91 80 4568 1080 (24×7 Support)</Text>
        </View>
        <View style={styles.footerRow}>
          <AppIcon name="mapPin" size={16} color="#7A6B5E" />
          <Text style={styles.muted}>Dashashwamedh Marg, Varanasi & Bengaluru</Text>
        </View>
        <Text style={{ color: '#5B4E44', fontSize: 11, fontWeight: '600', marginTop: 4 }}>
          Follow: Instagram • YouTube • X • WhatsApp
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  searchWrap: { paddingHorizontal: 16, paddingTop: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 8,
    ...shadows.card,
  },
  searchIcon: { fontSize: 15 },
  searchInput: { flex: 1, fontSize: 13.5, color: colors.ink, paddingVertical: 2 },
  filterToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingLeft: 10,
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  filterToggleText: { color: colors.inkSecondary, fontSize: 12, fontWeight: '700' },
  section: { paddingHorizontal: 16 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heading: { color: colors.ink, fontSize: 17, fontWeight: '700', letterSpacing: -0.2 },
  muted: { color: colors.inkMuted, fontSize: 12 },
  viewAll: { color: colors.primary, fontSize: 13, fontWeight: '700' },
  storyItem: { alignItems: 'center', width: 70 },
  storyRing: {
    padding: 3,
    borderRadius: 34,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyBadge: {
    position: 'absolute',
    bottom: -4,
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: radii.pill,
  },
  storyBadgeText: { color: colors.inkInverse, fontSize: 9, fontWeight: '800' },
  storyTitle: { color: colors.ink, fontSize: 11, fontWeight: '600', marginTop: 6, textAlign: 'center' },
  promoBanner: {
    backgroundColor: colors.indigoDeep,
    borderRadius: radii.lg,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    ...shadows.card,
  },
  promoTop: { color: '#D9C1CC', fontSize: 13, fontWeight: '600' },
  promoHighlightRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  redPill: { backgroundColor: '#B3341F', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  redPillText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
  promoExtra: { color: '#FFFFFF', fontSize: 18, fontWeight: '900' },
  promoSub: { color: '#D9C1CC', fontSize: 11 },
  claimBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#D9A72E',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    marginTop: 4,
  },
  claimBtnText: { color: '#2A211B', fontSize: 12, fontWeight: '800' },
  promoRightIcon: { alignItems: 'center', gap: 4 },
  limitedText: { color: '#D9C1CC', fontSize: 9 },
  segment: {
    flexDirection: 'row',
    backgroundColor: '#F2EADC',
    borderRadius: 10,
    padding: 3,
  },
  segBtn: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 8 },
  segBtnActive: { backgroundColor: '#C8531A' },
  segText: { color: '#7A6B5E', fontSize: 11, fontWeight: '700' },
  segTextActive: { color: '#FFFFFF' },
  filterLabel: { color: '#5B4E44', fontSize: 11, fontWeight: '700' },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FAF5EC',
    borderWidth: 1,
    borderColor: '#E8DECD',
  },
  filterPillActive: { backgroundColor: '#C8531A', borderColor: '#C8531A' },
  filterPillGreen: { backgroundColor: '#4A8A55', borderColor: '#3B6E45' },
  filterPillText: { color: '#5B4E44', fontSize: 11, fontWeight: '600' },
  filterPillTextActive: { color: '#FFFFFF', fontWeight: '800' },
  emptyBox: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#FAF5EC',
    borderWidth: 1,
    borderColor: '#E8DECD',
    alignItems: 'center',
    gap: 10,
  },
  resetBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: '#F8E4CF' },
  resetText: { color: '#C8531A', fontSize: 12, fontWeight: '700' },
  astroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8DECD',
    padding: 14,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  astroAvatarRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    backgroundColor: '#FBEFE2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: -8,
    backgroundColor: '#D9A72E',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingBadgeText: { color: '#2A211B', fontSize: 10, fontWeight: '800' },
  astroName: { color: '#C68A1E', fontSize: 15, fontWeight: '800' },
  astroSub: { color: '#5B4E44', fontSize: 12 },
  priceText: { color: '#2A211B', fontSize: 13, fontWeight: '800', marginTop: 2 },
  badgePill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  celebBadge: { backgroundColor: '#F7EDD3', borderWidth: 1, borderColor: '#C68A1E' },
  vipBadge: { backgroundColor: '#F1E5EA', borderWidth: 1, borderColor: '#D9C1CC' },
  badgePillText: { color: '#6B3550', fontSize: 10, fontWeight: '800' },
  astroActions: {
    flexDirection: 'row',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#F2EADC',
    paddingTop: 10,
  },
  outlineBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D9CCB8',
    alignItems: 'center',
  },
  outlineBtnText: { color: '#5B4E44', fontSize: 12, fontWeight: '700' },
  chatCtaBtn: {
    flex: 1.2,
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: radii.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  chatCtaText: { color: colors.inkInverse, fontSize: 12, fontWeight: '700' },
  reportCard: {
    width: 205,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 6,
    ...shadows.card,
  },
  reportIconBox: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pricePill: { backgroundColor: '#F8E4CF', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 99 },
  pricePillText: { color: '#C8531A', fontSize: 11, fontWeight: '800' },
  cardTitle: { color: '#2A211B', fontSize: 13, fontWeight: '700' },
  orangeLink: { color: '#C8531A', fontSize: 11, fontWeight: '800', marginTop: 4 },
  reelCard: {
    width: 205,
    height: 280,
    borderRadius: 18,
    backgroundColor: '#3B1F1A',
    padding: 12,
    justifyContent: 'space-between',
  },
  reelTopic: { color: '#EBD597', fontSize: 10, fontWeight: '700' },
  reelPlayBtn: {
    alignSelf: 'center',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D9A72E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reelQuote: { color: '#FFFFFF', fontSize: 12, fontStyle: 'italic', lineHeight: 17 },
  mediaCard: {
    backgroundColor: '#FAF5EC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8DECD',
    padding: 12,
  },
  feedbackCard: {
    backgroundColor: '#F2EADC',
    borderRadius: 18,
    padding: 16,
    gap: 10,
  },
  feedbackTitle: { color: '#2A211B', fontSize: 16, fontWeight: '800' },
  feedbackSub: { color: '#5B4E44', fontSize: 12, marginTop: -4 },
  feedbackInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    minHeight: 110,
    fontSize: 13,
    color: '#2A211B',
  },
  feedbackSuccess: { color: '#3B6E45', fontSize: 12, fontWeight: '700', textAlign: 'center' },
  sendFeedbackBtn: {
    alignSelf: 'center',
    backgroundColor: '#C8531A',
    paddingHorizontal: 36,
    paddingVertical: 12,
    borderRadius: 999,
    marginTop: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  sendFeedbackText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  trustGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  trustCol: { flex: 1, alignItems: 'center', gap: 8 },
  trustIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F2EADC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trustColText: { color: '#2A211B', fontSize: 12, fontWeight: '600', textAlign: 'center' },
  trustDivider: { width: 1, height: 64, backgroundColor: '#E8DECD' },
  footerBox: {
    marginHorizontal: 16,
    backgroundColor: '#FAF5EC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8DECD',
    padding: 14,
    gap: 6,
  },
  footerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
