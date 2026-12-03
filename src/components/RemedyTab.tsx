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
import { colors } from '../theme/tokens';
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
        <View style={{ flex: 1 }}>
          <Text style={styles.heading}>Vedic Remedies</Text>
          <Text style={styles.sub}>Personalized Pooja & Certified Stones</Text>
        </View>
        {!skippedToCatalog ? (
          <TouchableOpacity onPress={() => setSkippedToCatalog(true)} style={styles.skipBtn}>
            <Text style={styles.skipText}>Skip to Remedies</Text>
            <AppIcon name="skipForward" size={16} color="#374151" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => setSkippedToCatalog(false)} style={styles.backBtn}>
            <AppIcon name="ai" size={16} color="#FFFFFF" />
            <Text style={styles.backText}>Back to Bot</Text>
          </TouchableOpacity>
        )}
      </View>

      {!skippedToCatalog ? (
        <View style={styles.botBox}>
          <View style={styles.botHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <AppIcon name="ai" size={20} color="#FFFFFF" />
              <Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 14 }}>
                Sanatan Remedy AI
              </Text>
            </View>
            <Text style={{ color: '#86EFAC', fontSize: 11, fontWeight: '700' }}>● Online</Text>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 14, gap: 10 }}>
            {messages.map((m, idx) => (
              <View key={idx} style={{ gap: 8 }}>
                <View
                  style={[
                    styles.bubble,
                    m.sender === 'user' ? styles.userBubble : styles.botBubble,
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

                {m.recommendedIds?.map((rid) => {
                  const item = REMEDIES.find((r) => r.id === rid);
                  if (!item) return null;
                  return (
                    <View key={item.id} style={styles.recCard}>
                      <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center' }}>
                        <AppIcon name={item.type === 'pooja' ? 'flame' : 'sparkles'} size={20} color="#EA580C" />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ color: '#EA580C', fontSize: 10, fontWeight: '700' }}>
                          {item.type.toUpperCase()} • {item.planet}
                        </Text>
                        <Text style={{ color: '#111827', fontSize: 13, fontWeight: '700' }}>
                          {item.name}
                        </Text>
                        <Text style={{ color: '#16A34A', fontSize: 12, fontWeight: '800' }}>
                          ₹{item.price}
                        </Text>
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
            contentContainerStyle={{ gap: 8, paddingHorizontal: 12 }}
          >
            {QUICK_CONCERNS.map((qc) => (
              <TouchableOpacity key={qc} onPress={() => handleQuery(qc)} style={styles.quickChip}>
                <Text style={styles.quickChipText}>{qc}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.inputRow}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Describe your problem..."
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />
            <TouchableOpacity onPress={() => handleQuery(input)} style={styles.sendBtn} accessibilityLabel="Send">
              <AppIcon name="send" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 32, gap: 12 }}>
          <View style={styles.segment}>
            {(['all', 'pooja', 'stone'] as const).map((f) => (
              <TouchableOpacity
                key={f}
                onPress={() => setFilter(f)}
                style={[styles.segBtn, filter === f && styles.segActive]}
              >
                {f === 'pooja' && (
                  <AppIcon name="flame" size={16} color={filter === f ? '#FFFFFF' : '#4B5563'} />
                )}
                {f === 'stone' && (
                  <AppIcon name="sparkles" size={16} color={filter === f ? '#FFFFFF' : '#4B5563'} />
                )}
                <Text style={[styles.segText, filter === f && { color: '#FFFFFF' }]}>
                  {f === 'all' ? 'All' : f === 'pooja' ? 'Pooja' : 'Stones'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {filtered.map((item) => (
            <View key={item.id} style={styles.catalogCard}>
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center' }}>
                  <AppIcon name={item.type === 'pooja' ? 'flame' : 'sparkles'} size={24} color="#EA580C" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: '#EA580C', fontSize: 10, fontWeight: '700' }}>
                    {item.type.toUpperCase()} • {item.planet}
                  </Text>
                  <Text style={{ color: '#111827', fontSize: 14, fontWeight: '800' }}>{item.name}</Text>
                  <Text style={styles.sub}>{item.durationOrWeight}</Text>
                </View>
                <Text style={{ color: '#111827', fontSize: 16, fontWeight: '800' }}>₹{item.price}</Text>
              </View>
              <Text style={{ color: '#4B5563', fontSize: 12, lineHeight: 18 }}>{item.description}</Text>
              <TouchableOpacity onPress={() => onOrderRemedy(item)} style={styles.fullOrderBtn}>
                <Text style={styles.orderBtnText}>
                  {item.type === 'pooja' ? 'Book Pooja' : 'Order Certified Stone'}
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
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  heading: { color: '#111827', fontSize: 20, fontWeight: '800' },
  sub: { color: '#6B7280', fontSize: 12 },
  skipBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  skipText: { color: '#374151', fontSize: 11, fontWeight: '700' },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#F97316',
  },
  backText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  botBox: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  botHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#0F766E',
  },
  bubble: { maxWidth: '85%', padding: 11, borderRadius: 14 },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#F97316' },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  bubbleText: { color: '#1F2937', fontSize: 13, lineHeight: 19 },
  recCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },
  orderBtn: { backgroundColor: '#F97316', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10 },
  orderBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  quickBar: { maxHeight: 44, paddingVertical: 6, backgroundColor: '#F3F4F6' },
  quickChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  quickChipText: { color: '#374151', fontSize: 11, fontWeight: '600' },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  input: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    color: '#111827',
    fontSize: 13,
  },
  sendBtn: { backgroundColor: '#F97316', paddingHorizontal: 14, borderRadius: 12, justifyContent: 'center' },
  sendText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  segment: { flexDirection: 'row', backgroundColor: '#F3F4F6', borderRadius: 12, padding: 4 },
  segBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  segActive: { backgroundColor: '#F97316' },
  segText: { color: '#4B5563', fontSize: 12, fontWeight: '700' },
  catalogCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    gap: 10,
  },
  fullOrderBtn: {
    backgroundColor: '#F97316',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
});
