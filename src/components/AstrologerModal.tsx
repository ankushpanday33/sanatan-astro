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
import { colors } from '../theme/tokens';
import { AppIcon } from './AppIcon';
import { AvatarBadge } from './AvatarBadge';

interface AstrologerModalProps {
  astrologer: Astrologer | null;
  initialMode: 'profile' | 'chat';
  minutesBalance: number;
  hasUnlimitedAi?: boolean;
  streakFreeQuestions?: number;
  onClose: () => void;
  onStartChatSession: (astro: Astrologer) => void;
  onOpenBuyMinutes?: () => void;
}

export const AstrologerModal: React.FC<AstrologerModalProps> = ({
  astrologer,
  initialMode,
  minutesBalance,
  hasUnlimitedAi = false,
  streakFreeQuestions = 0,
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
      ? 'Available Online'
      : astrologer.status === 'busy'
      ? `Busy • Wait ~${astrologer.waitMinutes ?? 5}m`
      : `Offline • Back in ${astrologer.waitMinutes ?? 20}m`;

  const canChatFree = hasUnlimitedAi || streakFreeQuestions > 0;

  const handleConnect = () => {
    if (!canChatFree && minutesBalance <= 0 && onOpenBuyMinutes) {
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
    if (!canChatFree && minutesBalance <= 0 && onOpenBuyMinutes) {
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

  return (
    <Modal visible={!!astrologer} animationType="slide" transparent>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheet}>
          <View style={{ alignItems: 'center', paddingTop: 10 }}>
            <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border }} />
          </View>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <AvatarBadge name={astrologer.name} size={48} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name} numberOfLines={1}>
                  {astrologer.name}
                </Text>
                <Text style={styles.meta}>
                  {astrologer.badge} • {statusText}
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close">
              <AppIcon name="close" size={20} color="#374151" />
            </TouchableOpacity>
          </View>

          {mode === 'profile' ? (
            <ScrollView style={styles.body} contentContainerStyle={{ gap: 14, paddingBottom: 20 }}>
              <View style={styles.statsRow}>
                <View style={styles.statBox}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <AppIcon name="star" size={16} color="#F59E0B" />
                    <Text style={styles.statVal}>{astrologer.rating}</Text>
                  </View>
                  <Text style={styles.statLbl}>{astrologer.reviews} reviews</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>{astrologer.experienceYears} yrs</Text>
                  <Text style={styles.statLbl}>Experience</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>₹{astrologer.pricePerMin}/m</Text>
                  <Text style={styles.statLbl}>Consult</Text>
                </View>
              </View>

              <Text style={styles.sectionTitle}>ABOUT ACHARYA</Text>
              <Text style={styles.bio}>{astrologer.bio}</Text>

              <Text style={styles.sectionTitle}>MODALITIES</Text>
              <View style={styles.pillRow}>
                {astrologer.modalities.map((m) => (
                  <View key={m} style={styles.pill}>
                    <Text style={styles.pillText}>{m}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.sectionTitle}>PROBLEMS SOLVED</Text>
              <View style={styles.pillRow}>
                {astrologer.problemsSolved.map((p) => (
                  <View key={p} style={[styles.pill, styles.pillGreen]}>
                    <Text style={styles.pillGreenText}>{p}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity onPress={handleConnect} style={styles.ctaBtn}>
                <AppIcon name="chat" size={16} color="#FFFFFF" />
                <Text style={styles.ctaText}>
                  {hasUnlimitedAi
                    ? 'Unlimited AI Chat (Pass Active)'
                    : streakFreeQuestions > 0
                    ? `Ask Free Streak Question (${streakFreeQuestions} left today)`
                    : minutesBalance <= 0
                    ? 'Buy Minutes to Connect'
                    : `Connect Chat Now (₹${astrologer.pricePerMin}/min)`}
                </Text>
              </TouchableOpacity>
              <Text style={styles.walletNote}>
                {hasUnlimitedAi
                  ? 'Unlimited Monthly AI Astrologer Pass Active • ₹0/session'
                  : streakFreeQuestions > 0
                  ? `${streakFreeQuestions} Free Streak Question available today (expires 12:00 AM)`
                  : `Minutes Available: ${minutesBalance} mins • First 2 mins AI pre-check free`}
              </Text>
            </ScrollView>
          ) : (
            <View style={{ flex: 1 }}>
              <View style={styles.chatSubBar}>
                <Text style={styles.chatRate}>
                  {hasUnlimitedAi
                    ? 'Unlimited AI Pass • Free Chat'
                    : streakFreeQuestions > 0
                    ? `Free Streak Question • ${streakFreeQuestions} left today`
                    : `Live Session • ₹${astrologer.pricePerMin}/min`}
                </Text>
                <TouchableOpacity onPress={() => setMode('profile')}>
                  <Text style={styles.viewProf}>View Profile</Text>
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.chatArea} contentContainerStyle={{ gap: 10, padding: 14 }}>
                {messages.map((m, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.bubble,
                      m.sender === 'user' ? styles.userBubble : styles.astroBubble,
                    ]}
                  >
                    <Text
                      style={[
                        styles.bubbleText,
                        m.sender === 'user' && { color: '#FFFFFF', fontWeight: '600' },
                      ]}
                    >
                      {m.text}
                    </Text>
                  </View>
                ))}
              </ScrollView>

              <View style={styles.inputRow}>
                <TextInput
                  value={input}
                  onChangeText={setInput}
                  placeholder="Ask about marriage, career, kundli..."
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                />
                <TouchableOpacity onPress={handleSend} style={styles.sendBtn} accessibilityLabel="Send">
                  <AppIcon name="send" size={16} color="#FFFFFF" />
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
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '84%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    backgroundColor: '#FFF7ED',
    borderBottomWidth: 1,
    borderColor: '#FED7AA',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { color: '#111827', fontSize: 15, fontWeight: '800' },
  meta: { color: '#EA580C', fontSize: 11, fontWeight: '600', marginTop: 2 },
  closeBtn: { padding: 8 },
  closeText: { color: '#374151', fontSize: 18, fontWeight: '700' },
  body: { padding: 16 },
  statsRow: { flexDirection: 'row', gap: 8 },
  statBox: {
    flex: 1,
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  statVal: { color: '#F97316', fontWeight: '800', fontSize: 14 },
  statLbl: { color: '#6B7280', fontSize: 11, marginTop: 2 },
  sectionTitle: { color: '#EA580C', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  bio: { color: '#374151', fontSize: 13, lineHeight: 20 },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  pillText: { color: '#C2410C', fontSize: 11, fontWeight: '600' },
  pillGreen: { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' },
  pillGreenText: { color: '#047857', fontSize: 11, fontWeight: '600' },
  ctaBtn: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    backgroundColor: '#F97316',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  ctaText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  walletNote: { textAlign: 'center', color: '#6B7280', fontSize: 11 },
  chatSubBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#FFF7ED',
  },
  chatRate: { color: '#9A3412', fontSize: 12, fontWeight: '600' },
  viewProf: { color: '#EA580C', fontSize: 12, fontWeight: '700', textDecorationLine: 'underline' },
  chatArea: { flex: 1, backgroundColor: '#F9FAFB' },
  bubble: { maxWidth: '82%', padding: 12, borderRadius: 16 },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#F97316' },
  astroBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  bubbleText: { color: '#1F2937', fontSize: 13, lineHeight: 19 },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },
  input: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#111827',
    fontSize: 13,
  },
  sendBtn: {
    backgroundColor: '#F97316',
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: 'center',
  },
  sendText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
});
