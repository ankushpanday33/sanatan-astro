import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, radii, shadows, spacing } from '../theme/tokens';
import { AppIcon } from './AppIcon';

export const STREAK_DAY_REWARDS = [5, 7, 9, 11, 13, 15, 17];
export const STREAK_DAY_FREE_QUESTIONS = [1, 1, 1, 1, 1, 1, 3];

export function getLocalDateKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const ASSETS = {
  cardIcon: require('../../assets/streak/dailystreakcardicon.png'),
  coinCurrent: require('../../assets/streak/coincurrent.png'),
  coinUpcoming: require('../../assets/streak/coinupcoming.png'),
  winCoin: require('../../assets/streak/wincoin.png'),
};

interface DailyStreakModalProps {
  visible: boolean;
  activeDay: number;
  alreadyClaimed: boolean;
  onClaim: (amount: number, freeQuestions: number) => void;
  onClose: () => void;
  onGoToProfileStreak?: () => void;
}

export const DailyStreakModal: React.FC<DailyStreakModalProps> = ({
  visible,
  activeDay,
  alreadyClaimed,
  onClaim,
  onClose,
  onGoToProfileStreak,
}) => {
  const [celebrating, setCelebrating] = useState<{
    amount: number;
    questions: number;
  } | null>(null);
  const popScale = useRef(new Animated.Value(0.82)).current;

  useEffect(() => {
    if (celebrating !== null) {
      popScale.setValue(0.82);
      Animated.spring(popScale, {
        toValue: 1,
        friction: 6,
        tension: 65,
        useNativeDriver: true,
      }).start();
    }
  }, [celebrating, popScale]);

  const handleClaimPress = () => {
    if (alreadyClaimed) {
      onClose();
      return;
    }
    const idx = Math.min(Math.max(activeDay - 1, 0), 6);
    const earned = STREAK_DAY_REWARDS[idx] ?? 5;
    const freeQs = STREAK_DAY_FREE_QUESTIONS[idx] ?? 1;
    onClaim(earned, freeQs);
    setCelebrating({ amount: earned, questions: freeQs });
  };

  const handleCloseCelebration = () => {
    setCelebrating(null);
    onClose();
  };

  const renderDayCard = (idx: number) => {
    const dayNum = idx + 1;
    const state =
      dayNum < activeDay || (dayNum === activeDay && alreadyClaimed)
        ? 'done'
        : dayNum === activeDay
        ? 'today'
        : 'next';
    const amt = STREAK_DAY_REWARDS[idx] ?? 5;
    const freeQs = STREAK_DAY_FREE_QUESTIONS[idx] ?? 1;

    return (
      <View key={dayNum} style={styles.dayCol}>
        <Text style={styles.dayLabel}>Day {dayNum}</Text>
        <View
          style={[
            styles.dayBox,
            state === 'done' && styles.dayBoxDone,
            state === 'today' && styles.dayBoxToday,
            state === 'next' && styles.dayBoxNext,
          ]}
        >
          <Text style={styles.dayAmt}>₹{amt}</Text>
          <Text style={styles.dayQTag}>+{freeQs} Q</Text>
          {state === 'done' ? (
            <View style={styles.doneBadge}>
              <AppIcon name="check" size={16} color="#FFFFFF" strokeWidth={2.4} />
            </View>
          ) : (
            <Image
              source={state === 'today' ? ASSETS.coinCurrent : ASSETS.coinUpcoming}
              style={styles.coinFloat}
              resizeMode="contain"
            />
          )}
        </View>
      </View>
    );
  };

  const todayIdx = Math.min(Math.max(activeDay - 1, 0), 6);
  const todayAmt = STREAK_DAY_REWARDS[todayIdx] ?? 5;
  const todayQs = STREAK_DAY_FREE_QUESTIONS[todayIdx] ?? 1;

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.overlay}>
        {celebrating !== null ? (
          <Animated.View
            style={[styles.celebrateCard, { transform: [{ scale: popScale }] }]}
          >
            <Image
              source={ASSETS.winCoin}
              style={styles.celebrateCoin}
              resizeMode="contain"
            />
            <Text style={styles.celebrateAmt}>+₹{celebrating.amount}</Text>
            <View style={styles.qBadge}>
              <AppIcon name="help" size={16} color={colors.primary} />
              <Text style={styles.qBadgeText}>
                +{celebrating.questions} Free{' '}
                {celebrating.questions === 1 ? 'Question' : 'Questions'} Today
              </Text>
            </View>
            <Text style={styles.celebrateTitle}>You earned daily rewards!</Text>
            <Text style={styles.celebrateSub}>
              Day {activeDay} coins added to Streak Wallet. Free{' '}
              {celebrating.questions === 1 ? 'question expires' : 'questions expire'}{' '}
              tonight at 12:00 AM.
            </Text>
            <TouchableOpacity
              onPress={handleCloseCelebration}
              style={styles.ctaBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaText}>OK</Text>
            </TouchableOpacity>
            {onGoToProfileStreak && (
              <TouchableOpacity
                onPress={() => {
                  setCelebrating(null);
                  onClose();
                  onGoToProfileStreak();
                }}
                style={{ paddingVertical: 6 }}
              >
                <Text style={styles.linkText}>View Streak Tracker in Profile →</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        ) : (
          <View style={styles.modalCard}>
            <View style={styles.headerRow}>
              <Image
                source={ASSETS.cardIcon}
                style={styles.headerIcon}
                resizeMode="contain"
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>Daily check-in</Text>
                <Text style={styles.subtitle}>
                  Win coins + Free Questions (expires 12:00 AM daily)
                </Text>
              </View>
              <TouchableOpacity
                onPress={onClose}
                style={styles.closeBtn}
                accessibilityLabel="Close daily check-in"
              >
                <AppIcon name="close" size={20} color={colors.inkSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.daysRowTop}>{[0, 1, 2, 3].map(renderDayCard)}</View>
            <View style={styles.daysRowBottom}>{[4, 5, 6].map(renderDayCard)}</View>

            <TouchableOpacity
              onPress={handleClaimPress}
              style={[styles.ctaBtn, alreadyClaimed && { backgroundColor: colors.success }]}
              activeOpacity={0.85}
            >
              <Text style={styles.ctaText}>
                {alreadyClaimed
                  ? 'Claimed Today ✓'
                  : `Claim ₹${todayAmt} + ${todayQs} Free ${todayQs === 1 ? 'Question' : 'Questions'}`}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(24, 24, 27, 0.56)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    backgroundColor: '#FBFAF7',
    borderRadius: 20,
    padding: 18,
    gap: 18,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    ...shadows.elevated,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIcon: { width: 40, height: 40 },
  title: { fontSize: 18, fontWeight: '800', color: colors.ink },
  subtitle: { fontSize: 12, color: colors.inkMuted, marginTop: 2 },
  closeBtn: { padding: 4 },
  daysRowTop: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 14,
  },
  daysRowBottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
    marginBottom: 4,
  },
  dayCol: { alignItems: 'center', gap: 5 },
  dayLabel: { fontSize: 11, fontWeight: '700', color: '#B07F54' },
  dayBox: {
    width: 58,
    height: 62,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  dayBoxDone: {
    backgroundColor: '#D6EED2',
    borderWidth: 1,
    borderColor: '#86EFAC',
  },
  dayBoxToday: {
    backgroundColor: '#F3F4F6',
    borderWidth: 2.5,
    borderColor: '#22C55E',
  },
  dayBoxNext: {
    backgroundColor: '#EFEFED',
    borderWidth: 1,
    borderColor: '#E5E5E3',
  },
  dayAmt: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1B1B1B',
    marginTop: -10,
  },
  dayQTag: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#EA580C',
    marginTop: 1,
  },
  qBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  qBadgeText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#C2410C',
  },
  doneBadge: {
    position: 'absolute',
    bottom: -10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#1E8E2A',
    borderWidth: 2,
    borderColor: '#FBFAF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinFloat: {
    position: 'absolute',
    bottom: -11,
    width: 24,
    height: 24,
  },
  ctaBtn: {
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FF6623',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  ctaText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  celebrateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    gap: 10,
    ...shadows.elevated,
  },
  celebrateCoin: { width: 82, height: 82 },
  celebrateAmt: { fontSize: 30, fontWeight: '900', color: '#FF6623' },
  celebrateTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },
  celebrateSub: {
    fontSize: 13,
    color: colors.inkSecondary,
    textAlign: 'center',
    marginBottom: 6,
  },
  linkText: { fontSize: 13, fontWeight: '700', color: colors.primary },
});
