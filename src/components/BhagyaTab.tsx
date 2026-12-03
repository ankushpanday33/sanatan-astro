import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ASTROLOGERS } from '../data/mockData';
import { colors } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';
import {
  BhagyaHeader,
  BhagyaRoute,
  PromptBanner,
} from './BhagyaShared';
import { FestivalsDetail } from './FestivalsDetail';
import { HoroscopeDetail } from './HoroscopeDetail';
import { KundliDetail } from './KundliDetail';
import { MatchMakingDetail } from './MatchMakingDetail';
import { PanchangDetail } from './PanchangDetail';
import { TarotDetail } from './TarotDetail';
import { VaastuCompass } from './VaastuCompass';

interface BhagyaTabProps {
  onNavigateHome?: () => void;
}

const DAILY_QUOTES = [
  {
    quote:
      'When your actions align with Dharma and patience, even delayed stars turn in your favour.',
    author: 'Sanatan Wisdom',
    tag: 'Today’s Mantra: Om Namah Shivaya',
  },
  {
    quote:
      'Do not fear a slow phase—Saturn tests foundations before building lasting success.',
    author: 'Vedic Jyotish',
    tag: 'Focus: Gratitude & Discipline',
  },
  {
    quote:
      'Calmness of mind is the truest remedy; clarity arrives when anxiety settles.',
    author: 'Bhagavad Gita Insight',
    tag: 'Remedy: 5 mins evening Pranayama',
  },
];

const BLOGS = [
  {
    id: 'b1',
    title: 'Weekly Moon Sign Horoscope: 29th Nov – 5th Dec',
    author: 'Rishika',
    date: '28 Nov, 2026',
    bg: '#FCE7F3',
    accent: '#9D174D',
    summary:
      'Moon transits through Leo and Virgo this week, bringing clarity in finances, creative breakthroughs, and calmer family conversations.',
  },
  {
    id: 'b2',
    title: 'Jupiter Direct: 4 Rashis Set for Career Growth',
    author: 'Acharya Dev',
    date: '30 Nov, 2026',
    bg: '#FEF3C7',
    accent: '#92400E',
    summary:
      'As Guru gains strength, Aries, Leo, Sagittarius, and Pisces natives experience renewed momentum in promotions and higher studies.',
  },
];

