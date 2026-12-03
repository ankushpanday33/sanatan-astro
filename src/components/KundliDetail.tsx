import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ASTROLOGERS } from '../data/mockData';
import { colors, radii, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';
import { EmptyState } from './ui';
import {
  BhagyaHeader,
  BhagyaRoute,
  ExploreMoreStrip,
  PromptBanner,
} from './BhagyaShared';

interface KundliProfile {
  id: string;
  name: string;
  place: string;
  dob: string;
  time: string;
  lagna: string;
  rashi: string;
  nakshatra: string;
  manglik: boolean;
}

const INITIAL_PROFILES: KundliProfile[] = [
  {
    id: 'k1',
    name: 'Akshay Kumar',
    place: 'Delhi, Delhi, India',
    dob: 'Sat, Jan 1, 2000',
    time: '12:00 AM',
    lagna: 'Virgo (Kanya)',
    rashi: 'Libra (Tula)',
    nakshatra: 'Swati',
    manglik: false,
  },
];

type KundliStep = 'list' | 'form' | 'report';
type KundliTab = 'Summary' | 'Basics' | 'Charts' | 'Dasha' | 'KP';

interface KundliDetailProps {
  onBack: () => void;
  onNavigateHome?: () => void;
  onSelectExplore: (route: BhagyaRoute) => void;
}

export const KundliDetail: React.FC<KundliDetailProps> = ({
  onBack,
  onNavigateHome,
  onSelectExplore,
}) => {
  const [profiles, setProfiles] = useState<KundliProfile[]>(INITIAL_PROFILES);
  const [step, setStep] = useState<KundliStep>('list');
  const [activeProfile, setActiveProfile] = useState<KundliProfile>(
    INITIAL_PROFILES[0]
  );
  const [activeTab, setActiveTab] = useState<KundliTab>('Summary');

  const [name, setName] = useState('');
  const [dob, setDob] = useState('15 Aug 1998');
  const [tob, setTob] = useState('07:30 AM');
  const [place, setPlace] = useState('Delhi, India');

  const handleCreate = () => {
    const cleanName = name.trim() || 'Guest Native';
    const created: KundliProfile = {
      id: `k-${Date.now()}`,
      name: cleanName,
      place: place.trim() || 'Delhi, India',
      dob: dob.trim() || '15 Aug 1998',
      time: tob.trim() || '07:30 AM',
      lagna: 'Leo (Simha)',
      rashi: 'Taurus (Vrishabha)',
      nakshatra: 'Rohini',
      manglik: cleanName.length % 2 === 1,
    };
    setProfiles((prev) => [created, ...prev]);
    setActiveProfile(created);
    setActiveTab('Summary');
    setStep('report');
    setName('');
  };

  if (step === 'form') {
    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <BhagyaHeader title="New Kundli" onBack={() => setStep('list')} />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 32 }}
        >
          <View style={{ gap: 4, marginBottom: 4 }}>
            <Text style={styles.eyebrow}>Janam Kundli</Text>
            <Text style={styles.formTitle}>Tell us when and where you were born</Text>
            <Text style={styles.formNote}>
              The exact time matters. If you are unsure, the time from your birth certificate is a good start.
            </Text>
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Name*</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter full name"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Date of Birth*</Text>
            <TextInput
              value={dob}
              onChangeText={setDob}
              placeholder="DD MMM YYYY"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Time of Birth*</Text>
            <TextInput
              value={tob}
              onChangeText={setTob}
              placeholder="HH:MM AM/PM"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Place of Birth*</Text>
            <TextInput
              value={place}
              onChangeText={setPlace}
              placeholder="City, State, Country"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
        </ScrollView>
        <View style={styles.stickyFooter}>
          <TouchableOpacity onPress={handleCreate} style={styles.orangeFooterBtn}>
            <Text style={styles.orangeFooterText}>Make my Kundli</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (step === 'list') {
    return (
      <View style={styles.container}>
        <BhagyaHeader title="Kundli" onBack={onBack} />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 32 }}
        >
          <Text style={styles.recentTitle}>Your saved Kundlis</Text>
          {profiles.length === 0 ? (
            <EmptyState
              icon="sun"
              title="No Kundli saved yet"
              description="Make a Janam Kundli to see Manglik, Kalsarpa, Sadesati and your Dasha periods."
              actionLabel="Make a Kundli"
              onAction={() => setStep('form')}
            />
          ) : (
            profiles.map((p) => (
              <TouchableOpacity
                key={p.id}
                onPress={() => {
                  setActiveProfile(p);
                  setActiveTab('Summary');
                  setStep('report');
                }}
                style={styles.profileCard}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.profileName}>{p.name}</Text>
                  <Text style={styles.profileMeta}>{p.place}</Text>
                  <Text style={styles.profileMeta}>
                    {p.dob} {p.time}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() =>
                    setProfiles((prev) => prev.filter((item) => item.id !== p.id))
                  }
                  hitSlop={10}
                >
                  <AppIcon name="trash" size={16} color={colors.inkMuted} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
        <View style={styles.stickyFooter}>
          <TouchableOpacity
            onPress={() => setStep('form')}
            style={styles.orangeFooterBtn}
          >
            <Text style={styles.orangeFooterText}>Make a new Kundli</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const tabs: KundliTab[] = ['Summary', 'Basics', 'Charts', 'Dasha', 'KP'];

  return (
    <View style={styles.container}>
      <BhagyaHeader
        title="Kundli"
        onBack={() => setStep('list')}
        shareMessage={`Kundli Report for ${activeProfile.name} (${activeProfile.dob} ${activeProfile.time}, ${activeProfile.place}). Lagna: ${activeProfile.lagna}, Moon Sign: ${activeProfile.rashi}`}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}
      >
        <PromptBanner onNavigateHome={onNavigateHome} initialIndex={0} />

        {/* Sub-tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabRow}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tabBtn, active && styles.tabBtnActive]}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {activeTab === 'Summary' && (
          <View style={{ gap: 16 }}>
          <View style={styles.page}>
            <Text style={styles.eyebrow}>{activeProfile.name}</Text>
            <Text style={styles.pageTitle}>Dosha at a glance</Text>
            {[
              {
                title: 'Manglik',
                present: activeProfile.manglik,
                lead: activeProfile.manglik
                  ? 'A mild Manglik yoga shows up in your chart.'
                  : 'You are not Manglik. Mangal sits in the 6th house from Lagna and the 5th from Chandra.',
                sub: activeProfile.manglik
                  ? 'Mangal gives you strong drive. A few simple remedies and careful matching keep married life balanced.'
                  : 'Nothing to worry about here. For a full matching, our acharyas can go through both charts with you.',
              },
              {
                title: 'Kalsarpa',
                present: false,
                lead: 'No Kalsarpa dosha in your chart.',
                sub: '',
              },
              {
                title: 'Sadesati',
                present: false,
                lead: 'Shani ki Sadesati is not running for you right now.',
                sub: '',
              },
            ].map((d, i) => (
              <View key={d.title} style={[styles.doshaRow, i > 0 && styles.kvRowBorder]}>
                <View style={styles.rowBetween}>
                  <Text style={styles.doshaTitle}>{d.title}</Text>
                  <Text
                    style={[
                      styles.statusText,
                      { color: d.present ? colors.gold : colors.success },
                    ]}
                  >
                    {d.present ? 'Present' : 'Not present'}
                  </Text>
                </View>
                <Text style={styles.doshaLead}>{d.lead}</Text>
                {d.sub ? <Text style={styles.doshaSub}>{d.sub}</Text> : null}
              </View>
            ))}
          </View>
          <View style={styles.insightBox}>
            <Text style={styles.insightTitle}>Family life and career</Text>
            <Text style={styles.insightBody}>
              With a {activeProfile.lagna} Lagna and Chandra in{' '}
              {activeProfile.rashi} ({activeProfile.nakshatra} nakshatra), you
              bounce back well and think things through. Speaking calmly keeps
              the family close, and steady effort slowly builds you into a
              leader at work.
            </Text>
          </View>
          </View>
        )}

        {activeTab === 'Basics' && (
          <View style={styles.tableBox}>
            {[
              ['Name', activeProfile.name],
              ['Birth Date', activeProfile.dob],
              ['Birth Time', activeProfile.time],
              ['Birth Place', activeProfile.place],
              ['Ascendant (Lagna)', activeProfile.lagna],
              ['Moon Sign (Rashi)', activeProfile.rashi],
              ['Nakshatra', activeProfile.nakshatra],
              ['Ayanamsha', 'Lahiri (23° 51′ 14″)'],
            ].map(([k, v], i) => (
              <View
                key={k}
                style={[styles.kvRow, i > 0 && styles.kvRowBorder]}
              >
                <Text style={styles.kvKey}>{k}</Text>
                <Text style={styles.kvVal}>{v}</Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === 'Charts' && (
          <View style={{ gap: 12 }}>
            <View style={styles.chartCard}>
              <Text style={styles.eyebrow}>Lagna chart (D-1)</Text>
              <Text style={styles.chartTitle}>Where your planets sit</Text>
              <View style={styles.houseGrid}>
                {[
                  { h: '1st (Lagna)', p: 'Sun, Mercury' },
                  { h: '2nd House', p: 'Venus' },
                  { h: '5th House', p: 'Jupiter (R)' },
                  { h: '6th House', p: 'Mars' },
                  { h: '7th House', p: 'Saturn' },
                  { h: '10th House', p: 'Moon, Rahu' },
                ].map((item) => (
                  <View key={item.h} style={styles.houseCell}>
                    <Text style={styles.houseNum}>{item.h}</Text>
                    <Text style={styles.housePlanets}>{item.p}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {activeTab === 'Dasha' && (
          <View style={styles.tableBox}>
            {[
              ['Jupiter Mahadasha', '2019 – 2035 (Active)'],
              ['Saturn Mahadasha', '2035 – 2054'],
              ['Mercury Mahadasha', '2054 – 2071'],
              ['Ketu Mahadasha', '2071 – 2078'],
            ].map(([k, v], i) => (
              <View
                key={k}
                style={[styles.kvRow, i > 0 && styles.kvRowBorder]}
              >
                <Text style={styles.kvKey}>{k}</Text>
                <Text style={styles.kvVal}>{v}</Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === 'KP' && (
          <View style={styles.tableBox}>
            {[
              ['1st Cusp Sub Lord', 'Mercury (Significator: 1, 4, 10)'],
              ['7th Cusp Sub Lord', 'Venus (Significator: 2, 7, 11)'],
              ['10th Cusp Sub Lord', 'Jupiter (Significator: 5, 9, 10)'],
              ['11th Cusp Sub Lord', 'Moon (Significator: 6, 11)'],
            ].map(([k, v], i) => (
              <View
                key={k}
                style={[styles.kvRow, i > 0 && styles.kvRowBorder]}
              >
                <Text style={styles.kvKey}>{k}</Text>
                <Text style={styles.kvVal}>{v}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Have doubts regarding your Kundli? */}
        <View style={{ gap: 10 }}>
          <Text style={styles.analysisHeading}>
            Kundli dekh ke sawaal aaye?
          </Text>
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
                <AvatarBadge name={astro.name} size={48} />
                <Text style={styles.astroName} numberOfLines={1}>
                  {astro.name}
                </Text>
                <Text style={styles.astroRate}>
                  ★ {astro.rating}  ·  ₹{astro.pricePerMin}/min
                </Text>
                <Text style={styles.textLink}>Baat karein</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ExploreMoreStrip current="kundli" onSelect={onSelectExplore} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  textLink: { fontSize: 12.5, fontWeight: '600', color: colors.primary, marginTop: 2 },
  recentTitle: { ...typography.h2, color: colors.ink },
  formTitle: { ...typography.h1, color: colors.ink },
  formNote: { ...typography.caption, color: colors.inkMuted },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  profileName: { fontFamily: typography.h2.fontFamily, fontSize: 17, fontWeight: '600', color: colors.ink },
  profileMeta: { fontSize: 12.5, color: colors.inkMuted },
  stickyFooter: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
    backgroundColor: colors.surface,
  },
  orangeFooterBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.sm,
    paddingVertical: 14,
    alignItems: 'center',
  },
  orangeFooterText: {
    color: colors.inkInverse,
    fontSize: 15,
    fontWeight: '600',
  },
  fieldGroup: { gap: 6 },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: colors.inkSecondary },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 15,
    color: colors.ink,
    backgroundColor: colors.surface,
  },
  tabRow: { gap: 20, borderBottomWidth: 1, borderBottomColor: colors.border },
  tabBtn: { paddingVertical: 10, borderBottomWidth: 2, borderBottomColor: 'transparent', marginBottom: -1 },
  tabBtnActive: { borderBottomColor: colors.primary },
  tabText: { fontSize: 14, fontWeight: '500', color: colors.inkMuted },
  tabTextActive: { color: colors.ink, fontWeight: '600' },
  analysisHeading: { ...typography.h2, color: colors.ink },
  page: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 2,
  },
  pageTitle: { ...typography.h1, color: colors.ink, marginBottom: 6 },
  doshaRow: { paddingVertical: 12, gap: 4 },
  doshaTitle: { fontFamily: typography.h2.fontFamily, fontSize: 16, fontWeight: '600', color: colors.ink },
  statusText: { ...typography.eyebrow, fontSize: 10 },
  doshaLead: { fontSize: 14.5, color: colors.ink, lineHeight: 22 },
  doshaSub: { fontSize: 13.5, color: colors.inkSecondary, lineHeight: 21 },
  insightBox: {
    borderLeftWidth: 2,
    borderLeftColor: colors.gold,
    paddingLeft: 14,
    paddingVertical: 4,
    gap: 6,
  },
  insightTitle: { fontFamily: typography.h2.fontFamily, fontSize: 17, fontWeight: '600', color: colors.ink },
  insightBody: { fontSize: 14.5, color: colors.inkSecondary, lineHeight: 23 },
  tableBox: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 12,
  },
  kvRowBorder: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  kvKey: { fontSize: 13, color: colors.inkMuted },
  kvVal: { fontSize: 13.5, fontWeight: '600', color: colors.ink, textAlign: 'right', flex: 1 },
  chartCard: {
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 16,
    gap: 6,
  },
  chartTitle: { ...typography.h2, color: colors.ink, marginBottom: 6 },
  houseGrid: { flexDirection: 'row', flexWrap: 'wrap', borderTopWidth: 1, borderLeftWidth: 1, borderColor: colors.border },
  houseCell: {
    width: '50%',
    padding: 12,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    gap: 2,
  },
  houseNum: { ...typography.eyebrow, fontSize: 9.5, color: colors.primary },
  housePlanets: { fontFamily: typography.h2.fontFamily, fontSize: 15, fontWeight: '600', color: colors.ink },
  astroCard: {
    width: 128,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.surface,
  },
  astroName: { fontSize: 12.5, fontWeight: '600', color: colors.ink, marginTop: 4 },
  astroRate: { fontSize: 11.5, color: colors.inkMuted },
});

