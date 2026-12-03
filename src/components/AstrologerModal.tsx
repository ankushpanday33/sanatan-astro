import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Astrologer } from '../types';
import { colors, fonts, radii, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';

interface AstrologerModalProps {
  astrologer: Astrologer | null;
  initialMode: 'profile' | 'chat';
  minutesBalance: number;
  hasUnlimitedAi?: boolean;
  onClose: () => void;
  onStartChatSession: (astro: Astrologer) => void;
  onOpenBuyMinutes?: () => void;
}

export const AstrologerModal: React.FC<AstrologerModalProps> = ({
  astrologer,
  initialMode,
  minutesBalance,
  hasUnlimitedAi = false,
  onClose,
  onStartChatSession,
  onOpenBuyMinutes,
}) => {
  const [mode, setMode] = useState<'profile' | 'chat'>(initialMode);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ sender: 'astro' | 'user'; text: string }[]>([]);
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    if (astrologer) {
      setMode(initialMode);
      setMessages([{ sender: 'astro', text: astrologer.sampleGreeting }]);
      setLogged(false);
    }
  }, [astrologer, initialMode]);

  if (!astrologer) return null;

  const statusText =
    astrologer.status === 'online'
      ? 'Free to talk now'
      : astrologer.status === 'busy'
      ? `In a session, free in ~${astrologer.waitMinutes ?? 5} min`
      : `Resting, back in ~${astrologer.waitMinutes ?? 20} min`;

  const handleConnect = () => {
    if (!hasUnlimitedAi && minutesBalance <= 0 && onOpenBuyMinutes) {
      onOpenBuyMinutes();
      return;
    }
    setMode('chat');
    if (!logged) {
      onStartChatSession(astrologer);
      setLogged(true);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    if (!hasUnlimitedAi && minutesBalance <= 0 && onOpenBuyMinutes) {
      onOpenBuyMinutes();
      return;
    }
    const q = input.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: q }]);
    setInput('');

    setTimeout(() => {
      const lower = q.toLowerCase();
      let reply = `Based on ${astrologer.modalities[0]}, please share your Date, Time & Place of Birth for exact Dasha timing.`;
      if (lower.includes('marriage') || lower.includes('love')) {
        reply = `Looking through ${astrologer.modalities[0]}, Venus and your 7th house axis show positive alignment ahead. Avoid major decisions during Rahu Kaal today.`;
      } else if (lower.includes('job') || lower.includes('career') || lower.includes('money')) {
        reply = `Your 10th house and Jupiter transit indicate career momentum over the next 45 days. Keep your workspace facing North or East.`;
      }
      setMessages((prev) => [...prev, { sender: 'astro', text: reply }]);
    }, 500);
  };

  const firstName =
    astrologer.name.replace(/^(Acharya|Pandit|Maa|Swami|Dr\.?)\s+/i, '').split(' ')[0] || astrologer.name;
  const statusColor =
    astrologer.status === 'online'
      ? colors.success
      : astrologer.status === 'busy'
      ? colors.gold
      : colors.inkMuted;

  return (
    <Modal visible={!!astrologer} animationType="slide" transparent>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheet}>
          <View style={styles.grabberWrap}>
            <View style={styles.grabber} />
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close">
            <AppIcon name="close" size={20} color={colors.inkMuted} />
          </TouchableOpacity>

          {mode === 'profile' ? (
            <ScrollView style={styles.body} contentContainerStyle={{ gap: 18, paddingBottom: 24 }}>
              <View style={styles.hero}>
                <AvatarBadge name={astrologer.name} size={112} ringColor={colors.goldBorder} />
                <Text style={styles.heroName}>{astrologer.name}</Text>
                <View style={styles.statusRow}>
                  <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                  <Text style={styles.statusText}>{statusText}</Text>
                </View>
                <Text style={styles.intro}>
                  “Namaste. I have been reading charts for {astrologer.experienceYears} years. Jo bhi mann mein hai, aaram se poochiye.”
                </Text>
              </View>

              <View style={styles.factsRow}>
                <View style={styles.fact}>
                  <Text style={styles.factVal}>★ {astrologer.rating}</Text>
                  <Text style={styles.factLbl}>{astrologer.reviews} reviews</Text>
                </View>
                <View style={styles.factDivider} />
                <View style={styles.fact}>
                  <Text style={styles.factVal}>{astrologer.experienceYears} yrs</Text>
                  <Text style={styles.factLbl}>practising</Text>
                </View>
                <View style={styles.factDivider} />
                <View style={styles.fact}>
                  <Text style={styles.factVal}>₹{astrologer.pricePerMin}</Text>
                  <Text style={styles.factLbl}>per minute</Text>
                </View>
              </View>

              <View style={{ gap: 6 }}>
                <Text style={styles.eyebrow}>About</Text>
                <Text style={styles.bio}>{astrologer.bio}</Text>
              </View>

              <View style={{ gap: 6 }}>
                <Text style={styles.eyebrow}>Reads through</Text>
                <Text style={styles.listText}>{astrologer.modalities.join('  ·  ')}</Text>
              </View>

              <View style={{ gap: 6 }}>
                <Text style={styles.eyebrow}>People come for</Text>
                <Text style={styles.listText}>{astrologer.problemsSolved.join('  ·  ')}</Text>
              </View>

              <TouchableOpacity onPress={handleConnect} style={styles.ctaBtn}>
                <Text style={styles.ctaText}>
                  {hasUnlimitedAi
                    ? `Start chatting with ${firstName}`
                    : minutesBalance <= 0
                    ? 'Add minutes to start'
                    : `Start chat · ₹${astrologer.pricePerMin}/min`}
                </Text>
              </TouchableOpacity>
              <Text style={styles.walletNote}>
                {hasUnlimitedAi
                  ? 'Your monthly pass covers this chat'
                  : `You have ${minutesBalance} minutes. The first 2 are on us.`}
              </Text>
            </ScrollView>
          ) : (
            <View style={{ flex: 1 }}>
              <View style={styles.chatHeader}>
                <AvatarBadge name={astrologer.name} size={40} ringColor={statusColor} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.chatName} numberOfLines={1}>
                    {astrologer.name}
                  </Text>
                  <Text style={styles.chatRate}>
                    {hasUnlimitedAi ? 'Covered by your pass' : `₹${astrologer.pricePerMin}/min`}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => setMode('profile')} hitSlop={8}>
                  <Text style={styles.viewProf}>Profile</Text>
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.chatArea} contentContainerStyle={{ gap: 10, padding: 16 }}>
                {messages.map((m, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.bubble,
                      m.sender === 'user' ? styles.userBubble : styles.astroBubble,
                    ]}
                  >
                    <Text style={styles.bubbleText}>{m.text}</Text>
                  </View>
                ))}
              </ScrollView>

              <View style={styles.inputRow}>
                <TextInput
                  value={input}
                  onChangeText={setInput}
                  placeholder="Shaadi, naukri, kundli... kuch bhi poochiye"
                  placeholderTextColor={colors.inkMuted}
                  style={styles.input}
                />
                <TouchableOpacity onPress={handleSend} style={styles.sendBtn} accessibilityLabel="Send">
                  <AppIcon name="send" size={16} color={colors.inkInverse} />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(42,33,27,0.5)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.lg + 6,
    borderTopRightRadius: radii.lg + 6,
    height: '86%',
    overflow: 'hidden',
  },
  grabberWrap: { alignItems: 'center', paddingTop: 10, paddingBottom: 4 },
  grabber: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border },
  closeBtn: { position: 'absolute', top: 12, right: 12, padding: 8, zIndex: 2 },
  body: { paddingHorizontal: 20 },
  hero: { alignItems: 'center', gap: 8, paddingTop: 12 },
  heroName: { ...typography.h1, color: colors.ink, textAlign: 'center', marginTop: 4 },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { ...typography.caption, color: colors.inkSecondary },
  intro: {
    fontFamily: fonts.serif,
    fontStyle: 'italic',
    color: colors.inkSecondary,
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 8,
  },
  factsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.borderSubtle,
    paddingVertical: 12,
  },
  fact: { flex: 1, alignItems: 'center', gap: 2 },
  factDivider: { width: 1, height: 28, backgroundColor: colors.borderSubtle },
  factVal: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  factLbl: { color: colors.inkMuted, fontSize: 11.5 },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  bio: { ...typography.body, color: colors.inkSecondary },
  listText: { color: colors.ink, fontSize: 14, lineHeight: 22 },
  ctaBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: radii.md,
    alignItems: 'center',
    marginTop: 4,
  },
  ctaText: { color: colors.inkInverse, fontWeight: '600', fontSize: 15 },
  walletNote: { textAlign: 'center', color: colors.inkMuted, fontSize: 12 },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingRight: 52,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  chatName: { fontFamily: fonts.serif, color: colors.ink, fontSize: 16, fontWeight: '600' },
  chatRate: { color: colors.inkMuted, fontSize: 12 },
  viewProf: { color: colors.primary, fontSize: 13, fontWeight: '600', textDecorationLine: 'underline' },
  chatArea: { flex: 1, backgroundColor: colors.canvas },
  bubble: { maxWidth: '82%', paddingHorizontal: 13, paddingVertical: 10 },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primarySoft,
    borderRadius: 16,
    borderBottomRightRadius: 4,
  },
  astroBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
  },
  bubbleText: { color: colors.ink, fontSize: 14, lineHeight: 21 },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.borderSubtle,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.ink,
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: colors.primary,
    width: 44,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});