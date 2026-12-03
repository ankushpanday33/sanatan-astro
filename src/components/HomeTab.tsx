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
import { colors, fonts, radii, spacing, typography } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';
import { EmptyState, SectionHeader } from './ui';

// One quiet tone for every story, instead of a different hue per circle.
const STORY_ICONS: AppIconName[] = ['sun', 'sparkles', 'compass', 'calendar', 'heart', 'flame'];

const HINDI_DAYS = ['Ravivaar', 'Somvaar', 'Mangalvaar', 'Budhvaar', 'Guruvaar', 'Shukravaar', 'Shanivaar'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function todayLine(): string {
  const d = new Date();
  return `${HINDI_DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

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
  const [showFilters, setShowFilters] = useState(false);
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

  const activeFilterCount =
    (selectedModality !== 'All' ? 1 : 0) + (selectedProblem !== 'All' ? 1 : 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40, gap: 28 }}>
      {/* Greeting */}
      <View style={styles.greeting}>
        <Text style={styles.dateLine}>{todayLine()}</Text>
        <Text style={styles.hello}>Namaste. Aaj kya poochna hai?</Text>
        <View style={styles.searchBox}>
          <AppIcon name="search" size={16} color={colors.inkMuted} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Shaadi, career, Vaastu, ya kisi jyotishi ka naam"
            placeholderTextColor={colors.inkMuted}
            style={styles.searchInput}
          />
          <TouchableOpacity onPress={() => setShowFilters((s) => !s)} hitSlop={8}>
            <Text style={styles.filterLink}>
              Filter{activeFilterCount ? ` (${activeFilterCount})` : ''}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Stories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: 14, paddingVertical: 2 }}
      >
        {STORIES.map((story, idx) => (
          <TouchableOpacity
            key={story.id}
            onPress={() => onOpenStory(story)}
            style={styles.storyItem}
            activeOpacity={0.8}
          >
            <View style={styles.storyRing}>
              <View style={styles.storyInner}>
                <AppIcon
                  name={STORY_ICONS[idx % STORY_ICONS.length]}
                  size={24}
                  color={colors.primary}
                  strokeWidth={1.4}
                />
              </View>
            </View>
            {story.badge ? (
              <Text
                style={[
                  styles.storyBadge,
                  { color: story.badge === 'LIVE' ? colors.danger : colors.gold },
                ]}
              >
                {story.badge === 'LIVE' ? '● LIVE' : story.badge}
              </Text>
            ) : null}
            <Text style={styles.storyTitle} numberOfLines={2}>
              {story.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Offer, styled like a torn coupon stub */}
      <View style={styles.section}>
        <View style={styles.offer}>
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={styles.offerEyebrow}>Pehle mahine ke liye</Text>
            <Text style={styles.offerTitle}>Subscription par 20% kam, aur 2 Vedic reports muft.</Text>
            <TouchableOpacity
              onPress={onApplyCoupon}
              style={styles.offerBtn}
              activeOpacity={0.85}
              disabled={couponApplied}
            >
              {couponApplied ? <AppIcon name="check" size={16} color={colors.ink} /> : null}
              <Text style={styles.offerBtnText}>
                {couponApplied ? 'Code lag gaya' : 'Code lagayein'}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.offerStub}>
            <Text style={styles.stubLabel}>CODE</Text>
            <Text style={styles.stubCode}>ASTRO20</Text>
          </View>
        </View>
      </View>

      {/* Astrologers */}
      <View style={styles.section}>
        <SectionHeader eyebrow="Baat karein" title="Hamare jyotishi" />

        <View style={styles.tabs}>
          {(['All', 'VIP', 'Celebrity'] as const).map((b) => (
            <TouchableOpacity key={b} onPress={() => setBadgeFilter(b)} style={styles.tabBtn}>
              <Text style={[styles.tabText, badgeFilter === b && styles.tabTextActive]}>
                {b === 'All' ? 'Sabhi' : b}
              </Text>
              <View style={[styles.tabRule, badgeFilter === b && styles.tabRuleActive]} />
            </TouchableOpacity>
          ))}
        </View>

        {showFilters && (
          <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
            <Text style={styles.filterLabel}>Vidya</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
              {MODALITIES_FILTER.map((mod) => (
                <TouchableOpacity
                  key={mod}
                  onPress={() => setSelectedModality(mod)}
                  style={[styles.chip, selectedModality === mod && styles.chipActive]}
                >
                  <Text style={[styles.chipText, selectedModality === mod && styles.chipTextActive]}>
                    {mod}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.filterLabel}>Kis baat mein madad chahiye</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
              {PROBLEMS_FILTER.map((prob) => (
                <TouchableOpacity
                  key={prob}
                  onPress={() => setSelectedProblem(prob)}
                  style={[styles.chip, selectedProblem === prob && styles.chipActive]}
                >
                  <Text style={[styles.chipText, selectedProblem === prob && styles.chipTextActive]}>
                    {prob}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={{ marginTop: spacing.md }}>
          {filteredAstrologers.length === 0 ? (
            <EmptyState
              icon="search"
              title="Koi jyotishi nahi mila"
              description="Search thoda chhota karke dekhiye, ya filters hata dijiye."
              actionLabel="Filters hatayein"
              onAction={() => {
                setSearchQuery('');
                setSelectedModality('All');
                setSelectedProblem('All');
                setBadgeFilter('All');
              }}
            />
          ) : (
            filteredAstrologers.map((astro, i) => {
              const online = astro.status === 'online';
              const statusColor =
                online ? colors.success : astro.status === 'busy' ? colors.gold : colors.inkMuted;
              const statusLabel = online
                ? 'Abhi available'
                : astro.status === 'busy'
                ? `Busy, ${astro.waitMinutes} min mein free`
                : `Offline, ${astro.waitMinutes} min mein`;

              return (
                <View
                  key={astro.id}
                  style={[styles.astroRow, i < filteredAstrologers.length - 1 && styles.astroDivider]}
                >
                  <TouchableOpacity
                    onPress={() => onSelectAstrologer(astro, 'profile')}
                    activeOpacity={0.8}
                  >
                    <AvatarBadge name={astro.name} size={64} ringColor={colors.border} />
                  </TouchableOpacity>

                  <View style={{ flex: 1, gap: 3 }}>
                    <Text style={styles.astroBadge}>{astro.badge}</Text>
                    <TouchableOpacity onPress={() => onSelectAstrologer(astro, 'profile')}>
                      <Text style={styles.astroName} numberOfLines={1}>
                        {astro.name}
                      </Text>
                    </TouchableOpacity>
                    <Text style={styles.astroSub} numberOfLines={1}>
                      {astro.modalities.join(', ')}
                    </Text>
                    <Text style={styles.astroMeta}>
                      {astro.experienceYears} saal ka anubhav · {astro.languages.join(', ')} ·{' '}
                      <Text style={{ color: colors.ink, fontWeight: '600' }}>★ {astro.rating}</Text>
                    </Text>
                    <View style={styles.statusRow}>
                      <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                      <Text style={[styles.statusText, { color: statusColor }]}>{statusLabel}</Text>
                    </View>

                    <View style={styles.astroActions}>
                      <Text style={styles.price}>
                        ₹{astro.pricePerMin}
                        <Text style={styles.priceUnit}>/min</Text>
                      </Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                        <TouchableOpacity onPress={() => onSelectAstrologer(astro, 'profile')} hitSlop={8}>
                          <Text style={styles.textLink}>Profile</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => onSelectAstrologer(astro, 'chat')}
                          style={styles.chatBtn}
                          activeOpacity={0.85}
                        >
                          <Text style={styles.chatBtnText}>Baat karein</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              );
            })
          )}
        </View>
      </View>

      {/* Reports */}
      <View>
        <View style={styles.section}>
          <SectionHeader
            eyebrow="Likhit report"
            title="Aapki kundli, vistaar se"
            subtitle="₹149 har report, ya subscription ke saath 2 muft"
            actionLabel="Sab dekhein"
            onAction={() => onNavigateTab('reports')}
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.md, paddingHorizontal: spacing.lg, marginTop: spacing.md }}
        >
          {REPORTS.slice(0, 4).map((rep, i) => (
            <TouchableOpacity
              key={rep.id}
              onPress={() => onNavigateTab('reports')}
              style={styles.reportCard}
              activeOpacity={0.85}
            >
              <Text style={styles.reportNum}>{String(i + 1).padStart(2, '0')}</Text>
              <Text style={styles.reportTitle} numberOfLines={2}>
                {rep.title}
              </Text>
              <Text style={styles.reportDesc} numberOfLines={3}>
                {rep.shortDesc}
              </Text>
              <View style={styles.reportFoot}>
                <Text style={styles.reportPrice}>₹{rep.price}</Text>
                <Text style={styles.reportPages}>{rep.pages} pages</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Testimonials */}
      <View>
        <View style={styles.section}>
          <SectionHeader eyebrow="Unki zubaani" title="Jinhe raah mili" />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.md, paddingHorizontal: spacing.lg, marginTop: spacing.md }}
        >
          {REEL_TESTIMONIALS.map((reel) => {
            const isPlaying = playingReel === reel.id;
            const isLiked = !!likedReels[reel.id];
            return (
              <View key={reel.id} style={styles.reelCard}>
                <View style={styles.rowBetween}>
                  <Text style={styles.reelTopic}>{reel.topic}</Text>
                  <TouchableOpacity
                    onPress={() => setPlayingReel(isPlaying ? null : reel.id)}
                    style={styles.reelPlay}
                    accessibilityLabel={isPlaying ? 'Pause reel' : 'Play reel'}
                  >
                    <AppIcon name={isPlaying ? 'pause' : 'play'} size={16} color={colors.goldBorder} />
                    <Text style={styles.reelDuration}>{reel.duration}</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.reelQuoteMark}>“</Text>
                <Text style={styles.reelQuote} numberOfLines={5}>
                  {reel.quote.replace(/^[“"]|[”"]$/g, '')}
                </Text>

                <View style={[styles.rowBetween, { marginTop: 'auto' }]}>
                  <View>
                    <Text style={styles.reelName}>{reel.userName}</Text>
                    <Text style={styles.reelCity}>
                      {reel.city}, with {reel.astrologerName}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setLikedReels((p) => ({ ...p, [reel.id]: !p[reel.id] }))}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
                    hitSlop={8}
                  >
                    <AppIcon
                      name={isLiked ? 'heartSolid' : 'heart'}
                      size={16}
                      color={isLiked ? colors.roseBorder : colors.goldSoft}
                    />
                    <Text style={styles.reelLikes}>{reel.likes + (isLiked ? 1 : 0)}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* Press */}
      <View style={styles.section}>
        <SectionHeader eyebrow="Charcha mein" title="Akhbaaron ne kya likha" />
        <View style={{ marginTop: spacing.sm }}>
          {MEDIA_COVERAGE.map((m, i) => (
            <View
              key={m.outlet}
              style={[styles.pressRow, i < MEDIA_COVERAGE.length - 1 && styles.astroDivider]}
            >
              <Text style={styles.pressOutlet}>{m.outlet}</Text>
              <Text style={styles.pressHeadline}>{m.headline}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Feedback */}
      <View style={styles.section}>
        <View style={styles.letter}>
          <Text style={styles.letterTitle}>Seedha CEO ko likhiye</Text>
          <Text style={styles.letterSub}>
            Har chitthi hum khud padhte hain. Kya achha laga, kya khala, sab batayein.
          </Text>
          <TextInput
            value={feedbackText}
            onChangeText={(t) => {
              setFeedbackText(t);
              if (feedbackSent) setFeedbackSent(false);
            }}
            placeholder="Namaste, mujhe yeh kehna tha..."
            placeholderTextColor={colors.inkMuted}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            style={styles.letterInput}
          />
          {feedbackSent && (
            <Text style={styles.letterThanks}>Dhanyavaad. Aapki baat pahunch gayi.</Text>
          )}
          <TouchableOpacity
            onPress={() => {
              if (!feedbackText.trim()) return;
              setFeedbackText('');
              setFeedbackSent(true);
            }}
            style={styles.letterBtn}
            activeOpacity={0.85}
          >
            <Text style={styles.letterBtnText}>Bhejein</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Trust + footer, set as plain text */}
      <View style={[styles.section, styles.footer]}>
        <Text style={styles.trustLine}>
          Baatein private rehti hain · Har jyotishi verified · Payment surakshit
        </Text>
        <View style={styles.footerRule} />
        <Text style={styles.footerBrand}>Sanatan Astro</Text>
        <Text style={styles.footerText}>Dashashwamedh Marg, Varanasi aur Bengaluru</Text>
        <Text style={styles.footerText}>care@sanatanastro.ai · +91 80 4568 1080, din raat</Text>
        <Text style={styles.footerText}>Instagram · YouTube · X · WhatsApp</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  section: { paddingHorizontal: spacing.lg },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },

  greeting: { paddingHorizontal: spacing.lg, paddingTop: spacing.xl, gap: 4 },
  dateLine: { ...typography.eyebrow, color: colors.gold },
  hello: { ...typography.display, color: colors.ink, marginBottom: spacing.md },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.ink,
    paddingVertical: spacing.sm,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.ink, paddingVertical: 2 },
  filterLink: { color: colors.primary, fontSize: 13, fontWeight: '600' },

  storyItem: { alignItems: 'center', width: 68, paddingTop: 4 },
  storyRing: {
    padding: 3,
    borderRadius: 34,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  storyInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyBadge: { fontSize: 9, fontWeight: '700', letterSpacing: 0.8, marginTop: 5 },
  storyTitle: {
    color: colors.inkSecondary,
    fontSize: 11,
    lineHeight: 14,
    marginTop: 3,
    textAlign: 'center',
  },

  offer: {
    flexDirection: 'row',
    backgroundColor: colors.indigoDeep,
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  offerEyebrow: { ...typography.eyebrow, color: colors.goldBorder, paddingTop: spacing.lg, paddingLeft: spacing.lg },
  offerTitle: {
    fontFamily: fonts.serif,
    color: colors.inkInverse,
    fontSize: 18,
    lineHeight: 24,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  offerBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.goldBorder,
    paddingHorizontal: spacing.lg,
    paddingVertical: 9,
    borderRadius: radii.sm,
    margin: spacing.lg,
    marginTop: spacing.sm,
  },
  offerBtnText: { color: colors.ink, fontSize: 13, fontWeight: '600' },
  offerStub: {
    width: 84,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 1.5,
    borderStyle: 'dashed',
    borderLeftColor: 'rgba(235,213,151,0.5)',
    gap: 2,
  },
  stubLabel: { ...typography.eyebrow, color: colors.goldBorder, fontSize: 9 },
  stubCode: {
    fontFamily: fonts.serif,
    color: colors.goldBorder,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

  tabs: { flexDirection: 'row', gap: spacing.xl, marginTop: spacing.md },
  tabBtn: { alignItems: 'flex-start' },
  tabText: { color: colors.inkMuted, fontSize: 13, fontWeight: '500', paddingBottom: 4 },
  tabTextActive: { color: colors.ink, fontWeight: '600' },
  tabRule: { height: 2, alignSelf: 'stretch', backgroundColor: 'transparent' },
  tabRuleActive: { backgroundColor: colors.primary },

  filterLabel: { color: colors.inkSecondary, fontSize: 12, fontWeight: '500' },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  chipText: { color: colors.inkSecondary, fontSize: 12 },
  chipTextActive: { color: colors.inkInverse, fontWeight: '600' },

  astroRow: { flexDirection: 'row', gap: 14, paddingVertical: spacing.lg },
  astroDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  astroBadge: { ...typography.eyebrow, color: colors.gold, fontSize: 9.5 },
  astroName: { fontFamily: fonts.serif, color: colors.ink, fontSize: 17, fontWeight: '600' },
  astroSub: { color: colors.inkSecondary, fontSize: 12.5 },
  astroMeta: { color: colors.inkMuted, fontSize: 12, lineHeight: 17 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 12, fontWeight: '500' },
  astroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  price: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  priceUnit: { color: colors.inkMuted, fontSize: 12, fontWeight: '400' },
  textLink: { color: colors.inkSecondary, fontSize: 13, fontWeight: '500', textDecorationLine: 'underline' },
  chatBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: 8,
    borderRadius: radii.sm,
  },
  chatBtnText: { color: colors.inkInverse, fontSize: 13, fontWeight: '600' },

  reportCard: {
    width: 200,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: 6,
  },
  reportNum: { fontFamily: fonts.serif, color: colors.primaryBorder, fontSize: 26, lineHeight: 30 },
  reportTitle: { fontFamily: fonts.serif, color: colors.ink, fontSize: 15, fontWeight: '600', lineHeight: 20 },
  reportDesc: { color: colors.inkMuted, fontSize: 12, lineHeight: 17 },
  reportFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 'auto',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  reportPrice: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  reportPages: { color: colors.inkMuted, fontSize: 12 },

  reelCard: {
    width: 230,
    minHeight: 250,
    borderRadius: radii.md,
    backgroundColor: colors.indigoDeep,
    padding: spacing.lg,
  },
  reelTopic: { ...typography.eyebrow, color: colors.goldBorder, fontSize: 9.5, flex: 1, marginRight: 8 },
  reelPlay: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  reelDuration: { color: colors.goldSoft, fontSize: 11 },
  reelQuoteMark: { fontFamily: fonts.serif, color: colors.gold, fontSize: 44, lineHeight: 44, marginTop: spacing.sm },
  reelQuote: {
    fontFamily: fonts.serif,
    color: colors.inkInverse,
    fontSize: 15,
    lineHeight: 22,
    marginTop: -8,
    marginBottom: spacing.lg,
  },
  reelName: { color: colors.goldBorder, fontSize: 13, fontWeight: '600' },
  reelCity: { color: 'rgba(255,253,248,0.65)', fontSize: 11 },
  reelLikes: { color: colors.goldSoft, fontSize: 12 },

  pressRow: { paddingVertical: spacing.md, gap: 3 },
  pressOutlet: { ...typography.eyebrow, color: colors.inkMuted, fontSize: 9.5 },
  pressHeadline: { fontFamily: fonts.serif, color: colors.ink, fontSize: 15, lineHeight: 21 },

  letter: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    gap: spacing.sm,
  },
  letterTitle: { ...typography.h2, color: colors.ink },
  letterSub: { color: colors.inkSecondary, fontSize: 13, lineHeight: 19 },
  letterInput: {
    marginTop: spacing.xs,
    backgroundColor: colors.surfaceSubtle,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    padding: spacing.md,
    minHeight: 110,
    fontSize: 14,
    lineHeight: 20,
    color: colors.ink,
  },
  letterThanks: { color: colors.success, fontSize: 13 },
  letterBtn: {
    alignSelf: 'flex-end',
    backgroundColor: colors.ink,
    paddingHorizontal: spacing.xxl,
    paddingVertical: 10,
    borderRadius: radii.sm,
  },
  letterBtnText: { color: colors.inkInverse, fontSize: 14, fontWeight: '600' },

  footer: { gap: 4, paddingBottom: spacing.sm },
  trustLine: { color: colors.inkSecondary, fontSize: 12, textAlign: 'center' },
  footerRule: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  footerBrand: { fontFamily: fonts.serif, color: colors.primary, fontSize: 18, fontWeight: '600' },
  footerText: { color: colors.inkMuted, fontSize: 12, lineHeight: 18 },
});
