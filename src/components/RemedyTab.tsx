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
import { REMEDIES } from '../data/mockData';
import { RemedyItem } from '../types';
import { colors, fonts, radii, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';

interface RemedyTabProps {
  onOrderRemedy: (item: RemedyItem) => void;
}

interface BotMessage {
  sender: 'bot' | 'user';
  text: string;
  recommendedIds?: string[];
}

const QUICK_CONCERNS = [
  'Career & Saturn Obstacles',
  'Marriage & Relationship Delay',
  'Mental Peace & Moon Calm',
  'Rahu-Ketu / Sudden Setbacks',
];

export const RemedyTab: React.FC<RemedyTabProps> = ({ onOrderRemedy }) => {
  const [skippedToCatalog, setSkippedToCatalog] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pooja' | 'stone'>('all');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<BotMessage[]>([
    {
      sender: 'bot',
      text: 'Namaste! Main Sanatan Remedy AI hoon. Aap kis samasya ke liye Pooja ya Ratna (Stone) upay chahte hain? Neeche se chunein ya apni sthiti likhein.',
    },
  ]);

  const handleQuery = (text: string) => {
    if (!text.trim()) return;
    const q = text.toLowerCase();
    let reply =
      'Mansik shanti aur Chandra bal ke liye Kashi Rudrabhishek Pooja aur Natural Pearl (Moti) shubh rahega:';
    let ids = ['pooja-rudrabhishek', 'stone-moti'];

    if (q.includes('career') || q.includes('job') || q.includes('saturn')) {
      reply =
        'Career stability aur Shani graha ko shubh karne ke liye Sampoorna Navgraha Shanti Pooja aur Blue Sapphire (Neelam) uttam upay hain:';
      ids = ['pooja-navgraha', 'stone-neelam'];
    } else if (q.includes('marriage') || q.includes('love')) {
      reply =
        'Vivah yog aur Guru balwaan karne ke liye Navgraha Shanti Pooja aur Ceylon Yellow Sapphire (Pukhraj) dharan karein:';
      ids = ['pooja-navgraha', 'stone-pukhraj'];
    } else if (q.includes('rahu') || q.includes('ketu') || q.includes('setback')) {
      reply =
        'Rahu-Ketu badha nivaran ke liye Kaal Sarp & Rahu-Ketu Shanti Pooja aur Rudrabhishek karwana faldayi hai:';
      ids = ['pooja-kaalsarp', 'pooja-rudrabhishek'];
    }

    setMessages((prev) => [
      ...prev,
      { sender: 'user', text },
      { sender: 'bot', text: reply, recommendedIds: ids },
    ]);
    setInput('');
  };

  const filtered = REMEDIES.filter((r) => (filter === 'all' ? true : r.type === filter));

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.topRow}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={styles.eyebrow}>Upay</Text>
          <Text style={styles.heading}>Remedies for you</Text>
          <Text style={styles.sub}>Poojas done in your name, stones that come with a lab card</Text>
        </View>
        {!skippedToCatalog ? (
          <TouchableOpacity onPress={() => setSkippedToCatalog(true)} hitSlop={8}>
            <Text style={styles.linkText}>See all remedies</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => setSkippedToCatalog(false)} hitSlop={8}>
            <Text style={styles.linkText}>Ask the guide</Text>
          </TouchableOpacity>
        )}
      </View>

      {!skippedToCatalog ? (
        <View style={styles.botBox}>
          <View style={styles.botHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.botTitle}>Remedy guide</Text>
              <Text style={styles.botSub}>Tell us what's weighing on you</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <View style={styles.onlineDot} />
              <Text style={styles.botSub}>Here now</Text>
            </View>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 14, gap: 12 }}>
            {messages.map((m, idx) => (
              <View key={idx} style={{ gap: 8 }}>
                <View
                  style={[
                    styles.bubble,
                    m.sender === 'user' ? styles.userBubble : styles.botBubble,
                  ]}
                >
                  <Text style={[styles.bubbleText, m.sender === 'user' && styles.userBubbleText]}>
                    {m.text}
                  </Text>
                </View>

                {m.recommendedIds?.map((rid) => {
                  const item = REMEDIES.find((r) => r.id === rid);
                  if (!item) return null;
                  return (
                    <View key={item.id} style={styles.recCard}>
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text style={styles.kicker}>
                          {item.type === 'pooja' ? 'Pooja' : 'Ratna'} · {item.planet}
                        </Text>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.priceSmall}>₹{item.price}</Text>
                      </View>
                      <TouchableOpacity onPress={() => onOrderRemedy(item)} style={styles.orderBtn}>
                        <Text style={styles.orderBtnText}>
                          {item.type === 'pooja' ? 'Book' : 'Order'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            ))}
          </ScrollView>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.quickBar}
            contentContainerStyle={{ gap: 14, paddingHorizontal: 14, alignItems: 'center' }}
          >
            {QUICK_CONCERNS.map((qc) => (
              <TouchableOpacity key={qc} onPress={() => handleQuery(qc)} hitSlop={6}>
                <Text style={styles.quickChipText}>{qc}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.inputRow}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Apni baat likhiye..."
              placeholderTextColor={colors.inkMuted}
              style={styles.input}
            />
            <TouchableOpacity onPress={() => handleQuery(input)} style={styles.sendBtn} accessibilityLabel="Send">
              <AppIcon name="send" size={16} color={colors.inkInverse} />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 32, gap: 12 }}>
          <View style={styles.tabs}>
            {(['all', 'pooja', 'stone'] as const).map((f) => (
              <TouchableOpacity
                key={f}
                onPress={() => setFilter(f)}
                style={[styles.tabBtn, filter === f && styles.tabActive]}
              >
                <Text style={[styles.tabText, filter === f && styles.tabTextActive]}>
                  {f === 'all' ? 'All' : f === 'pooja' ? 'Poojas' : 'Stones'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {filtered.map((item) => (
            <View key={item.id} style={styles.catalogCard}>
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.kicker}>
                    {item.type === 'pooja' ? 'Pooja' : 'Ratna'} · {item.planet}
                  </Text>
                  <Text style={styles.catalogName}>{item.name}</Text>
                  <Text style={styles.sub}>{item.durationOrWeight}</Text>
                </View>
                <Text style={styles.priceLarge}>₹{item.price}</Text>
              </View>
              <Text style={styles.desc}>{item.description}</Text>
              <TouchableOpacity onPress={() => onOrderRemedy(item)} style={styles.fullOrderBtn}>
                <Text style={styles.fullOrderText}>
                  {item.type === 'pooja' ? 'Book this pooja' : 'Order with lab certificate'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas, padding: 16, gap: 14 },
  topRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  heading: { ...typography.h1, color: colors.ink },
  sub: { ...typography.caption, color: colors.inkMuted },
  linkText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
    marginBottom: 2,
  },
  botBox: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  botHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  botTitle: { fontFamily: fonts.serif, fontSize: 16, fontWeight: '600', color: colors.ink },
  botSub: { fontSize: 11.5, color: colors.inkMuted },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.success },
  bubble: { maxWidth: '84%', paddingHorizontal: 13, paddingVertical: 10 },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primarySoft,
    borderRadius: 16,
    borderBottomRightRadius: 4,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceMuted,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
  },
  bubbleText: { color: colors.ink, fontSize: 14, lineHeight: 21 },
  userBubbleText: { color: colors.ink },
  recCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginLeft: 8,
    paddingVertical: 10,
    paddingLeft: 12,
    paddingRight: 10,
    borderLeftWidth: 2,
    borderLeftColor: colors.gold,
    backgroundColor: colors.surfaceSubtle,
    borderRadius: radii.sm,
  },
  kicker: { ...typography.eyebrow, fontSize: 10, color: colors.gold },
  itemName: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  priceSmall: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  orderBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radii.sm,
  },
  orderBtnText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  quickBar: {
    maxHeight: 40,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  quickChipText: {
    color: colors.inkSecondary,
    fontSize: 12.5,
    textDecorationLine: 'underline',
    textDecorationColor: colors.border,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: 12,
    paddingVertical: 9,
    color: colors.ink,
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: colors.primary,
    width: 42,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabs: {
    flexDirection: 'row',
    gap: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabBtn: { paddingVertical: 8, borderBottomWidth: 2, borderBottomColor: 'transparent', marginBottom: -1 },
  tabActive: { borderBottomColor: colors.primary },
  tabText: { color: colors.inkMuted, fontSize: 14, fontWeight: '500' },
  tabTextActive: { color: colors.ink, fontWeight: '600' },
  catalogCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  catalogName: { fontFamily: fonts.serif, color: colors.ink, fontSize: 17, fontWeight: '600' },
  priceLarge: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  desc: { color: colors.inkSecondary, fontSize: 13, lineHeight: 19 },
  fullOrderBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 11,
    borderRadius: radii.sm,
    alignItems: 'center',
  },
  fullOrderText: { color: colors.inkInverse, fontSize: 14, fontWeight: '600' },
});
