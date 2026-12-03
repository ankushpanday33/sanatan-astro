import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MINUTE_PACKS, SUBSCRIPTION_PLANS } from '../data/mockData';
import { MinutePack, OrderRecord, SubscriptionPlan, SubscriptionPlanId } from '../types';
import { colors, fonts, radii, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';
import { EmptyState } from './ui';

interface ProfileTabProps {
  minutesBalance: number;
  activePlan: SubscriptionPlanId | null;
  freeReportCredits: number;
  questionCredits: number;
  couponApplied: boolean;
  orders: OrderRecord[];
  onBuyMinutes: (pack: MinutePack) => void;
  onBuySubscription: (plan: SubscriptionPlan) => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  minutesBalance,
  activePlan,
  freeReportCredits,
  questionCredits,
  couponApplied,
  orders,
  onBuyMinutes,
  onBuySubscription,
}) => {
  const stats = [
    { value: minutesBalance, label: 'minutes' },
    { value: freeReportCredits, label: 'free reports' },
    { value: questionCredits, label: 'sawaal' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, gap: 28, paddingBottom: 40 }}>
      {/* User header */}
      <View style={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            {activePlan ? (
              <Text style={styles.eyebrow}>Sanatan Plus  ·  {activePlan}</Text>
            ) : null}
            <Text style={styles.userName}>Aarav Sharma</Text>
            <Text style={styles.sub}>Mesha rashi  ·  Ashwini nakshatra  ·  14 Aug 1996</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          {stats.map((s, idx) => (
            <View key={s.label} style={[styles.statCell, idx > 0 && styles.statDivider]}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Minutes */}
      <View style={{ gap: 12 }}>
        <Text style={styles.sectionTitle}>Minutes top up</Text>
        <View style={styles.listCard}>
          {MINUTE_PACKS.map((pack, idx) => (
            <TouchableOpacity
              key={pack.id}
              onPress={() => onBuyMinutes(pack)}
              style={[styles.row, idx > 0 && styles.rowDivider]}
            >
              <Text style={styles.rowTitle}>{pack.minutes} minutes</Text>
              <Text style={styles.rowPrice}>₹{pack.price}</Text>
              <AppIcon name="chevronRight" size={16} color={colors.inkMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Subscription plans */}
      <View style={{ gap: 12 }}>
        <View style={{ gap: 2 }}>
          <Text style={styles.eyebrow}>Sanatan Plus</Text>
          <Text style={styles.sectionTitle}>Plans</Text>
        </View>
        <View style={styles.listCard}>
          {SUBSCRIPTION_PLANS.map((plan, idx) => {
            const isCurrent = activePlan === plan.id;
            const price =
              plan.id === 'monthly' && couponApplied ? Math.round(plan.price * 0.8) : plan.price;
            return (
              <View
                key={plan.id}
                style={[styles.planRow, idx > 0 && styles.rowDivider, isCurrent && styles.planRowCurrent]}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.rowTitle}>
                    {plan.name}
                    <Text style={styles.planDur}>  /{plan.durationLabel}</Text>
                  </Text>
                  <Text style={styles.sub}>
                    {plan.unlimitedAiChat ? 'Unlimited AI chat  ·  ' : ''}
                    {plan.freeReports} free reports  ·  +{plan.bonusMinutes} minutes
                  </Text>
                </View>
                {isCurrent ? (
                  <View style={styles.activeTag}>
                    <AppIcon name="check" size={16} color={colors.success} strokeWidth={1.6} />
                    <Text style={styles.activeText}>Active</Text>
                  </View>
                ) : (
                  <TouchableOpacity onPress={() => onBuySubscription(plan)} style={styles.planBtn}>
                    <Text style={styles.planBtnText}>₹{price}</Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>
      </View>

      {/* Order history */}
      <View style={{ gap: 12 }}>
        <Text style={styles.sectionTitle}>
          Aapke orders <Text style={styles.count}>({orders.length})</Text>
        </Text>
        {orders.length === 0 ? (
          <EmptyState
            icon="package"
            title="Abhi tak koi order nahi"
            description="Reports, pooja aur minutes jo aap lenge, sab yahan dikhenge."
          />
        ) : (
          <View style={styles.listCard}>
            {orders.map((ord, idx) => (
              <View key={ord.id} style={[styles.orderRow, idx > 0 && styles.rowDivider]}>
                <View style={{ flex: 1, gap: 3 }}>
                  <Text style={styles.orderTitle}>{ord.title}</Text>
                  <Text style={styles.sub}>
                    {ord.category}  ·  {ord.date}  ·{' '}
                    <Text style={styles.orderStatus}>{ord.status}</Text>
                  </Text>
                </View>
                <Text style={styles.orderAmount}>
                  {ord.usedFreeCredit ? 'Free' : `₹${ord.amount}`}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.canvas },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.serif, fontSize: 24, color: colors.primary },
  userName: { ...typography.h1, color: colors.ink },
  sub: { ...typography.caption, color: colors.inkMuted },
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
  },
  statCell: { flex: 1, alignItems: 'center', gap: 2 },
  statDivider: { borderLeftWidth: 1, borderLeftColor: colors.border },
  statValue: { fontFamily: fonts.serif, fontSize: 22, color: colors.ink },
  statLabel: { ...typography.caption, color: colors.inkMuted },
  sectionTitle: { ...typography.h2, color: colors.ink },
  count: { color: colors.inkMuted, fontSize: 14 },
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
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowDivider: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  rowTitle: { flex: 1, color: colors.ink, fontSize: 14.5, fontWeight: '600' },
  rowPrice: { color: colors.ink, fontSize: 14.5, fontWeight: '700' },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  planRowCurrent: { borderLeftColor: colors.success },
  planDur: { color: colors.inkMuted, fontSize: 12, fontWeight: '400' },
  planBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radii.sm,
  },
  planBtnText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  activeTag: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  activeText: { color: colors.success, fontSize: 13, fontWeight: '600' },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  orderTitle: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  orderStatus: { color: colors.success },
  orderAmount: { color: colors.ink, fontSize: 14.5, fontWeight: '700' },
});
