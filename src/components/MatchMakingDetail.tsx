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
import { colors } from '../theme/tokens';
import { AppIcon } from './AppIcon';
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
      ? 'Excellent Ashtakoot Compatibility'
      : totalScored >= 20
      ? 'Good Compatibility (Recommended)'
      : 'Moderate Match — Consult Acharya';

  if (showResult) {
    return (
      <View style={styles.container}>
        <BhagyaHeader
          title="Matchmaking Report"
          onBack={() => setShowResult(false)}
          shareMessage={`Kundli Matching for ${maleName || 'Partner 1'} & ${femaleName || 'Partner 2'}: ${totalScored}/36 Gunas Matched (Very Good Compatibility)`}
        />
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}
        >
          <View style={styles.scoreCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={styles.coupleTitle}>{maleName || 'Partner 1'}</Text>
              <AppIcon name="heartSolid" size={16} color={colors.danger} />
              <Text style={styles.coupleTitle}>{femaleName || 'Partner 2'}</Text>
            </View>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreNum}>{totalScored}</Text>
              <Text style={styles.scoreDen}>/ 36</Text>
            </View>
            <Text style={styles.scoreVerdict}>{verdict}</Text>
            <Text style={styles.scoreSub}>
              {totalScored} / 36 Gunas matched based on birth details, reflecting emotional harmony,
              shared values, and planetary alignment.
            </Text>
          </View>

          <Text style={styles.sectionHeading}>Ashtakoot Gun Milan</Text>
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
                <View style={styles.kootaScorePill}>
                  <Text style={styles.kootaScoreText}>
                    {k.scored} / {k.max}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity onPress={onNavigateHome} style={styles.consultBtn}>
            <Text style={styles.consultBtnText}>
              Consult Astrologer for Manglik Check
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
          <Text style={styles.personHeading}>Male Details</Text>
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
              <View style={[styles.presetAvatar, { backgroundColor: '#F7EDD3' }]}>
                <Text style={[styles.presetInitial, { color: '#956019' }]}>
                  A
                </Text>
              </View>
              <Text style={styles.presetLabel}>Akshay...</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Enter Name*</Text>
            <TextInput
              value={maleName}
              onChangeText={setMaleName}
              placeholder="Enter Name"
              placeholderTextColor="#A39484"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Date of Birth*</Text>
            <TextInput
              value={maleDob}
              onChangeText={setMaleDob}
              placeholder="Jan 1, 2000"
              placeholderTextColor="#A39484"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Time of Birth*</Text>
            <TextInput
              value={maleTob}
              onChangeText={setMaleTob}
              placeholder="00:00:00"
              placeholderTextColor="#A39484"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Place of Birth*</Text>
            <TextInput
              value={malePlace}
              onChangeText={setMalePlace}
              placeholder="City, State, India"
              placeholderTextColor="#A39484"
              style={styles.input}
            />
          </View>
        </View>

        {/* Female Details */}
        <View style={styles.personSection}>
          <Text style={styles.personHeading}>Female Details</Text>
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
              <View style={[styles.presetAvatar, { backgroundColor: '#F5E3E2' }]}>
                <Text style={[styles.presetInitial, { color: '#A23B4A' }]}>
                  P
                </Text>
              </View>
              <Text style={styles.presetLabel}>Priya...</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Enter Name*</Text>
            <TextInput
              value={femaleName}
              onChangeText={setFemaleName}
              placeholder="Enter Name"
              placeholderTextColor="#A39484"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Date of Birth*</Text>
            <TextInput
              value={femaleDob}
              onChangeText={setFemaleDob}
              placeholder="Mar 14, 2001"
              placeholderTextColor="#A39484"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Time of Birth*</Text>
            <TextInput
              value={femaleTob}
              onChangeText={setFemaleTob}
              placeholder="06:15 AM"
              placeholderTextColor="#A39484"
              style={styles.input}
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Place of Birth*</Text>
            <TextInput
              value={femalePlace}
              onChangeText={setFemalePlace}
              placeholder="City, State, India"
              placeholderTextColor="#A39484"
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
          <Text style={styles.orangeFooterText}>SHOW MATCHMAKING</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  personSection: {
    gap: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F2EADC',
  },
  personHeading: { fontSize: 16, fontWeight: '800', color: '#2A211B' },
  presetRow: { flexDirection: 'row', gap: 16 },
  presetItem: { alignItems: 'center', gap: 4 },
  presetPlus: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#D9CCB8',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAF5EC',
  },
  presetPlusText: { fontSize: 20, color: '#5B4E44', fontWeight: '600' },
  presetAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetInitial: { fontSize: 16, fontWeight: '800' },
  presetLabel: { fontSize: 11, color: '#5B4E44', fontWeight: '600' },
  fieldGroup: { gap: 4 },
  fieldLabel: { fontSize: 12, fontWeight: '700', color: '#5B4E44' },
  input: {
    borderWidth: 1,
    borderColor: '#E8DECD',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#2A211B',
    backgroundColor: '#FFFFFF',
  },
  stickyFooter: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#F2EADC',
    backgroundColor: '#FFFFFF',
  },
  orangeFooterBtn: {
    backgroundColor: '#C8531A',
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
  scoreCard: {
    borderRadius: 16,
    backgroundColor: '#FBEFE2',
    borderWidth: 1,
    borderColor: '#E3A877',
    padding: 18,
    alignItems: 'center',
    gap: 8,
  },
  coupleTitle: { fontSize: 15, fontWeight: '800', color: '#7F3414' },
  scoreCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 4,
    borderColor: '#C8531A',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
  },
  scoreNum: { fontSize: 26, fontWeight: '900', color: '#C8531A' },
  scoreDen: { fontSize: 12, fontWeight: '700', color: '#7A6B5E' },
  scoreVerdict: { fontSize: 15, fontWeight: '800', color: '#3B6E45' },
  scoreSub: {
    fontSize: 12.5,
    color: '#5B4E44',
    textAlign: 'center',
    lineHeight: 18,
  },
  sectionHeading: { fontSize: 16, fontWeight: '800', color: '#2A211B' },
  tableBox: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8DECD',
    overflow: 'hidden',
  },
  kootaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
  },
  kootaBorder: { borderTopWidth: 1, borderTopColor: '#F2EADC' },
  kootaName: { fontSize: 14, fontWeight: '800', color: '#2A211B' },
  kootaArea: { fontSize: 12, color: '#7A6B5E' },
  kootaScorePill: {
    backgroundColor: '#E7EFE1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  kootaScoreText: { fontSize: 12, fontWeight: '800', color: '#3B6E45' },
  consultBtn: {
    backgroundColor: '#C8531A',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  consultBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
});
