import React, { useState } from 'react';
import {
  Image,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, radii, shadows } from '../theme/tokens';
import { AppIcon } from './AppIcon';
import {
  STREAK_DAY_FREE_QUESTIONS,
  STREAK_DAY_REWARDS,
} from './DailyStreakModal';

const ASSETS = {
  cardIcon: require('../../assets/streak/dailystreakcardicon.png'),
  coinUpcoming: require('../../assets/streak/coinupcoming.png'),
  unclaimed: require('../../assets/streak/dailystreakunclaimed.png'),
  winCoin: require('../../assets/streak/wincoin.png'),
  rudraksh: require('../../assets/streak/rudraksh.png'),
};

interface StreakRewardsHubProps {
  activeDay: number;
  streakClaimedToday: boolean;
  streakWallet: number;
  streakFreeQuestions: number;
  mantraClaimed: boolean;
  onOpenStreakModal: () => void;
  onClaimMantra: () => void;
}

export const StreakRewardsHub: React.FC<StreakRewardsHubProps> = ({
  activeDay,
  streakClaimedToday,
  streakWallet,
  streakFreeQuestions,
  mantraClaimed,
  onOpenStreakModal,
  onClaimMantra,
}) => {
  const [copiedToast, setCopiedToast] = useState(false);
  const nextAmt = STREAK_DAY_REWARDS[Math.min(activeDay, 6)] ?? 7;
  const todayAmt = STREAK_DAY_REWARDS[Math.min(Math.max(activeDay - 1, 0), 6)] ?? 5;

  const handleShareReferral = async () => {
    try {
      await Share.share({
        message:
          'Join Sanatan Astro with my referral code R8HKBD and we both earn ₹50 in Streak Rewards!',
      });
    } catch {
      // ignore cancelled share
    }
  };

  const handleCopyCode = () => {
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 1800);
  };

  return (
    <View style={{ gap: 14 }}>
      {/* 1. Keep Your Streak Alive! Dark Hub Card */}
      <View style={styles.hubCard}>
        <View style={styles.hubTopRow}>
          <View style={styles.hubIconCircle}>
            <Image
              source={ASSETS.cardIcon}
              style={{ width: 26, height: 26 }}
              resizeMode="contain"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.hubTitle}>Keep Your Streak Alive!</Text>
            <Text style={styles.hubSub}>Collect your daily rewards here</Text>
          </View>
          <View style={styles.walletPill}>
            <Text style={styles.walletLabel}>Streak</Text>
            <Text style={styles.walletVal}>₹{streakWallet}</Text>
          </View>
        </View>

        <View style={styles.weekRow}>
          {STREAK_DAY_REWARDS.map((amt, idx) => {
            const d = idx + 1;
            const freeQs = STREAK_DAY_FREE_QUESTIONS[idx] ?? 1;
            const isDone =
              d < activeDay || (d === activeDay && streakClaimedToday);
            const isToday = d === activeDay && !streakClaimedToday;

            return (
              <TouchableOpacity
                key={d}
                onPress={onOpenStreakModal}
                style={styles.dayCol}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.dayHeader,
                    (isDone || isToday) && { color: '#FFFFFF', fontWeight: '700' },
                  ]}
                >
                  Day {d}
                </Text>
                <View
                  style={[
                    styles.dayTile,
                    isDone && styles.dayTileDone,
                    isToday && styles.dayTileToday,
                  ]}
                >
                  {isDone ? (
                    <View style={styles.doneCircle}>
                      <AppIcon name="check" size={16} color="#FFFFFF" strokeWidth={2.4} />
                    </View>
                  ) : (
                    <Image
                      source={isToday ? ASSETS.coinUpcoming : ASSETS.unclaimed}
                      style={{ width: 20, height: 20, opacity: isToday ? 1 : 0.7 }}
                      resizeMode="contain"
                    />
                  )}
                  <Text
                    style={[
                      styles.dayTileAmt,
                      isDone && { color: '#0F172A' },
                      isToday && { color: '#FFFFFF' },
                    ]}
                  >
                    ₹{amt}
                  </Text>
                  <Text
                    style={[
                      styles.dayTileQ,
                      isDone && { color: '#15803D' },
                      isToday && { color: '#FDE68A' },
                    ]}
                  >
                    +{freeQs}Q
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.freeQStrip}>
          <AppIcon name="clock" size={16} color="#FDE68A" />
          <Text style={styles.freeQText}>
            Today&apos;s Free Questions: {streakFreeQuestions} • Expires 12:00 AM
          </Text>
        </View>

        <TouchableOpacity
          onPress={onOpenStreakModal}
          style={[
            styles.hubCta,
            !streakClaimedToday && { backgroundColor: '#FF6623', borderColor: '#FF6623' },
          ]}
          activeOpacity={0.85}
        >
          <Text
            style={[
              styles.hubCtaText,
              !streakClaimedToday && { color: '#FFFFFF', fontWeight: '800' },
            ]}
          >
            {streakClaimedToday
              ? `Get ₹${nextAmt} more tomorrow`
              : `Claim Day ${activeDay} (₹${todayAmt}) Now`}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 2. Refer a Friend & Both Earn ₹50 */}
      <View style={styles.referCard}>
        <View style={styles.referTop}>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.referTitle}>Refer a friend</Text>
            <Text style={styles.referTitle}>&amp; both earn ₹50</Text>
            <TouchableOpacity
              onPress={handleShareReferral}
              style={styles.howPill}
            >
              <Text style={styles.howPillText}>How referral works ›</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={ASSETS.winCoin}
            style={{ width: 72, height: 72 }}
            resizeMode="contain"
          />
        </View>

        <View style={styles.referActions}>
          <TouchableOpacity
            onPress={handleShareReferral}
            style={styles.shareSqBtn}
            accessibilityLabel="Share referral link"
          >
            <AppIcon name="share" size={20} color={colors.ink} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleShareReferral}
            style={styles.referCtaBtn}
            activeOpacity={0.85}
          >
            <Text style={styles.referCtaText}>Invite &amp; Earn ₹50</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.codeRow}>
          <Text style={styles.codeLabel}>Referral Code:</Text>
          <Text style={styles.codeValue}>R8HKBD</Text>
          <TouchableOpacity onPress={handleCopyCode} style={styles.copyBtn}>
            <Text style={styles.copyBtnText}>
              {copiedToast ? 'Copied!' : 'Copy'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 3. Mantra Jaap Card */}
      <View style={styles.mantraCard}>
        <View style={styles.mantraHeader}>
          <View style={styles.mantraLine} />
          <Text style={styles.mantraKicker}>✦ MANTRA JAAP ✦</Text>
          <View style={styles.mantraLine} />
        </View>
        <Text style={styles.mantraSub}>
          Chant mantras and find peace, earn rewards as you stay consistent.
        </Text>

        <View style={styles.mantraItem}>
          <Image
            source={ASSETS.rudraksh}
            style={{ width: 42, height: 42, borderRadius: 21 }}
            resizeMode="cover"
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.mantraName}>Mars Mantra</Text>
            <Text style={styles.mantraChant}>Om Am Angarakaya Namah</Text>
          </View>
          <TouchableOpacity
            disabled={mantraClaimed}
            onPress={onClaimMantra}
            style={[
              styles.mantraClaimBtn,
              mantraClaimed && styles.mantraClaimedBtn,
            ]}
          >
            {mantraClaimed ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <AppIcon name="check" size={16} color={colors.success} />
                <Text style={[styles.mantraClaimText, { color: colors.success }]}>
                  Claimed
                </Text>
              </View>
            ) : (
              <Text style={styles.mantraClaimText}>Claim ₹1 ›</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hubCard: {
    backgroundColor: '#0B1120',
    borderRadius: radii.lg,
    padding: 14,
    gap: 14,
    ...shadows.elevated,
  },
  hubTopRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  hubIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hubTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  hubSub: { color: '#94A3B8', fontSize: 11 },
  walletPill: {
    backgroundColor: '#171C28',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignItems: 'flex-end',
  },
  walletLabel: { color: '#94A3B8', fontSize: 9, fontWeight: '600' },
  walletVal: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  weekRow: {
    flexDirection: 'row',
    gap: 5,
  },
  dayCol: { flex: 1, alignItems: 'center', gap: 4 },
  dayHeader: { fontSize: 10, color: '#64748B', fontWeight: '600' },
  dayTile: {
    width: '100%',
    height: 62,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  dayTileDone: {
    backgroundColor: '#FFFFFF',
    borderColor: '#22C55E',
    borderWidth: 2,
  },
  dayTileToday: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: '#22C55E',
    borderWidth: 1.5,
  },
  doneCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayTileAmt: { fontSize: 11, fontWeight: '800', color: '#94A3B8' },
  dayTileQ: { fontSize: 9, fontWeight: '800', color: '#64748B' },
  freeQStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 10,
  },
  freeQText: { fontSize: 11.5, fontWeight: '700', color: '#FDE68A' },
  hubCta: {
    height: 42,
    borderRadius: 21,
    backgroundColor: '#252A36',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hubCtaText: { color: '#E2E8F0', fontSize: 13, fontWeight: '600' },
  referCard: {
    backgroundColor: '#FFF5ED',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: '#FED7AA',
    padding: 16,
    gap: 12,
  },
  referTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  referTitle: { fontSize: 16, fontWeight: '800', color: '#1E1B18' },
  howPill: {
    alignSelf: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FDBA74',
    backgroundColor: '#FFFFFF',
  },
  howPillText: { fontSize: 11, fontWeight: '600', color: '#78350F' },
  referActions: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  shareSqBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E7E5E4',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  referCtaBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FF6623',
    alignItems: 'center',
    justifyContent: 'center',
  },
  referCtaText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  codeLabel: { fontSize: 12, color: colors.inkSecondary },
  codeValue: { fontSize: 13, fontWeight: '800', color: colors.ink, letterSpacing: 0.6 },
  copyBtn: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: '#FFEDD5',
  },
  copyBtnText: { fontSize: 11, fontWeight: '700', color: colors.primary },
  mantraCard: {
    backgroundColor: '#F7EFE7',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: '#EFE4D6',
    padding: 16,
    gap: 10,
  },
  mantraHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  mantraLine: { height: 1, width: 32, backgroundColor: '#D1C5B6' },
  mantraKicker: {
    fontSize: 12,
    fontWeight: '800',
    color: '#78350F',
    letterSpacing: 1,
  },
  mantraSub: {
    fontSize: 11.5,
    color: '#78716C',
    textAlign: 'center',
    lineHeight: 17,
  },
  mantraItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ECE3D7',
  },
  mantraName: { fontSize: 14, fontWeight: '800', color: '#1C1917' },
  mantraChant: { fontSize: 11, color: '#78716C', marginTop: 2 },
  mantraClaimBtn: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  mantraClaimedBtn: {
    backgroundColor: '#DCFCE7',
    borderColor: '#86EFAC',
  },
  mantraClaimText: { fontSize: 12, fontWeight: '800', color: '#92400E' },
});
