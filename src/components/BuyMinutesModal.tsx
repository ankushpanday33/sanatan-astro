import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MINUTE_PACKS, SUBSCRIPTION_PLANS } from '../data/mockData';
import { MinutePack, SubscriptionPlan, SubscriptionPlanId } from '../types';
import { colors, radii, typography } from '../theme/tokens';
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
            <View style={styles.handle} />
          </View>

          {/* Header */}
          <View style={styles.header}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.eyebrow}>Aapke paas {minutesBalance} minute hain</Text>
              <Text style={styles.title}>Thoda aur time chahiye?</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close modal">
              <AppIcon name="close" size={20} color={colors.inkSecondary} />
            </TouchableOpacity>
          </View>

          {/* Switcher as text tabs */}
          <View style={styles.tabRow}>
            {(
              [
                { id: 'minutes', label: 'Minutes' },
                { id: 'plans', label: 'Sanatan Plus' },
              ] as const
            ).map((t) => {
              const active = tab === t.id;
              return (
                <TouchableOpacity
                  key={t.id}
                  onPress={() => setTab(t.id)}
                  style={[styles.tabItem, active && styles.tabItemActive]}
                >
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 32 }}>
            {tab === 'minutes' ? (
              <>
                <Text style={styles.sectionHint}>
                  Kisi bhi Acharya se chat ya call kijiye. Minutes kabhi expire nahi hote.
                </Text>
                <View style={styles.listCard}>
                  {MINUTE_PACKS.map((pack, idx) => (
                    <View key={pack.id} style={[styles.row, idx > 0 && styles.rowDivider]}>
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text style={styles.minCount}>
                          {pack.minutes} minutes
                          {pack.tag ? <Text style={styles.tagText}>{'   '}{pack.tag}</Text> : null}
                        </Text>
                        <Text style={styles.minDesc}>{pack.desc}</Text>
                        <View style={styles.priceRow}>
                          <Text style={styles.price}>₹{pack.price}</Text>
                          <Text style={styles.strike}>₹{pack.originalPrice}</Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        onPress={() => {
                          onBuyMinutes(pack);
                          onClose();
                        }}
                        style={styles.outlineBtn}
                      >
                        <Text style={styles.outlineBtnText}>Add</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </>
            ) : (
              <>
                <Text style={styles.sectionHint}>
                  Free reports, bonus minutes, aur AI jyotishi se jitni baat chahe.
                </Text>
                <View style={styles.listCard}>
                  {SUBSCRIPTION_PLANS.map((plan, idx) => {
                    const isCurrent = activePlan === plan.id;
                    const finalPrice =
                      plan.id === 'monthly' && couponApplied
                        ? Math.round(plan.price * 0.8)
                        : plan.price;

                    return (
                      <View
                        key={plan.id}
                        style={[
                          styles.planRow,
                          idx > 0 && styles.rowDivider,
                          plan.tag ? styles.planRowFeatured : null,
                        ]}
                      >
                        {plan.tag ? <Text style={styles.ribbon}>{plan.tag}</Text> : null}
                        <View style={styles.rowBetween}>
                          <Text style={styles.planName}>
                            {plan.name}
                            <Text style={styles.planDur}>  /{plan.durationLabel}</Text>
                          </Text>
                          <View style={styles.priceRow}>
                            <Text style={styles.price}>₹{finalPrice}</Text>
                            <Text style={styles.strike}>₹{plan.originalPrice}</Text>
                          </View>
                        </View>
                        <Text style={styles.planPerks}>
                          {plan.unlimitedAiChat ? 'Unlimited AI chat  ·  ' : ''}
                          {plan.freeReports} free reports  ·  +{plan.bonusMinutes} minutes
                        </Text>
                        {isCurrent ? (
                          <View style={styles.activeRow}>
                            <AppIcon name="check" size={16} color={colors.success} strokeWidth={1.6} />
                            <Text style={styles.activeText}>Yeh plan chal raha hai</Text>
                          </View>
                        ) : (
                          <TouchableOpacity
                            onPress={() => {
                              onBuySubscription(plan);
                              onClose();
                            }}
                            style={styles.buyBtn}
                          >
                            <Text style={styles.buyBtnText}>Choose {plan.name}</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    );
                  })}
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(42,33,27,0.55)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.canvas,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: colors.border },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 6,
  },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  title: { ...typography.h1, color: colors.ink },
  closeBtn: { padding: 6 },
  tabRow: {
    flexDirection: 'row',
    gap: 22,
    marginHorizontal: 20,
    marginTop: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabItem: {
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginBottom: -1,
  },
  tabItemActive: { borderBottomColor: colors.primary },
  tabText: { color: colors.inkMuted, fontSize: 14, fontWeight: '500' },
  tabTextActive: { color: colors.ink, fontWeight: '600' },
  sectionHint: { ...typography.caption, color: colors.inkSecondary },
  listCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowDivider: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  minCount: { color: colors.ink, fontSize: 15, fontWeight: '600' },
  tagText: { ...typography.eyebrow, color: colors.gold },
  minDesc: { ...typography.caption, color: colors.inkMuted },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  price: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  strike: { color: colors.inkMuted, fontSize: 11.5, textDecorationLine: 'line-through' },
  outlineBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: radii.sm,
  },
  outlineBtnText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  planRow: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 8,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  planRowFeatured: { borderLeftColor: colors.primary },
  ribbon: { ...typography.eyebrow, color: colors.primary },
  planName: { ...typography.h2, color: colors.ink },
  planDur: { fontSize: 12, color: colors.inkMuted },
  planPerks: { ...typography.caption, color: colors.inkSecondary },
  activeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  activeText: { color: colors.success, fontSize: 13, fontWeight: '600' },
  buyBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 11,
    borderRadius: radii.sm,
    alignItems: 'center',
    marginTop: 2,
  },
  buyBtnText: { color: colors.inkInverse, fontSize: 14, fontWeight: '600' },
});
