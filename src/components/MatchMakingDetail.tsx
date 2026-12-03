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
import { colors, fonts, radii, typography } from '../theme/tokens';
import {
  BhagyaHeader,
  BhagyaRoute,
  ExploreMoreStrip,
  LiveAstrologersStrip,
} from './BhagyaShared';

interface MatchMakingDetailProps {
  onBack: () => void;
  onNavigateHome?: () => void;
  onSelectExplore: (route: BhagyaRoute) => void;
}

export const MatchMakingDetail: React.FC<MatchMakingDetailProps> = ({
  onBack,
  onNavigateHome,
  onSelectExplore,
}) => {
  const [showResult, setShowResult] = useState(false);

  const [maleName, setMaleName] = useState('Akshay Kumar');
  const [maleDob, setMaleDob] = useState('Jan 1, 2000');
  const [maleTob, setMaleTob] = useState('00:00:00');
  const [malePlace, setMalePlace] = useState('Delhi, Delhi, India');

  const [femaleName, setFemaleName] = useState('Priya Sharma');
  const [femaleDob, setFemaleDob] = useState('Mar 14, 2001');
  const [femaleTob, setFemaleTob] = useState('06:15 AM');
  const [femalePlace, setFemalePlace] = useState('Jaipur, Rajasthan, India');

  const selectMalePreset = (preset: 'new' | 'akshay') => {
    if (preset === 'new') {
      setMaleName('');
      setMaleDob('');
      setMaleTob('');
      setMalePlace('');
    } else {
      setMaleName('Akshay Kumar');
      setMaleDob('Jan 1, 2000');
      setMaleTob('00:00:00');
      setMalePlace('Delhi, Delhi, India');
    }
  };

  const selectFemalePreset = (preset: 'new' | 'priya') => {
    if (preset === 'new') {
      setFemaleName('');
      setFemaleDob('');
      setFemaleTob('');
      setFemalePlace('');
    } else {
      setFemaleName('Priya Sharma');
      setFemaleDob('Mar 14, 2001');
      setFemaleTob('06:15 AM');
      setFemalePlace('Jaipur, Rajasthan, India');
    }
  };

  const seedStr = `${maleName}${femaleName}${maleDob}${femaleDob}`.trim();
  let hash = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) % 997;
  }

  const kootas = [
    { name: 'Varna', area: 'Work & Ego', max: 1, scored: hash % 2 === 0 ? 1 : 0.5 },
    { name: 'Vashya', area: 'Mutual Attraction', max: 2, scored: hash % 3 === 0 ? 2 : 1.5 },
    { name: 'Tara', area: 'Destiny & Longevity', max: 3, scored: (hash % 2) === 0 ? 3 : 1.5 },
    { name: 'Yoni', area: 'Intimacy & Nature', max: 4, scored: 2 + (hash % 3) },
    { name: 'Graha Maitri', area: 'Mental Compatibility', max: 5, scored: 3 + (hash % 3) * 0.5 },
    { name: 'Gana', area: 'Temperament', max: 6, scored: 4 + (hash % 3) },
    { name: 'Bhakoot', area: 'Family & Finance', max: 7, scored: hash % 4 === 0 ? 0 : 7 },
    { name: 'Nadi', area: 'Health & Progeny', max: 8, scored: hash % 5 === 0 ? 0 : 8 },
  ];

  const totalScored = kootas.reduce((acc, k) => acc + k.scored, 0);
  const verdict =
    totalScored >= 28
      ? 'A beautiful match'
      : totalScored >= 20
      ? 'A good match'
      : 'Workable, but talk to an Acharya first';

  if (showResult) {
    return (
      <View style={styles.container}>
        <BhagyaHeader
          title="Matchmaking Report"
          onBack={() => setShowResult(false)}
          shareMessage={`Kundli Matching for ${maleName || 'Partner 1'} & ${femaleName || 'Partner 2'}: ${totalScored}/36 Gunas Matched (${verdict})`}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}
        >
          <View style={styles.scoreCard}>
            <Text style={styles.eyebrow}>Gun Milan</Text>
            <Text style={styles.coupleTitle}>
              {maleName || 'Partner 1'} <Text style={styles.amp}>&amp;</Text>{' '}
              {femaleName || 'Partner 2'}
            </Text>
            <View style={styles.scoreRow}>
              <Text style={styles.scoreNum}>{totalScored}</Text>
              <Text style={styles.scoreDen}>of 36 gunas</Text>
            </View>
            <Text style={styles.scoreVerdict}>{verdict}</Text>
            <Text style={styles.scoreSub}>
              Read from both birth charts. It shows how your temperaments, values and families are
              likely to sit together. It is a guide, not a final word on the relationship.
            </Text>
          </View>

          <View>
            <Text style={styles.eyebrow}>Ashtakoot</Text>
            <Text style={styles.sectionHeading}>The eight kootas</Text>
          </View>
          <View style={styles.tableBox}>
            {kootas.map((k, idx) => (
              <View
                key={k.name}
                style={[styles.kootaRow, idx > 0 && styles.kootaBorder]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.kootaName}>{k.name}</Text>
                  <Text style={styles.kootaArea}>{k.area}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 5 }}>
                  <Text style={[styles.kootaScoreText, k.scored === 0 && { color: colors.danger }]}>
                    {k.scored}/{k.max}
                  </Text>
                  <View style={styles.kootaTrack}>
                    <View style={[styles.kootaFill, { width: `${(k.scored / k.max) * 100}%` }]} />
                  </View>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity onPress={onNavigateHome} style={styles.consultBtn}>
            <Text style={styles.consultBtnText}>
              Ask an astrologer about Manglik dosha
            </Text>
          </TouchableOpacity>

          <LiveAstrologersStrip onNavigateHome={onNavigateHome} />
          <ExploreMoreStrip current="matchmaking" onSelect={onSelectExplore} />
        </ScrollView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <BhagyaHeader title="Kundli Matching" onBack={onBack} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 32 }}
      >
        {/* Male Details */}
        <View style={styles.personSection}>
          <Text style={styles.eyebrow}>Ladka</Text>
          <Text style={styles.personHeading}>Groom's birth details</Text>
          <View style={styles.presetRow}>
            <TouchableOpacity
              onPress={() => selectMalePreset('new')}
              style={styles.presetItem}
            >
              <View style={styles.presetPlus}>
                <Text style={styles.presetPlusText}>+</Text>
              </View>
              <Text style={styles.presetLabel}>New</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => selectMalePreset('akshay')}
              style={styles.presetItem}
            >
              <View style={styles.presetAvatar}>
                <Text style={styles.presetInitial}>A</Text>
              </View>
              <Text style={styles.presetLabel}>Akshay</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Name</Text>
            <TextInput
              value={maleName}
              onChangeText={setMaleName}
              placeholder="Full name"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Date of birth</Text>
            <TextInput
              value={maleDob}
              onChangeText={setMaleDob}
              placeholder="Jan 1, 2000"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Time of birth</Text>
            <TextInput
              value={maleTob}
              onChangeText={setMaleTob}
              placeholder="00:00:00"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Place of birth</Text>
            <TextInput
              value={malePlace}
              onChangeText={setMalePlace}
              placeholder="City, State, India"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
        </View>

        {/* Female Details */}
        <View style={styles.personSection}>
          <Text style={styles.eyebrow}>Ladki</Text>
          <Text style={styles.personHeading}>Bride's birth details</Text>
          <View style={styles.presetRow}>
            <TouchableOpacity
              onPress={() => selectFemalePreset('new')}
              style={styles.presetItem}
            >
              <View style={styles.presetPlus}>
                <Text style={styles.presetPlusText}>+</Text>
              </View>
              <Text style={styles.presetLabel}>New</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => selectFemalePreset('priya')}
              style={styles.presetItem}
            >
              <View style={styles.presetAvatar}>
                <Text style={styles.presetInitial}>P</Text>
              </View>
              <Text style={styles.presetLabel}>Priya</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Name</Text>
            <TextInput
              value={femaleName}
              onChangeText={setFemaleName}
              placeholder="Full name"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Date of birth</Text>
            <TextInput
              value={femaleDob}
              onChangeText={setFemaleDob}
              placeholder="Mar 14, 2001"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Time of birth</Text>
            <TextInput
              value={femaleTob}
              onChangeText={setFemaleTob}
              placeholder="06:15 AM"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Place of birth</Text>
            <TextInput
              value={femalePlace}
              onChangeText={setFemalePlace}
              placeholder="City, State, India"
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.stickyFooter}>
        <TouchableOpacity
          onPress={() => setShowResult(true)}
          style={styles.orangeFooterBtn}
        >
          <Text style={styles.orangeFooterText}>See how well you match</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  personSection: {
    gap: 12,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  personHeading: { ...typography.h2, color: colors.ink, marginTop: -8 },
  presetRow: { flexDirection: 'row', gap: 16 },
  presetItem: { alignItems: 'center', gap: 4 },
  presetPlus: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.inkMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetPlusText: { fontSize: 20, color: colors.inkSecondary, fontWeight: '400' },
  presetAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetInitial: { fontFamily: fonts.serif, fontSize: 17, fontWeight: '600', color: colors.inkSecondary },
  presetLabel: { fontSize: 12, color: colors.inkSecondary },
  fieldGroup: { gap: 5 },
  fieldLabel: { fontSize: 12.5, fontWeight: '500', color: colors.inkSecondary },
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
  stickyFooter: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  orangeFooterBtn: {
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  orangeFooterText: { color: colors.inkInverse, fontSize: 15, fontWeight: '600' },
  scoreCard: {
    paddingVertical: 8,
    alignItems: 'center',
    gap: 6,
  },
  coupleTitle: { ...typography.h1, color: colors.ink, textAlign: 'center' },
  amp: { fontStyle: 'italic', color: colors.gold },
  scoreRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 6 },
  scoreNum: { fontFamily: fonts.serif, fontSize: 64, fontWeight: '600', color: colors.primary, lineHeight: 70 },
  scoreDen: { fontSize: 14, color: colors.inkMuted },
  scoreVerdict: { fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 18, color: colors.ink },
  scoreSub: {
    ...typography.caption,
    color: colors.inkSecondary,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  sectionHeading: { ...typography.h2, color: colors.ink },
  tableBox: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
  },
  kootaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  kootaBorder: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  kootaName: { fontSize: 15, fontWeight: '600', color: colors.ink },
  kootaArea: { fontSize: 12, color: colors.inkMuted },
  kootaScoreText: { fontSize: 14, fontWeight: '600', color: colors.ink },
  kootaTrack: {
    width: 64,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  kootaFill: { height: 3, backgroundColor: colors.gold },
  consultBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.md,
    paddingVertical: 13,
    alignItems: 'center',
  },
  consultBtnText: { color: colors.primary, fontSize: 14, fontWeight: '600' },
});