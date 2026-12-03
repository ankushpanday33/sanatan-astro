import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MINUTE_PACKS, SUBSCRIPTION_PLANS } from '../data/mockData';
import { MinutePack, SubscriptionPlan, SubscriptionPlanId } from '../types';
import { colors } from '../theme/tokens';
import { AppIcon } from './AppIcon';

interface BuyMinutesModalProps {
  visible: boolean;
  minutesBalance: number;
  activePlan: SubscriptionPlanId | null;
  couponApplied: boolean;
  onClose: () => void;
  onBuyMinutes: (pack: MinutePack) => void;
  onBuySubscription: (plan: SubscriptionPlan) => void;
}

export const BuyMinutesModal: React.FC<BuyMinutesModalProps> = ({
  visible,
  minutesBalance,
  activePlan,
  couponApplied,
  onClose,
  onBuyMinutes,
  onBuySubscription,
}) => {
  const [tab, setTab] = useState<'minutes' | 'plans'>('minutes');

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={{ alignItems: 'center', paddingTop: 10 }}>
            <View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border }} />
          </View>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Consultation Minutes & Plans</Text>
              <Text style={styles.sub}>Available Balance: {minutesBalance} mins</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close modal">
              <AppIcon name="close" size={20} color="#5B4E44" />
            </TouchableOpacity>
          </View>

          {/* Switcher */}
          <View style={styles.segmentWrap}>
            <View style={styles.segment}>
              <TouchableOpacity
                onPress={() => setTab('minutes')}
                style={[styles.segBtn, tab === 'minutes' && styles.segActive]}
              >
                <AppIcon name="clock" size={16} color={tab === 'minutes' ? '#FFFFFF' : '#5B4E44'} />
                <Text style={[styles.segText, tab === 'minutes' && { color: '#FFFFFF' }]}>
                  Buy Minutes
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setTab('plans')}
                style={[styles.segBtn, tab === 'plans' && styles.segActive]}
              >
                <AppIcon name="crown" size={16} color={tab === 'plans' ? '#FFFFFF' : '#5B4E44'} />
                <Text style={[styles.segText, tab === 'plans' && { color: '#FFFFFF' }]}>
                  Subscriptions
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 28 }}>
            {tab === 'minutes' ? (
              <>
                <Text style={styles.sectionHint}>
                  Choose a minute pack to chat or call any VIP / Celebrity Acharya:
                </Text>
                <View style={styles.grid}>
                  {MINUTE_PACKS.map((pack) => (
                    <View key={pack.id} style={styles.minCard}>
                      <View style={styles.rowBetween}>
                        <Text style={styles.minCount}>{pack.minutes} mins</Text>
                        {pack.tag && (
                          <View style={styles.tagPill}>
                            <Text style={styles.tagText}>{pack.tag}</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.minDesc}>{pack.desc}</Text>
                      <View style={styles.priceRow}>
                        <Text style={styles.price}>₹{pack.price}</Text>
                        <Text style={styles.strike}>₹{pack.originalPrice}</Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => {
                          onBuyMinutes(pack);
                          onClose();
                        }}
                        style={styles.buyBtn}
                      >
                        <Text style={styles.buyBtnText}>Buy {pack.minutes} mins</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </>
            ) : (
              <>
                <Text style={styles.sectionHint}>
                  Unlock Free Vedic Reports + Bonus Chat Minutes with Sanatan Plus:
                </Text>
                {SUBSCRIPTION_PLANS.map((plan) => {
                  const isCurrent = activePlan === plan.id;
                  const finalPrice =
                    plan.id === 'monthly' && couponApplied
                      ? Math.round(plan.price * 0.8)
                      : plan.price;

                  return (
                    <View
                      key={plan.id}
                      style={[styles.planCard, isCurrent && { borderColor: '#4A8A55', borderWidth: 2 }]}
                    >
                      <View style={styles.rowBetween}>
                        <View>
                          <Text style={styles.planName}>
                            {plan.name} Plan ({plan.durationLabel})
                          </Text>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4, flexWrap: 'wrap' }}>
                            {plan.unlimitedAiChat && (
                              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                <AppIcon name="sparkles" size={16} color={colors.primary} />
                                <Text style={[styles.planPerks, { color: colors.primary, fontWeight: '700' }]}>
                                  Unlimited AI Astrologers Chat
                                </Text>
                              </View>
                            )}
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                              <AppIcon name="reports" size={16} color="#5B4E44" />
                              <Text style={styles.planPerks}>{plan.freeReports} Free Reports</Text>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                              <AppIcon name="clock" size={16} color="#5B4E44" />
                              <Text style={styles.planPerks}>+{plan.bonusMinutes} Mins</Text>
                            </View>
                          </View>
                        </View>
                        {plan.tag && (
                          <View style={styles.tagPill}>
                            <Text style={styles.tagText}>{plan.tag}</Text>
                          </View>
                        )}
                      </View>

                      <View style={[styles.rowBetween, { marginTop: 10 }]}>
                        <View style={styles.priceRow}>
                          <Text style={styles.price}>₹{finalPrice}</Text>
                          <Text style={styles.strike}>₹{plan.originalPrice}</Text>
                        </View>
                        <TouchableOpacity
                          disabled={isCurrent}
                          onPress={() => {
                            onBuySubscription(plan);
                            onClose();
                          }}
                          style={[styles.buyBtn, isCurrent && { backgroundColor: colors.success }]}
                        >
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                            {isCurrent && <AppIcon name="check" size={16} color="#FFFFFF" />}
                            <Text style={styles.buyBtnText}>
                              {isCurrent ? 'Active' : `Buy ${plan.name}`}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FBEFE2',
    borderBottomWidth: 1,
    borderColor: '#EFC9A4',
  },
  title: { color: '#2A211B', fontSize: 16, fontWeight: '800' },
  sub: { color: '#4A8A55', fontSize: 12, fontWeight: '700', marginTop: 2 },
  closeBtn: { padding: 6 },
  closeText: { color: '#5B4E44', fontSize: 18, fontWeight: '700' },
  segmentWrap: { paddingHorizontal: 16, paddingTop: 12 },
  segment: { flexDirection: 'row', backgroundColor: '#F2EADC', borderRadius: 12, padding: 4 },
  segBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    paddingVertical: 8,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segActive: { backgroundColor: '#C8531A' },
  segText: { color: '#5B4E44', fontSize: 12, fontWeight: '800' },
  sectionHint: { color: '#7A6B5E', fontSize: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  minCard: {
    width: '48%',
    backgroundColor: '#FAF5EC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8DECD',
    padding: 12,
    gap: 6,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  minCount: { color: '#2A211B', fontSize: 17, fontWeight: '900' },
  tagPill: { backgroundColor: '#F7EDD3', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  tagText: { color: '#956019', fontSize: 9, fontWeight: '800' },
  minDesc: { color: '#7A6B5E', fontSize: 11, minHeight: 30 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  price: { color: '#2A211B', fontSize: 16, fontWeight: '800' },
  strike: { color: '#A39484', fontSize: 11, textDecorationLine: 'line-through' },
  buyBtn: {
    backgroundColor: '#C8531A',
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buyBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  planCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8DECD',
    padding: 14,
  },
  planName: { color: '#2A211B', fontSize: 15, fontWeight: '800' },
  planPerks: { color: '#5B4E44', fontSize: 12, marginTop: 2 },
});
