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
import { colors } from '../theme/tokens';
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
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Name*</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter full name"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Date of Birth*</Text>
            <TextInput
              value={dob}
              onChangeText={setDob}
              placeholder="DD MMM YYYY"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Time of Birth*</Text>
            <TextInput
              value={tob}
              onChangeText={setTob}
              placeholder="HH:MM AM/PM"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Place of Birth*</Text>
            <TextInput
              value={place}
              onChangeText={setPlace}
              placeholder="City, State, Country"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
          </View>
        </ScrollView>
        <View style={styles.stickyFooter}>
          <TouchableOpacity onPress={handleCreate} style={styles.orangeFooterBtn}>
            <Text style={styles.orangeFooterText}>GENERATE KUNDLI</Text>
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
          <Text style={styles.recentTitle}>Recently Opened</Text>
          {profiles.length === 0 ? (
            <EmptyState
              icon="sun"
              title="No saved Kundlis"
              description="Generate a Janam Kundli to view Manglik, Kalsarpa, Sadesati, and Dasha insights."
              actionLabel="Generate Kundli"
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
                  <AppIcon name="trash" size={16} color="#9CA3AF" />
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
            <Text style={styles.orangeFooterText}>GENERATE NEW KUNDLI</Text>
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
        shareMessage={`Kundli Report for ${activeProfile.name} (${activeProfile.dob} ${activeProfile.time}, ${activeProfile.place}) — Lagna: ${activeProfile.lagna}, Moon Sign: ${activeProfile.rashi}`}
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
          <View style={{ gap: 12 }}>
            <Text style={styles.analysisHeading}>Manglik Analysis</Text>
            <View style={styles.doshaCard}>
              <View style={styles.doshaTopRow}>
                <View
                  style={[
                    styles.statusCircle,
                    activeProfile.manglik && styles.statusCircleWarn,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusCircleText,
                      activeProfile.manglik && { color: '#B45309' },
                    ]}
                  >
                    {activeProfile.manglik ? 'Yes' : 'No'}
                  </Text>
                </View>
                <Text style={styles.doshaLead}>
                  {activeProfile.manglik
                    ? 'Mild Manglik Yoga is present in the natal chart.'
                    : 'You are not Manglik. In the birth chart, Mangal is placed in Sixth house from Lagna, while in the Moon chart Mangal is placed in Fifth house.'}
                </Text>
              </View>
              <Text style={styles.doshaSub}>
                {activeProfile.manglik
                  ? 'Mars placement indicates strong drive; simple Vedic remedies and matching consultation balance marital harmony.'
                  : 'Your Kundli does not indicate Manglik Dosha. For comprehensive matchmaking analysis, consult our expert astrologers.'}
              </Text>
            </View>

            <Text style={styles.analysisHeading}>Kalsarpa Analysis</Text>
            <View style={styles.doshaCard}>
              <View style={styles.doshaTopRow}>
                <View style={styles.statusCircle}>
                  <Text style={styles.statusCircleText}>No</Text>
                </View>
                <Text style={styles.doshaLead}>
                  Kalsarpa dosha is not detected in your horoscope.
                </Text>
              </View>
            </View>

            <Text style={styles.analysisHeading}>Sadesati Analysis</Text>
            <View style={styles.doshaCard}>
              <View style={styles.doshaTopRow}>
                <View style={styles.statusCircle}>
                  <Text style={styles.statusCircleText}>No</Text>
                </View>
                <Text style={styles.doshaLead}>
                  No, currently you are not undergoing Sadhesati.
                </Text>
              </View>
            </View>

            <View style={styles.insightBox}>
              <Text style={styles.insightTitle}>Family Life & Career</Text>
              <Text style={styles.insightBody}>
                With {activeProfile.lagna} ascendant and {activeProfile.rashi}{' '}
                Moon sign ({activeProfile.nakshatra} Nakshatra), you possess
                natural resilience and analytical depth. Calm communication
                strengthens family bonds while steady persistence brings
                leadership growth in career.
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
              <Text style={styles.chartTitle}>Lagna (D-1) House Positions</Text>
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
            Have doubts regarding your Kundli ?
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
                <Text style={styles.astroRate}>₹{astro.pricePerMin}/min</Text>
                <View style={styles.astroActions}>
                  <View style={styles.astroIconBtn}>
                    <AppIcon name="phone" size={16} color="#EA580C" />
                  </View>
                  <View style={styles.astroIconBtn}>
                    <AppIcon name="chat" size={16} color="#EA580C" />
                  </View>
                </View>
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
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  recentTitle: { fontSize: 15, fontWeight: '800', color: '#111827' },
  emptyBox: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
  },
  emptyText: { fontSize: 13, color: '#6B7280', textAlign: 'center' },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  profileName: { fontSize: 15, fontWeight: '800', color: '#111827' },
  profileMeta: { fontSize: 12, color: '#6B7280' },
  stickyFooter: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
  },
  orangeFooterBtn: {
    backgroundColor: '#F97316',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  orangeFooterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  fieldGroup: { gap: 6 },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: '#374151' },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  tabRow: { gap: 18, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  tabBtn: { paddingVertical: 10, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabBtnActive: { borderBottomColor: '#F97316' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#6B7280' },
  tabTextActive: { color: '#EA580C', fontWeight: '800' },
  analysisHeading: { fontSize: 15, fontWeight: '800', color: '#111827' },
  doshaCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    gap: 10,
    backgroundColor: '#FFFFFF',
  },
  doshaTopRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  statusCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#86EFAC',
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusCircleWarn: {
    borderColor: '#FCD34D',
    backgroundColor: '#FFFBEB',
  },
  statusCircleText: { fontSize: 13, fontWeight: '800', color: '#15803D' },
  doshaLead: { flex: 1, fontSize: 13, fontWeight: '600', color: '#111827', lineHeight: 19 },
  doshaSub: { fontSize: 12.5, color: '#6B7280', lineHeight: 18 },
  insightBox: {
    borderRadius: 12,
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FEF3C7',
    padding: 14,
    gap: 6,
  },
  insightTitle: { fontSize: 14, fontWeight: '800', color: '#92400E' },
  insightBody: { fontSize: 13, color: '#374151', lineHeight: 19 },
  tableBox: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    gap: 12,
  },
  kvRowBorder: { borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  kvKey: { fontSize: 13, fontWeight: '600', color: '#6B7280' },
  kvVal: { fontSize: 13, fontWeight: '700', color: '#111827', textAlign: 'right', flex: 1 },
  chartCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FDBA74',
    backgroundColor: '#FFF7ED',
    padding: 14,
    gap: 12,
  },
  chartTitle: { fontSize: 14, fontWeight: '800', color: '#9A3412' },
  houseGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  houseCell: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#FED7AA',
    gap: 2,
  },
  houseNum: { fontSize: 11, fontWeight: '700', color: '#EA580C' },
  housePlanets: { fontSize: 13, fontWeight: '700', color: '#111827' },
  astroCard: {
    width: 122,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 10,
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF',
  },
  astroAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F3F4F6' },
  astroName: { fontSize: 12, fontWeight: '700', color: '#111827' },
  astroRate: { fontSize: 11, fontWeight: '600', color: '#6B7280' },
  astroActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  astroIconBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FDBA74',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
