import React, { useEffect, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { AppIcon, AppIconName } from './src/components/AppIcon';
import { AstrologerModal } from './src/components/AstrologerModal';
import { BhagyaTab } from './src/components/BhagyaTab';
import { BuyMinutesModal } from './src/components/BuyMinutesModal';
import {
  CashfreeCheckoutModal,
  PendingCashfreeCheckout,
} from './src/components/CashfreeCheckoutModal';
import {
  DailyStreakModal,
  getLocalDateKey,
} from './src/components/DailyStreakModal';
import { HomeTab } from './src/components/HomeTab';
import { ProfileTab } from './src/components/ProfileTab';
import { RemedyTab } from './src/components/RemedyTab';
import { ReportsTab } from './src/components/ReportsTab';
import { SplashScreen } from './src/components/SplashScreen';
import { StoryModal } from './src/components/StoryModal';
import { startCashfreePayment } from './src/services/cashfreeService';
import { colors, radii, shadows, spacing } from './src/theme/tokens';
import {
  Astrologer,
  MinutePack,
  OrderRecord,
  QuestionPack,
  RemedyItem,
  ReportItem,
  StoryItem,
  SubscriptionPlan,
  SubscriptionPlanId,
  TabId,
} from './src/types';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [showMinutesModal, setShowMinutesModal] = useState(false);
  const [selectedAstro, setSelectedAstro] = useState<{
    astro: Astrologer;
    mode: 'profile' | 'chat';
  } | null>(null);

  const [minutesBalance, setMinutesBalance] = useState(15);
  const [couponApplied, setCouponApplied] = useState(false);
  const [activePlan, setActivePlan] = useState<SubscriptionPlanId | null>(null);
  const [freeReportCredits, setFreeReportCredits] = useState(0);
  const [questionCredits, setQuestionCredits] = useState(2);
  const [toast, setToast] = useState<string | null>(null);
  const [pendingCheckout, setPendingCheckout] = useState<PendingCashfreeCheckout | null>(null);

  const [streakDay, setStreakDay] = useState(2);
  const [streakClaimedToday, setStreakClaimedToday] = useState(false);
  const [streakWallet, setStreakWallet] = useState(30);
  const [streakFreeQuestions, setStreakFreeQuestions] = useState(0);
  const [streakFreeQuestionsDate, setStreakFreeQuestionsDate] = useState(() =>
    getLocalDateKey()
  );
  const [mantraClaimed, setMantraClaimed] = useState(false);
  const [showStreakModal, setShowStreakModal] = useState(false);

  const todayKey = getLocalDateKey();
  const effectiveStreakQuestions =
    streakFreeQuestionsDate === todayKey ? streakFreeQuestions : 0;

  useEffect(() => {
    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      1
    );
    const msUntilMidnight = nextMidnight.getTime() - now.getTime();
    const timer = setTimeout(() => {
      setStreakFreeQuestions(0);
      setStreakFreeQuestionsDate(getLocalDateKey());
      setStreakClaimedToday(false);
      setStreakDay((d) => (d >= 7 ? 1 : d + 1));
    }, msUntilMidnight);
    return () => clearTimeout(timer);
  }, [streakFreeQuestionsDate]);

  const hasUnlimitedAi = activePlan !== null;

  const [orders, setOrders] = useState<OrderRecord[]>([
    {
      id: 'ORD-1042',
      title: 'Brihat Janam Kundli & 5-Year Dasha',
      category: 'Report',
      amount: 149,
      date: '28 Nov 2026',
      status: 'Delivered',
    },
    {
      id: 'ORD-1019',
      title: 'Kashi Rudrabhishek Pooja',
      category: 'Pooja',
      amount: 1100,
      date: '19 Nov 2026',
      status: 'Completed',
    },
  ]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const todayStr = '02 Dec 2026';

  const initiateCashfreeCheckout = async (opts: {
    title: string;
    subtitle?: string;
    amount: number;
    onSuccess: (orderId: string) => void;
  }) => {
    const orderId = `ORD-${Date.now().toString().slice(-6)}`;
    const result = await startCashfreePayment({
      orderId,
      title: opts.title,
      amount: opts.amount,
    });

    if (result.status === 'success') {
      opts.onSuccess(result.orderId);
      return;
    }

    if (result.status === 'fallback_sandbox') {
      setPendingCheckout({
        orderId,
        title: opts.title,
        subtitle: opts.subtitle,
        amount: opts.amount,
        onSuccess: () => opts.onSuccess(orderId),
      });
      return;
    }

    notify(result.message || 'Payment failed or cancelled.');
  };

  const handleBuyMinutes = (pack: MinutePack) => {
    initiateCashfreeCheckout({
      title: `${pack.minutes} Mins Consultation Pack`,
      subtitle: 'Instant wallet top-up',
      amount: pack.price,
      onSuccess: (orderId) => {
        setMinutesBalance((m) => m + pack.minutes);
        setOrders((p) => [
          {
            id: orderId,
            title: `${pack.minutes} Mins Consultation Pack`,
            category: 'Minutes',
            amount: pack.price,
            date: todayStr,
            status: 'Active',
          },
          ...p,
        ]);
        notify(`+${pack.minutes} consultation minutes added!`);
      },
    });
  };

  const handleBuySubscription = (plan: SubscriptionPlan) => {
    const finalPrice =
      plan.id === 'monthly' && couponApplied ? Math.round(plan.price * 0.8) : plan.price;
    initiateCashfreeCheckout({
      title: `Sanatan Plus • ${plan.name}`,
      subtitle: `Unlimited AI Astrologers (${plan.durationLabel}) + ${plan.freeReports} Free Reports`,
      amount: finalPrice,
      onSuccess: (orderId) => {
        setActivePlan(plan.id);
        setFreeReportCredits((c) => c + plan.freeReports);
        setMinutesBalance((m) => m + plan.bonusMinutes);
        setOrders((p) => [
          {
            id: orderId,
            title: `Sanatan Plus ${plan.name} (Unlimited AI Chat)`,
            category: 'Subscription',
            amount: finalPrice,
            date: todayStr,
            status: 'Active',
          },
          ...p,
        ]);
        notify(`${plan.name} Activated! Unlimited AI Astrologer Chat unlocked.`);
      },
    });
  };

  const handleBuyReport = (report: ReportItem, useFreeCredit: boolean) => {
    if (useFreeCredit && freeReportCredits > 0) {
      setFreeReportCredits((c) => c - 1);
      setOrders((p) => [
        {
          id: `ORD-${Date.now().toString().slice(-4)}`,
          title: report.title,
          category: 'Report',
          amount: 0,
          usedFreeCredit: true,
          date: todayStr,
          status: 'Delivered',
        },
        ...p,
      ]);
      notify(`"${report.title}" unlocked FREE!`);
      return;
    }

    initiateCashfreeCheckout({
      title: report.title,
      subtitle: `${report.pages} Pages Personalized PDF`,
      amount: report.price,
      onSuccess: (orderId) => {
        setOrders((p) => [
          {
            id: orderId,
            title: report.title,
            category: 'Report',
            amount: report.price,
            date: todayStr,
            status: 'Delivered',
          },
          ...p,
        ]);
        notify(`Purchased "${report.title}" for ₹${report.price}!`);
      },
    });
  };

  const handleBuyQuestionPack = (pack: QuestionPack) => {
    initiateCashfreeCheckout({
      title: pack.name,
      subtitle: `${pack.questionsCount} Question Credits`,
      amount: pack.price,
      onSuccess: (orderId) => {
        setQuestionCredits((q) => q + pack.questionsCount);
        setOrders((p) => [
          {
            id: orderId,
            title: pack.name,
            category: 'Question Pack',
            amount: pack.price,
            date: todayStr,
            status: 'Active',
          },
          ...p,
        ]);
        notify(`${pack.questionsCount} Question Credits added!`);
      },
    });
  };

  const handleOrderRemedy = (item: RemedyItem) => {
    initiateCashfreeCheckout({
      title: item.name,
      subtitle: item.type === 'pooja' ? 'Vedic Sankalp Pooja' : 'Lab Certified Gemstone',
      amount: item.price,
      onSuccess: (orderId) => {
        setOrders((p) => [
          {
            id: orderId,
            title: item.name,
            category: item.type === 'pooja' ? 'Pooja' : 'Gemstone',
            amount: item.price,
            date: todayStr,
            status: item.type === 'pooja' ? 'Scheduled' : 'Delivered',
          },
          ...p,
        ]);
        notify(
          item.type === 'pooja'
            ? `${item.name} scheduled!`
            : `${item.name} ordered with Lab Certificate!`
        );
      },
    });
  };

  const handleStartChatSession = (astro: Astrologer) => {
    const usedFreeStreakQ = !hasUnlimitedAi && effectiveStreakQuestions > 0;
    if (usedFreeStreakQ) {
      setStreakFreeQuestions((q) => Math.max(0, q - 1));
      notify(`1 Free Streak Question used (${effectiveStreakQuestions - 1} left today).`);
    } else if (!hasUnlimitedAi) {
      setMinutesBalance((m) => Math.max(0, m - 1));
    }
    setOrders((p) => [
      {
        id: `ORD-${Date.now().toString().slice(-4)}`,
        title: `Chat with ${astro.name}${
          hasUnlimitedAi
            ? ' (Unlimited Pass)'
            : usedFreeStreakQ
            ? ' (Free Streak Q)'
            : ''
        }`,
        category: 'Chat',
        amount: hasUnlimitedAi || usedFreeStreakQ ? 0 : astro.pricePerMin,
        date: todayStr,
        status: 'Active',
      },
      ...p,
    ]);
  };

  const handleClaimDailyStreak = (amount: number, freeQuestions: number) => {
    setStreakClaimedToday(true);
    setStreakWallet((w) => w + amount);
    setStreakFreeQuestions(freeQuestions);
    setStreakFreeQuestionsDate(getLocalDateKey());
    notify(
      `Day ${streakDay} Claimed! +₹${amount} & +${freeQuestions} Free ${
        freeQuestions === 1 ? 'Question' : 'Questions'
      } (expires 12:00 AM).`
    );
  };

  const handleClaimMantra = () => {
    if (mantraClaimed) return;
    setMantraClaimed(true);
    setStreakWallet((w) => w + 1);
    notify('Mantra Jaap completed! +₹1 added to Streak Wallet.');
  };

  const tabs: { id: TabId; label: string; icon: AppIconName }[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'reports', label: 'Reports', icon: 'reports' },
    { id: 'remedy', label: 'Remedy', icon: 'remedy' },
    { id: 'bhagya', label: 'Bhagya', icon: 'bhagya' },
    { id: 'profile', label: 'Profile', icon: 'profile' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ExpoStatusBar style="dark" />
      <StatusBar barStyle="dark-content" />

      {showSplash && (
        <SplashScreen
          onComplete={() => {
            setShowSplash(false);
            if (!streakClaimedToday) {
              setShowStreakModal(true);
            }
          }}
        />
      )}

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}>
            <AppIcon name="sun" size={16} color={colors.primary} />
          </View>
          <Text style={styles.brandPrimary}>Sanatan</Text>
          <Text style={styles.brandInk}>Astro</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() => setShowMinutesModal(true)}
            style={styles.minutesPill}
            activeOpacity={0.85}
            accessibilityLabel="Buy consultation minutes"
          >
            <AppIcon name="wallet" size={16} color={colors.primary} />
            <Text style={styles.minutesText}>{minutesBalance}m</Text>
            <View style={styles.minutesPlus}>
              <AppIcon name="plus" size={16} color={colors.inkInverse} strokeWidth={2.2} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('remedy')}
            style={styles.chatCircle}
            activeOpacity={0.85}
            accessibilityLabel="Open Remedy AI chat"
          >
            <AppIcon name="ai" size={16} color={colors.ink} />
          </TouchableOpacity>
        </View>
      </View>

      {toast && (
        <View style={styles.toast}>
          <AppIcon name="check" size={16} color={colors.successSoft} />
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      )}

      {/* Main Content */}
      <View style={{ flex: 1 }}>
        {activeTab === 'home' && (
          <HomeTab
            onOpenStory={(s) => setActiveStory(s)}
            onSelectAstrologer={(astro, mode) => setSelectedAstro({ astro, mode })}
            onNavigateTab={setActiveTab}
            couponApplied={couponApplied}
            onApplyCoupon={() => {
              setCouponApplied(true);
              notify('Coupon Astro20 applied! 20% off first month.');
            }}
            streakDay={streakDay}
            streakClaimedToday={streakClaimedToday}
            streakWallet={streakWallet}
            streakFreeQuestions={effectiveStreakQuestions}
            onOpenStreakModal={() => setShowStreakModal(true)}
          />
        )}
        {activeTab === 'reports' && (
          <ReportsTab
            activePlan={activePlan}
            freeReportCredits={freeReportCredits}
            couponApplied={couponApplied}
            onBuySubscription={handleBuySubscription}
            onBuyReport={handleBuyReport}
            onBuyQuestionPack={handleBuyQuestionPack}
          />
        )}
        {activeTab === 'remedy' && <RemedyTab onOrderRemedy={handleOrderRemedy} />}
        {activeTab === 'bhagya' && <BhagyaTab onNavigateHome={() => setActiveTab('home')} />}
        {activeTab === 'profile' && (
          <ProfileTab
            minutesBalance={minutesBalance}
            activePlan={activePlan}
            freeReportCredits={freeReportCredits}
            questionCredits={questionCredits}
            couponApplied={couponApplied}
            orders={orders}
            onBuyMinutes={handleBuyMinutes}
            onBuySubscription={handleBuySubscription}
            streakDay={streakDay}
            streakClaimedToday={streakClaimedToday}
            streakWallet={streakWallet}
            streakFreeQuestions={effectiveStreakQuestions}
            mantraClaimed={mantraClaimed}
            onOpenStreakModal={() => setShowStreakModal(true)}
            onClaimMantra={handleClaimMantra}
          />
        )}
      </View>

      {/* Bottom Tab Bar */}
      <View style={styles.tabBar}>
        {tabs.map((t) => {
          const active = activeTab === t.id;
          return (
            <TouchableOpacity
              key={t.id}
              onPress={() => setActiveTab(t.id)}
              style={styles.tabItem}
              activeOpacity={0.75}
              accessibilityLabel={t.label}
            >
              <View style={[styles.tabIndicator, active && styles.tabIndicatorActive]} />
              <AppIcon
                name={t.icon}
                size={20}
                color={active ? colors.primary : colors.inkMuted}
              />
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{t.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Modals */}
      <BuyMinutesModal
        visible={showMinutesModal}
        minutesBalance={minutesBalance}
        activePlan={activePlan}
        couponApplied={couponApplied}
        onClose={() => setShowMinutesModal(false)}
        onBuyMinutes={handleBuyMinutes}
        onBuySubscription={handleBuySubscription}
      />
      <StoryModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onGoToBhagya={() => setActiveTab('bhagya')}
      />
      <AstrologerModal
        astrologer={selectedAstro?.astro ?? null}
        initialMode={selectedAstro?.mode ?? 'profile'}
        minutesBalance={minutesBalance}
        hasUnlimitedAi={hasUnlimitedAi}
        streakFreeQuestions={effectiveStreakQuestions}
        onClose={() => setSelectedAstro(null)}
        onStartChatSession={handleStartChatSession}
        onOpenBuyMinutes={() => {
          setSelectedAstro(null);
          setShowMinutesModal(true);
        }}
      />
      <CashfreeCheckoutModal
        checkout={pendingCheckout}
        onClose={() => setPendingCheckout(null)}
      />
      <DailyStreakModal
        visible={showStreakModal}
        activeDay={streakDay}
        alreadyClaimed={streakClaimedToday}
        onClaim={handleClaimDailyStreak}
        onClose={() => setShowStreakModal(false)}
        onGoToProfileStreak={() => setActiveTab('profile')}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 28) + 4 : 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  brandMark: {
    width: 28,
    height: 28,
    borderRadius: radii.sm,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
  },
  brandPrimary: { color: colors.primary, fontSize: 19, fontWeight: '800', letterSpacing: -0.4 },
  brandInk: { color: colors.ink, fontSize: 19, fontWeight: '700', letterSpacing: -0.4 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  minutesPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    paddingLeft: 10,
    paddingRight: 4,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  minutesText: { color: colors.ink, fontSize: 12, fontWeight: '700' },
  minutesPlus: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toast: {
    position: 'absolute',
    top: 64,
    left: spacing.lg,
    right: spacing.lg,
    zIndex: 40,
    backgroundColor: colors.obsidian,
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
    borderRadius: radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...shadows.elevated,
  },
  toastText: { color: colors.inkInverse, fontSize: 12.5, fontWeight: '600', textAlign: 'center' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 8,
    paddingHorizontal: 6,
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 3, paddingTop: 6 },
  tabIndicator: {
    width: 20,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: 'transparent',
    marginBottom: 2,
  },
  tabIndicatorActive: {
    backgroundColor: colors.primary,
  },
  tabLabel: { color: colors.inkMuted, fontSize: 11, fontWeight: '600' },
  tabLabelActive: { color: colors.primary, fontWeight: '700' },
});
