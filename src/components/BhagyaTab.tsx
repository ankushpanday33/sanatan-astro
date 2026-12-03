import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ASTROLOGERS } from '../data/mockData';
import { colors, radii, typography } from '../theme/tokens';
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
    tag: 'Aaj ka mantra: Om Namah Shivaya',
  },
  {
    quote:
      'Do not fear a slow phase. Shani tests the foundation before he lets you build on it.',
    author: 'Vedic Jyotish',
    tag: 'Focus: gratitude and discipline',
  },
  {
    quote:
      'A calm mind is the truest remedy; clarity arrives once the worry settles.',
    author: 'Bhagavad Gita',
    tag: 'Remedy: 5 minutes of pranayama at sunset',
  },
];

const BLOGS = [
  {
    id: 'b1',
    kicker: 'Weekly',
    title: 'Moon sign horoscope for 29 Nov to 5 Dec',
    author: 'Rishika',
    date: '28 Nov 2026',
    summary:
      'Chandra moves through Leo and Virgo this week. Expect clearer money decisions, a creative push, and softer conversations at home.',
  },
  {
    id: 'b2',
    kicker: 'Transit',
    title: 'Guru turns direct: 4 rashis set for career growth',
    author: 'Acharya Dev',
    date: '30 Nov 2026',
    summary:
      'As Jupiter gains strength, Mesh, Simha, Dhanu and Meen natives feel fresh momentum in promotions and higher studies.',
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
          title="Aaj ka vichar"
          onBack={() => setSection('overview')}
          shareMessage={`"${q.quote}" (${q.author})`}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, gap: 16 }}
        >
          <PromptBanner onNavigateHome={onNavigateHome} initialIndex={0} />
          <View style={styles.quoteCard}>
            <Text style={styles.quoteMarks}>“</Text>
            <Text style={styles.quoteBody}>{q.quote}</Text>
            <Text style={styles.quoteAuthor}>{q.author}</Text>
            <View style={styles.rule} />
            <Text style={styles.quoteTag}>{q.tag}</Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              setQuoteIdx((prev) => (prev + 1) % DAILY_QUOTES.length)
            }
            style={styles.secondaryBtn}
          >
            <Text style={styles.secondaryBtnText}>Ek aur vichar</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (section === 'numerology') {
    const meanings: Record<number, { planet: string; text: string }> = {
      1: { planet: 'Surya (Sun)', text: 'A born leader: independent, creative and ambitious.' },
      2: { planet: 'Chandra (Moon)', text: 'Intuitive, diplomatic, gentle and deeply empathetic.' },
      3: { planet: 'Guru (Jupiter)', text: 'Wise, hopeful, expressive and blessed with growth.' },
      4: { planet: 'Rahu', text: 'Practical, disciplined, analytical and an unconventional thinker.' },
      5: { planet: 'Budh (Mercury)', text: 'Versatile, talkative, quick-witted and adaptable.' },
      6: { planet: 'Shukra (Venus)', text: 'Harmonious, artistic, loving and drawn to beautiful things.' },
      7: { planet: 'Ketu', text: 'A spiritual seeker: philosophical, observant and research-minded.' },
      8: { planet: 'Shani (Saturn)', text: 'Resilient, patient and a karmic achiever.' },
      9: { planet: 'Mangal (Mars)', text: 'Courageous, energetic, protective and generous.' },
    };
    const m = meanings[lifePathNum];
    return (
      <View style={styles.container}>
        <BhagyaHeader
          title="Numerology"
          onBack={() => setSection('overview')}
          shareMessage={`My Mulank is ${lifePathNum}, ruled by ${m.planet}. ${m.text}`}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, gap: 16 }}
        >
          <View style={{ gap: 2 }}>
            <Text style={styles.eyebrow}>Mulank</Text>
            <Text style={styles.heading}>Pick your life path number</Text>
          </View>
          <View style={styles.numGrid}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
              const active = n === lifePathNum;
              return (
                <TouchableOpacity
                  key={n}
                  onPress={() => setLifePathNum(n)}
                  style={[styles.numCell, active && styles.numCellActive]}
                >
                  <Text style={[styles.numCellText, active && { color: colors.inkInverse }]}>
                    {n}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.quoteCard}>
            <Text style={styles.eyebrow}>Ruled by {m.planet}</Text>
            <Text style={styles.numTitle}>Number {lifePathNum}</Text>
            <Text style={styles.quoteBody}>{m.text}</Text>
          </View>
          <TouchableOpacity onPress={onNavigateHome} style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>
              Get your full name and birth number reading
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  const dailyRows: { id: BhagyaRoute; label: string; note: string; icon: AppIconName }[] = [
    { id: 'panchang', label: 'Panchang', note: 'Tithi, nakshatra and shubh muhurat', icon: 'calendar' },
    { id: 'tarot', label: 'Daily Tarot', note: 'Pull one card, free every day', icon: 'eye' },
    { id: 'quotes', label: 'Aaj ka vichar', note: 'A line from the shastras', icon: 'book' },
  ];

  const knowMoreTiles: { id: BhagyaRoute; label: string; note: string; isNew?: boolean }[] = [
    { id: 'kundli', label: 'Kundli', note: 'Your full birth chart' },
    { id: 'matchmaking', label: 'Match Making', note: '36 guna milan' },
    { id: 'love', label: 'Love', note: 'Rashi compatibility' },
    { id: 'vaastu', label: 'Vaastu Compass', note: 'Check your home degrees', isNew: true },
    { id: 'numerology', label: 'Numerology', note: 'Mulank and bhagyank' },
    { id: 'festivals', label: 'Festivals 2026', note: 'Vrat, tyohar, dates' },
  ];

  const activeBlog = BLOGS.find((b) => b.id === selectedBlogId) ?? null;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 16, gap: 24, paddingBottom: 32 }}
    >
      <PromptBanner onNavigateHome={onNavigateHome} initialIndex={0} />

      {/* Today */}
      <View style={{ gap: 12 }}>
        <View style={{ gap: 2 }}>
          <Text style={styles.eyebrow}>Aaj ke liye</Text>
          <Text style={styles.heading}>Your day, read for you</Text>
        </View>

        <TouchableOpacity
          onPress={() => setSection('vedic')}
          style={styles.featureCard}
          activeOpacity={0.85}
        >
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>Aaj ka Rashifal</Text>
            <AppIcon name="sun" size={24} color={colors.gold} strokeWidth={1.4} />
          </View>
          <Text style={styles.featureTitle}>
            What the planets have in mind for you today
          </Text>
          <Text style={styles.featureBody}>
            Love, career, health and money, written for your rashi by our jyotish team.
          </Text>
          <Text style={styles.textLink}>Padhiye →</Text>
        </TouchableOpacity>

        <View style={styles.listCard}>
          {dailyRows.map((row, i) => (
            <TouchableOpacity
              key={row.id}
              onPress={() => setSection(row.id)}
              style={[styles.listRow, i > 0 && styles.listRowDivider]}
            >
              <AppIcon name={row.icon} size={20} color={colors.gold} strokeWidth={1.4} />
              <View style={{ flex: 1, gap: 1 }}>
                <Text style={styles.listLabel}>{row.label}</Text>
                <Text style={styles.listNote}>{row.note}</Text>
              </View>
              <AppIcon name="chevronRight" size={16} color={colors.inkMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Know more about you */}
      <View style={{ gap: 12 }}>
        <View style={{ gap: 2 }}>
          <Text style={styles.eyebrow}>Apne baare mein</Text>
          <Text style={styles.heading}>Go a little deeper</Text>
        </View>
        <View style={styles.tileGrid}>
          {knowMoreTiles.map((t) => (
            <TouchableOpacity
              key={t.id}
              onPress={() => setSection(t.id)}
              style={styles.tile}
            >
              {t.isNew ? <Text style={styles.newTag}>New</Text> : null}
              <Text style={styles.tileLabel}>{t.label}</Text>
              <Text style={styles.tileNote}>{t.note}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Blogs */}
      <View style={{ gap: 12 }}>
        <View style={styles.rowBetween}>
          <View style={{ gap: 2 }}>
            <Text style={styles.eyebrow}>From our acharyas</Text>
            <Text style={styles.heading}>Reading corner</Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              setSelectedBlogId((prev) => (prev ? null : BLOGS[0].id))
            }
          >
            <Text style={styles.textLink}>{activeBlog ? 'Hide' : 'View all'}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12 }}
        >
          {BLOGS.map((blog) => {
            const open = blog.id === selectedBlogId;
            return (
              <TouchableOpacity
                key={blog.id}
                onPress={() =>
                  setSelectedBlogId((prev) => (prev === blog.id ? null : blog.id))
                }
                style={[styles.blogCard, open && { borderColor: colors.primaryBorder }]}
              >
                <Text style={styles.blogKicker}>{blog.kicker}</Text>
                <Text style={styles.blogTitle} numberOfLines={3}>
                  {blog.title}
                </Text>
                <Text style={styles.blogMeta}>
                  {blog.author} · {blog.date}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        {activeBlog && (
          <View style={styles.blogReader}>
            <Text style={styles.blogReaderTitle}>{activeBlog.title}</Text>
            <Text style={styles.blogReaderBody}>{activeBlog.summary}</Text>
          </View>
        )}
      </View>

      {/* Recommended astrologers */}
      <View style={{ gap: 12 }}>
        <Text style={styles.heading}>Acharyas you may like</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10 }}
        >
          {ASTROLOGERS.slice(0, 4).map((astro) => (
            <TouchableOpacity
              key={astro.id}
              onPress={onNavigateHome}
              style={styles.astroCard}
            >
              <AvatarBadge name={astro.name} size={52} />
              <Text style={styles.astroName} numberOfLines={1}>
                {astro.name}
              </Text>
              <Text style={styles.astroMeta}>
                ★ {astro.rating}  ·  ₹{astro.pricePerMin}/min
              </Text>
              <Text style={styles.textLink}>Baat karein</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Closing consult card */}
      <View style={styles.consultCard}>
        <Text style={styles.consultTitle}>Kuch poochna hai?</Text>
        <Text style={styles.consultBody}>
          Our acharyas are online now. The first few minutes are on us.
        </Text>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 4 }}>
          <TouchableOpacity onPress={onNavigateHome} style={[styles.primaryBtn, { flex: 1 }]}>
            <Text style={styles.primaryBtnText}>Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onNavigateHome} style={[styles.secondaryBtn, { flex: 1 }]}>
            <Text style={styles.secondaryBtnText}>Call</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  heading: { ...typography.h2, color: colors.ink },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textLink: { fontSize: 13, fontWeight: '600', color: colors.primary },
  rule: { height: 1, backgroundColor: colors.border, marginVertical: 2 },

  featureCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    padding: 18,
    gap: 8,
  },
  featureTitle: { ...typography.h1, color: colors.ink },
  featureBody: { ...typography.body, color: colors.inkSecondary },

  listCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
  },
  listRowDivider: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  listLabel: { fontSize: 14.5, fontWeight: '600', color: colors.ink },
  listNote: { fontSize: 12, color: colors.inkMuted },

  tileGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: {
    width: '48.4%',
    minHeight: 84,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    gap: 3,
    justifyContent: 'flex-end',
  },
  newTag: { ...typography.eyebrow, fontSize: 9.5, color: colors.danger, marginBottom: 2 },
  tileLabel: { fontFamily: typography.h2.fontFamily, fontSize: 16, fontWeight: '600', color: colors.ink },
  tileNote: { fontSize: 12, color: colors.inkMuted },

  blogCard: {
    width: 220,
    minHeight: 132,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 14,
    gap: 6,
  },
  blogKicker: { ...typography.eyebrow, color: colors.primary },
  blogTitle: { fontFamily: typography.h2.fontFamily, fontSize: 16, fontWeight: '600', lineHeight: 21, color: colors.ink, flex: 1 },
  blogMeta: { fontSize: 11.5, color: colors.inkMuted },
  blogReader: {
    borderLeftWidth: 2,
    borderLeftColor: colors.gold,
    paddingLeft: 12,
    paddingVertical: 2,
    gap: 4,
  },
  blogReaderTitle: { fontSize: 14, fontWeight: '600', color: colors.ink },
  blogReaderBody: { ...typography.body, color: colors.inkSecondary },

  astroCard: {
    width: 132,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface,
  },
  astroName: { fontSize: 13, fontWeight: '600', color: colors.ink, marginTop: 4 },
  astroMeta: { fontSize: 11.5, color: colors.inkMuted },

  consultCard: {
    backgroundColor: colors.goldSoft,
    borderRadius: radii.lg,
    padding: 18,
    gap: 6,
  },
  consultTitle: { ...typography.h1, color: colors.ink },
  consultBody: { ...typography.body, color: colors.inkSecondary },

  primaryBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.sm,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  primaryBtnText: { color: colors.inkInverse, fontSize: 14, fontWeight: '600' },
  secondaryBtn: {
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.ink,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  secondaryBtnText: { color: colors.ink, fontSize: 14, fontWeight: '600' },

  quoteCard: {
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    gap: 10,
  },
  quoteMarks: { fontFamily: typography.h1.fontFamily, fontSize: 48, color: colors.gold, lineHeight: 48 },
  quoteBody: { fontFamily: typography.h1.fontFamily, fontSize: 18, lineHeight: 27, color: colors.ink },
  quoteAuthor: { fontSize: 13, fontWeight: '600', color: colors.inkSecondary },
  quoteTag: { fontSize: 12.5, color: colors.gold, fontWeight: '500' },

  numGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  numCell: {
    width: 46,
    height: 46,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numCellActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  numCellText: { fontFamily: typography.h1.fontFamily, fontSize: 18, fontWeight: '600', color: colors.ink },
  numTitle: { ...typography.display, color: colors.ink },
});