export const BhagyaTab: React.FC<BhagyaTabProps> = ({ onNavigateHome }) => {
  const [section, setSection] = useState<BhagyaRoute>('overview');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [lifePathNum, setLifePathNum] = useState<number>(3);

  if (section === 'vedic' || section === 'love') {
    return (
      <HoroscopeDetail
        initialFocus={section}
        onBack={() => setSection('overview')}
        onNavigateHome={onNavigateHome}
        onSelectExplore={(target) => setSection(target)}
      />
    );
  }

  if (section === 'panchang') {
    return (
      <PanchangDetail
        onBack={() => setSection('overview')}
        onNavigateHome={onNavigateHome}
        onSelectExplore={(target) => setSection(target)}
      />
    );
  }

  if (section === 'tarot') {
    return (
      <TarotDetail
        onBack={() => setSection('overview')}
        onNavigateHome={onNavigateHome}
        onSelectExplore={(target) => setSection(target)}
      />
    );
  }

  if (section === 'kundli') {
    return (
      <KundliDetail
        onBack={() => setSection('overview')}
        onNavigateHome={onNavigateHome}
        onSelectExplore={(target) => setSection(target)}
      />
    );
  }

  if (section === 'matchmaking') {
    return (
      <MatchMakingDetail
        onBack={() => setSection('overview')}
        onNavigateHome={onNavigateHome}
        onSelectExplore={(target) => setSection(target)}
      />
    );
  }

  if (section === 'festivals') {
    return <FestivalsDetail onBack={() => setSection('overview')} />;
  }

  if (section === 'vaastu') {
    return (
      <View style={styles.container}>
        <BhagyaHeader
          title="Vaastu"
          onBack={() => setSection('overview')}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        >
          <VaastuCompass onNavigateHome={onNavigateHome} />
        </ScrollView>
      </View>
    );
  }

  if (section === 'quotes') {
    const q = DAILY_QUOTES[quoteIdx];
    return (
      <View style={styles.container}>
        <BhagyaHeader
          title="Daily Quotes"
          onBack={() => setSection('overview')}
          shareMessage={`"${q.quote}" — ${q.author}`}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, gap: 16 }}
        >
          <PromptBanner onNavigateHome={onNavigateHome} initialIndex={0} />
          <View style={styles.quoteCard}>
            <Text style={styles.quoteMarks}>“</Text>
            <Text style={styles.quoteBody}>{q.quote}</Text>
            <Text style={styles.quoteAuthor}>— {q.author}</Text>
            <View style={styles.quoteTagPill}>
              <Text style={styles.quoteTagText}>{q.tag}</Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() =>
              setQuoteIdx((prev) => (prev + 1) % DAILY_QUOTES.length)
            }
            style={styles.orangeFullBtn}
          >
            <Text style={styles.orangeFullBtnText}>Next Spiritual Quote</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (section === 'numerology') {
    const meanings: Record<number, string> = {
      1: 'Sun (Surya) — Born leader, independent, creative and ambitious.',
      2: 'Moon (Chandra) — Intuitive, diplomatic, gentle and deeply empathetic.',
      3: 'Jupiter (Guru) — Wise, optimistic, expressive and blessed with growth.',
      4: 'Rahu — Practical, disciplined, analytical and unconventional thinker.',
      5: 'Mercury (Budh) — Versatile, communicative, quick-witted and adaptable.',
      6: 'Venus (Shukra) — Harmonious, artistic, loving and drawn to luxury.',
      7: 'Ketu — Spiritual seeker, philosophical, observant and research-minded.',
      8: 'Saturn (Shani) — Resilient, karmic achiever, patient and authoritative.',
      9: 'Mars (Mangal) — Courageous, humanitarian, energetic and protective.',
    };
    return (
      <View style={styles.container}>
        <BhagyaHeader
          title="Numerology"
          onBack={() => setSection('overview')}
          shareMessage={`My Life Path Number ${lifePathNum}: ${meanings[lifePathNum]}`}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, gap: 16 }}
        >
          <Text style={styles.heading}>Select Your Mulank / Life Path (1–9)</Text>
          <View style={styles.numGrid}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
              const active = n === lifePathNum;
              return (
                <TouchableOpacity
                  key={n}
                  onPress={() => setLifePathNum(n)}
                  style={[styles.numPill, active && styles.numPillActive]}
                >
                  <Text
                    style={[
                      styles.numPillText,
                      active && { color: '#FFFFFF' },
                    ]}
                  >
                    {n}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.quoteCard}>
            <Text style={styles.numTitle}>Number {lifePathNum}</Text>
            <Text style={styles.quoteBody}>{meanings[lifePathNum]}</Text>
          </View>
          <TouchableOpacity onPress={onNavigateHome} style={styles.orangeFullBtn}>
            <Text style={styles.orangeFullBtnText}>
              Get Full Name & Birth Number Analysis
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  const dailyCards: {
    id: BhagyaRoute;
    label: string;
    icon: AppIconName;
    iconColor: string;
    bg: string;
    border: string;
  }[] = [
    { id: 'vedic', label: 'Horoscope', icon: 'sun', iconColor: '#D97706', bg: '#FEF3C7', border: '#FDE68A' },
    { id: 'panchang', label: 'Panchang', icon: 'calendar', iconColor: '#0284C7', bg: '#E0F2FE', border: '#BAE6FD' },
    { id: 'tarot', label: 'Daily Tarot', icon: 'sparkles', iconColor: '#DB2777', bg: '#FCE7F3', border: '#FBCFE8' },
    { id: 'quotes', label: 'Daily Quotes', icon: 'book', iconColor: '#16A34A', bg: '#DCFCE7', border: '#BBF7D0' },
  ];

  const knowMoreCards: {
    id: BhagyaRoute;
    label: string;
    icon: AppIconName;
    iconColor: string;
    bg: string;
    border: string;
  }[] = [
    { id: 'kundli', label: 'Kundli', icon: 'sun', iconColor: '#15803D', bg: '#DCFCE7', border: '#BBF7D0' },
    { id: 'matchmaking', label: 'Match Making', icon: 'heart', iconColor: '#DB2777', bg: '#FCE7F3', border: '#FBCFE8' },
    { id: 'love', label: 'Love Compatibility', icon: 'heartSolid', iconColor: '#0284C7', bg: '#E0F2FE', border: '#BAE6FD' },
    { id: 'vaastu', label: 'Vaastu', icon: 'compass', iconColor: '#7C3AED', bg: '#EDE9FE', border: '#DDD6FE' },
    { id: 'numerology', label: 'Numerology', icon: 'star', iconColor: '#EA580C', bg: '#FFEDD5', border: '#FED7AA' },
  ];

  const activeBlog = BLOGS.find((b) => b.id === selectedBlogId) ?? null;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 32 }}
    >
      <PromptBanner onNavigateHome={onNavigateHome} initialIndex={0} />

      {/* Your Daily Predictions */}
      <View style={{ gap: 10 }}>
        <Text style={styles.heading}>Your Daily Predictions</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10 }}
        >
          {dailyCards.map((c) => (
            <TouchableOpacity
              key={c.id}
              onPress={() => setSection(c.id)}
              style={[
                styles.pastelCard,
                { backgroundColor: c.bg, borderColor: c.border },
              ]}
            >
              <AppIcon name={c.icon} size={32} color={c.iconColor} />
              <Text style={styles.pastelLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Feature Banner 1: Vaastu Compass */}
      <View style={styles.mintBanner}>
        <View style={{ flex: 1, gap: 6 }}>
          <Text style={styles.mintTitle}>Vaastu Compass</Text>
          <Text style={styles.mintSub}>
            Home & Office Degree Evaluator (PDF Verified)
          </Text>
          <TouchableOpacity
            onPress={() => setSection('vaastu')}
            style={styles.mintBtn}
          >
            <Text style={styles.mintBtnText}>Check Degrees →</Text>
          </TouchableOpacity>
        </View>
        <View style={{ alignItems: 'flex-end', gap: 6 }}>
          <View style={styles.newRedBadge}>
            <Text style={styles.newRedText}>New</Text>
          </View>
          <AppIcon name="compass" size={48} color="#065F46" strokeWidth={1.5} />
        </View>
      </View>

      {/* Feature Banner 2: Daily Free Tarot Reading */}
      <View style={styles.creamBanner}>
        <View style={{ flex: 1, gap: 6 }}>
          <Text style={styles.creamTitle}>Daily Free Tarot Reading</Text>
          <Text style={styles.creamSub}>
            Get The Answers And Insights You Need
          </Text>
          <TouchableOpacity
            onPress={() => setSection('tarot')}
            style={styles.creamBtn}
          >
            <Text style={styles.creamBtnText}>Get Started →</Text>
          </TouchableOpacity>
        </View>
        <AppIcon name="sparkles" size={48} color="#92400E" strokeWidth={1.5} />
      </View>

      {/* Know More About You */}
      <View style={{ gap: 10 }}>
        <Text style={styles.heading}>Know More About You</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10 }}
        >
          {knowMoreCards.map((c) => (
            <TouchableOpacity
              key={c.id}
              onPress={() => setSection(c.id)}
              style={[
                styles.pastelCard,
                { backgroundColor: c.bg, borderColor: c.border },
              ]}
            >
              <AppIcon name={c.icon} size={32} color={c.iconColor} />
              <Text style={styles.pastelLabel}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Festivals List 2026 Row */}
      <TouchableOpacity
        onPress={() => setSection('festivals')}
        style={styles.festivalRowCard}
      >
        <View style={styles.festivalIconBox}>
          <AppIcon name="calendar" size={20} color="#DC2626" />
        </View>
        <Text style={styles.festivalRowText}>Festivals List 2026</Text>
        <AppIcon name="chevronRight" size={20} color="#374151" />
      </TouchableOpacity>

      {/* Blogs Section */}
      <View style={{ gap: 10 }}>
        <View style={styles.rowBetween}>
          <Text style={styles.heading}>Blogs</Text>
          <TouchableOpacity
            onPress={() =>
              setSelectedBlogId((prev) => (prev ? null : BLOGS[0].id))
            }
          >
            <Text style={styles.viewAllText}>
              {activeBlog ? 'Hide' : 'View All'}
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12 }}
        >
          {BLOGS.map((blog) => (
            <TouchableOpacity
              key={blog.id}
              onPress={() =>
                setSelectedBlogId((prev) => (prev === blog.id ? null : blog.id))
              }
              style={styles.blogCard}
            >
              <View style={[styles.blogThumb, { backgroundColor: blog.bg }]}>
                <Text style={[styles.blogThumbText, { color: blog.accent }]}>
                  {blog.title}
                </Text>
              </View>
              <Text style={styles.blogTitle} numberOfLines={2}>
                {blog.title}
              </Text>
              <View style={styles.rowBetween}>
                <Text style={styles.blogMeta}>{blog.author}</Text>
                <Text style={styles.blogMeta}>{blog.date}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
        {activeBlog && (
          <View style={styles.blogReader}>
            <Text style={styles.blogReaderTitle}>{activeBlog.title}</Text>
            <Text style={styles.blogReaderBody}>{activeBlog.summary}</Text>
          </View>
        )}
      </View>

      {/* Recommended Astrologers */}
      <View style={{ gap: 10 }}>
        <Text style={styles.heading}>Recommended Astrologers</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10 }}
        >
          {ASTROLOGERS.slice(0, 4).map((astro) => (
            <TouchableOpacity
              key={astro.id}
              onPress={onNavigateHome}
              style={styles.recAstroCard}
            >
              <AvatarBadge name={astro.name} size={52} />
              <View style={styles.recAstroRatingPill}>
                <AppIcon name="star" size={16} color={colors.gold} />
                <Text style={styles.recAstroRating}>{astro.rating}</Text>
              </View>
              <Text style={styles.recAstroName} numberOfLines={1}>
                {astro.name}
              </Text>
              <Text style={styles.recAstroRate}>₹{astro.pricePerMin}/min</Text>
              <View style={styles.recAstroBtns}>
                <View style={styles.recCircleBtn}>
                  <AppIcon name="phone" size={16} color="#EA580C" />
                </View>
                <View style={styles.recCircleBtn}>
                  <AppIcon name="chat" size={16} color="#EA580C" />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* India's Best Astrologers Banner */}
      <View style={styles.goldBanner}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={styles.goldSub}>India&apos;s Best Astrologers</Text>
          <Text style={styles.goldTitle}>Talk to Best Astrologers</Text>
        </View>
        <TouchableOpacity onPress={onNavigateHome} style={styles.goldBtn}>
          <Text style={styles.goldBtnText}>Consult now</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Recommendation CTA */}
      <View style={styles.recommendBox}>
        <Text style={{ color: '#111827', fontSize: 14, fontWeight: '800' }}>
          We <Text style={{ color: '#F59E0B' }}>Recommend</Text> Our Top
          Acharyas For You
        </Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity onPress={onNavigateHome} style={styles.orangeCta}>
            <Text style={styles.orangeCtaText}>CHAT NOW</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onNavigateHome} style={styles.orangeCta}>
            <Text style={styles.orangeCtaText}>CALL NOW</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  heading: { color: '#111827', fontSize: 17, fontWeight: '800' },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pastelCard: {
    width: 98,
    height: 112,
    borderRadius: 16,
    borderWidth: 1,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pastelLabel: {
    color: '#111827',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  mintBanner: {
    backgroundColor: '#D1FAE5',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mintTitle: { color: '#064E3B', fontSize: 18, fontWeight: '800' },
  mintSub: { color: '#065F46', fontSize: 12 },
  mintBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#14532D',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 4,
  },
  mintBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  newRedBadge: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  newRedText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  creamBanner: {
    backgroundColor: '#FEF3C7',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  creamTitle: { color: '#78350F', fontSize: 18, fontWeight: '800' },
  creamSub: { color: '#92400E', fontSize: 12 },
  creamBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#1F2937',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 4,
  },
  creamBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  festivalRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  festivalIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  festivalRowText: { flex: 1, fontSize: 15, fontWeight: '700', color: '#111827' },
  viewAllText: { fontSize: 13, fontWeight: '700', color: '#EA580C' },
  blogCard: {
    width: 210,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    padding: 10,
    gap: 6,
  },
  blogThumb: {
    height: 92,
    borderRadius: 10,
    padding: 10,
    justifyContent: 'center',
  },
  blogThumbText: { fontSize: 13, fontWeight: '800', lineHeight: 18 },
  blogTitle: { fontSize: 13, fontWeight: '700', color: '#111827' },
  blogMeta: { fontSize: 11, color: '#6B7280' },
  blogReader: {
    borderRadius: 12,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FEF3C7',
    padding: 12,
    gap: 4,
  },
  blogReaderTitle: { fontSize: 14, fontWeight: '800', color: '#92400E' },
  blogReaderBody: { fontSize: 13, color: '#374151', lineHeight: 19 },
  recAstroCard: {
    width: 126,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 10,
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
  },
  recAstroAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F3F4F6',
  },
  recAstroRatingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  recAstroRating: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B45309',
  },
  recAstroName: { fontSize: 12.5, fontWeight: '800', color: '#111827' },
  recAstroRate: { fontSize: 11, color: '#6B7280', fontWeight: '600' },
  recAstroBtns: { flexDirection: 'row', gap: 10, marginTop: 4 },
  recCircleBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FDBA74',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldBanner: {
    backgroundColor: '#FDE68A',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  goldSub: { fontSize: 11, fontWeight: '700', color: '#92400E' },
  goldTitle: { fontSize: 14, fontWeight: '800', color: '#111827' },
  goldBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },
  goldBtnText: { fontSize: 12, fontWeight: '800', color: '#111827' },
  recommendBox: {
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FDE68A',
    padding: 16,
    gap: 12,
    alignItems: 'center',
  },
  orangeCta: {
    flex: 1,
    backgroundColor: '#F97316',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  orangeCtaText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  quoteCard: {
    borderRadius: 16,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    padding: 20,
    gap: 10,
  },
  quoteMarks: { fontSize: 36, color: '#F59E0B', lineHeight: 36, fontWeight: '900' },
  quoteBody: { fontSize: 15, lineHeight: 23, color: '#1F2937', fontWeight: '600' },
  quoteAuthor: { fontSize: 13, fontWeight: '800', color: '#92400E' },
  quoteTagPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  quoteTagText: { fontSize: 12, fontWeight: '700', color: '#B45309' },
  orangeFullBtn: {
    backgroundColor: '#F97316',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  orangeFullBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  numGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  numPill: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numPillActive: { backgroundColor: '#F97316' },
  numPillText: { fontSize: 16, fontWeight: '800', color: '#111827' },
  numTitle: { fontSize: 18, fontWeight: '900', color: '#EA580C' },
});
