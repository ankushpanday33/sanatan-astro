import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MINUTE_PACKS, SUBSCRIPTION_PLANS } from '../data/mockData';
import { MinutePack, OrderRecord, SubscriptionPlan, SubscriptionPlanId } from '../types';
import { AppIcon } from './AppIcon';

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
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>
      {/* User Card */}
      <View style={styles.userCard}>
        <View style={styles.avatar}>
          <AppIcon name="user" size={24} color="#EA580C" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.userName}>
            Aarav Sharma {activePlan ? `• ${activePlan.toUpperCase()} PLUS` : ''}
          </Text>
          <Text style={styles.sub}>Mesha Rashi • Ashwini Nakshatra • 14 Aug 1996</Text>
          <View style={{ flexDirection: 'row', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
            <Text style={styles.minPill}>{minutesBalance} mins</Text>
            <Text style={styles.creditPill}>{freeReportCredits} Free Reports</Text>
            <Text style={styles.qPill}>{questionCredits} Questions</Text>
          </View>
        </View>
      </View>

      {/* Buy Minutes Section (5, 10, 30, 60 mins) */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <AppIcon name="clock" size={20} color="#111827" />
            <Text style={styles.cardTitle}>Buy Consultation Minutes</Text>
          </View>
          <Text style={styles.balance}>{minutesBalance} mins</Text>
        </View>
        <View style={styles.grid}>
          {MINUTE_PACKS.map((pack) => (
            <TouchableOpacity
              key={pack.id}
              onPress={() => onBuyMinutes(pack)}
              style={styles.minPackBtn}
            >
              <Text style={styles.minPackTitle}>{pack.minutes} mins</Text>
              <Text style={styles.minPackPrice}>₹{pack.price}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Subscription Plans (Monthly / Quarterly / Yearly) */}
      <View style={styles.card}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <AppIcon name="crown" size={20} color="#F59E0B" />
          <Text style={styles.cardTitle}>Subscription Plans</Text>
        </View>
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = activePlan === plan.id;
          const price =
            plan.id === 'monthly' && couponApplied ? Math.round(plan.price * 0.8) : plan.price;
          return (
            <View key={plan.id} style={styles.planRow}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: '#111827', fontSize: 13, fontWeight: '800' }}>
                  {plan.name} ({plan.durationLabel})
                </Text>
                <Text style={styles.sub}>
                  {plan.freeReports} Free Reports • +{plan.bonusMinutes} Bonus Mins
                </Text>
              </View>
              <TouchableOpacity
                disabled={isCurrent}
                onPress={() => onBuySubscription(plan)}
                style={[styles.planBtn, isCurrent && { backgroundColor: '#15803D' }]}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  {isCurrent && <AppIcon name="check" size={16} color="#FFFFFF" />}
                  <Text style={styles.planBtnText}>{isCurrent ? 'Active' : `₹${price}`}</Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>

      {/* Order History */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <AppIcon name="package" size={20} color="#111827" />
        <Text style={styles.cardTitle}>Order History ({orders.length})</Text>
      </View>
      {orders.map((ord) => (
        <View key={ord.id} style={styles.orderCard}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ color: '#EA580C', fontSize: 10, fontWeight: '700' }}>
              {ord.category} • {ord.date}
            </Text>
            <Text style={{ color: '#111827', fontSize: 14, fontWeight: '700' }}>{ord.title}</Text>
            <Text style={{ color: '#16A34A', fontSize: 11, fontWeight: '600' }}>{ord.status}</Text>
          </View>
          <Text style={{ color: '#111827', fontSize: 14, fontWeight: '800' }}>
            {ord.usedFreeCredit ? 'FREE' : `₹${ord.amount}`}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  userCard: {
    backgroundColor: '#FFF7ED',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#FED7AA',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: { color: '#111827', fontSize: 17, fontWeight: '800' },
  sub: { color: '#6B7280', fontSize: 11 },
  minPill: {
    backgroundColor: '#DCFCE7',
    color: '#15803D',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 11,
    fontWeight: '800',
  },
  creditPill: {
    backgroundColor: '#E0F2FE',
    color: '#0369A1',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 11,
    fontWeight: '700',
  },
  qPill: {
    backgroundColor: '#FFEDD5',
    color: '#C2410C',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    fontSize: 11,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    gap: 10,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { color: '#111827', fontSize: 16, fontWeight: '800' },
  balance: { color: '#16A34A', fontSize: 18, fontWeight: '800' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  minPackBtn: {
    width: '48%',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  minPackTitle: { color: '#111827', fontSize: 13, fontWeight: '800' },
  minPackPrice: { color: '#EA580C', fontSize: 13, fontWeight: '800' },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  planBtn: {
    backgroundColor: '#F97316',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
  },
  planBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
