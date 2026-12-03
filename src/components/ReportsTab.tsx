import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { QUESTION_PACKS, REPORTS, SUBSCRIPTION_PLANS } from '../data/mockData';
import { QuestionPack, ReportItem, SubscriptionPlan, SubscriptionPlanId } from '../types';
import { colors } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';

interface ReportsTabProps {
  activePlan: SubscriptionPlanId | null;
  freeReportCredits: number;
  couponApplied: boolean;
  onBuySubscription: (plan: SubscriptionPlan) => void;
  onBuyReport: (report: ReportItem, useFreeCredit: boolean) => void;
  onBuyQuestionPack: (pack: QuestionPack) => void;
}

type CategoryTab = 'all' | 'foryou' | 'monthly' | 'onetime';

const REPORT_QUESTIONS: Record<string, string[]> = {
  'rep-janam-kundli': [
    'Which Mahadasha & Antardasha is shaping my next 5 years?',
    'What Rajyogas, Manglik or Sade Sati patterns exist in my Kundli?',
    'Which career, mantra, and gemstone align best with my Lagna?',
  ],
  'rep-love-marriage': [
    'When is my strongest window for marriage or commitment?',
    'What traits and direction does my 7th house indicate for my partner?',
    'Are there any Manglik or Nadi Dosha remedies I should follow?',
  ],
};

const DEFAULT_QUESTIONS = [
  'What planetary transits are influencing this area of my life?',
  'Which upcoming months bring the highest alignment and luck?',
  'What simple Vedic remedies will clear karmic blockages?',
];

export const ReportsTab: React.FC<ReportsTabProps> = ({
  activePlan,
  freeReportCredits,
  couponApplied,
  onBuySubscription,
  onBuyReport,
  onBuyQuestionPack,
}) => {
  const [category, setCategory] = useState<CategoryTab>('all');
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);
  const [showSamplePreview, setShowSamplePreview] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<SubscriptionPlanId>('monthly');

  const selectedPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ?? SUBSCRIPTION_PLANS[0];
  const subPrice =
    selectedPlan.id === 'monthly' && couponApplied
      ? Math.round(selectedPlan.price * 0.8)
      : selectedPlan.price;

  const featuredReport = REPORTS[1]; // Vivah & Love Compatibility / Marriage Report

  const visibleReports =
    category === 'foryou'
      ? REPORTS.filter((r) => r.popular)
      : REPORTS;

  const categories: { id: CategoryTab; label: string; icon: AppIconName }[] = [
    { id: 'all', label: 'All Reports', icon: 'book' },
    { id: 'foryou', label: 'For you', icon: 'clock' },
    { id: 'monthly', label: 'Monthly', icon: 'crown' },
    { id: 'onetime', label: 'One Time', icon: 'calendar' },
  ];

  // ================= DETAIL SCREEN (References 1 & 2) =================
  if (selectedReport) {
    const questions = REPORT_QUESTIONS[selectedReport.id] ?? DEFAULT_QUESTIONS;
    const otherReports = REPORTS.filter((r) => r.id !== selectedReport.id).slice(0, 3);

    return (
      <View style={styles.detailRoot}>
        {/* Top Bar */}
        <View style={styles.detailTopBar}>
          <TouchableOpacity
            onPress={() => setSelectedReport(null)}
            style={styles.backIconBtn}
            accessibilityLabel="Back to reports"
          >
            <AppIcon name="arrowLeft" size={20} color="#111827" />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.detailTopTitle}>Reports</Text>
            <Text style={styles.detailTopSub}>Based on your kundli</Text>
          </View>
          <TouchableOpacity
            onPress={() => setShowSamplePreview(true)}
            style={styles.previewPillBtn}
          >
            <Text style={styles.previewPillText}>Preview</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 120 }}
        >
          {/* Centered Arched Illustration + Preview Pill */}
          <View style={{ alignItems: 'center', gap: 10 }}>
            <View style={styles.heroArch}>
              <AppIcon name="book" size={48} color="#EA580C" />
            </View>

            <TouchableOpacity
              onPress={() => setShowSamplePreview(true)}
              style={styles.samplePill}
            >
              <AppIcon name="eye" size={16} color="#78350F" />
              <Text style={styles.samplePillText}>Preview sample report</Text>
            </TouchableOpacity>

            <Text style={styles.detailReportTitle}>{selectedReport.title}</Text>
            <Text style={styles.detailReportSub}>{selectedReport.shortDesc}</Text>
            <Text style={styles.availLang}>
              Available in: <Text style={{ fontWeight: '700' }}>Hindi, English, Sanskrit +6</Text>
            </Text>
          </View>

          {/* FIND ANSWERS TO Card */}
          <View style={styles.answersCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <AppIcon name="book" size={16} color="#111827" />
              <Text style={styles.kickerTitle}>FIND ANSWERS TO</Text>
            </View>
            {questions.map((q, idx) => (
              <View key={idx} style={styles.questionRow}>
                <View style={styles.qMarkBox}>
                  <AppIcon name="help" size={16} color="#D97706" />
                </View>
                <Text style={styles.questionText}>{q}</Text>
              </View>
            ))}
          </View>

          {/* WHAT USERS FOUND IN THEIR REPORT */}
          <View style={{ gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <AppIcon name="chat" size={16} color="#111827" />
              <Text style={styles.kickerTitle}>WHAT USERS FOUND IN THEIR REPORT</Text>
            </View>
            <View style={styles.testimonialCard}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={styles.initialCircle}>
                  <Text style={{ fontWeight: '800', color: '#4B5563' }}>N</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 14, fontWeight: '800', color: '#111827' }}>
                    Neha Kulkarni
                  </Text>
                  <Text style={{ fontSize: 11, color: '#6B7280' }}>
                    {selectedReport.category} • Pune, Maharashtra
                  </Text>
                </View>
              </View>
              <Text style={styles.quoteText}>{selectedReport.sampleInsight}</Text>
              <View style={styles.quoteTag}>
                <Text style={styles.quoteTagText}>{selectedReport.category.toUpperCase()}</Text>
              </View>
            </View>
          </View>

          {/* Users also bought */}
          <View style={{ gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <AppIcon name="reports" size={20} color="#B45309" />
              <View>
                <Text style={{ fontSize: 15, fontWeight: '800', color: '#111827' }}>
                  Users also bought
                </Text>
                <Text style={{ fontSize: 11, color: '#6B7280' }}>
                  Customers who bought this report also liked
                </Text>
              </View>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12 }}
            >
              {otherReports.map((other) => (
                <TouchableOpacity
                  key={other.id}
                  onPress={() => setSelectedReport(other)}
                  style={styles.alsoBoughtCard}
                >
                  <View style={styles.smallArch}>
                    <AppIcon name="book" size={24} color="#EA580C" />
                  </View>
                  <Text style={styles.alsoTitle} numberOfLines={2}>
                    {other.title}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                    <View style={styles.unlockChip}>
                      <AppIcon name="lock" size={16} color="#4B5563" />
                      <Text style={styles.unlockText}>₹{other.price}</Text>
                    </View>
                    <View style={styles.unlockChip}>
                      <Text style={styles.unlockText}>Onetime</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </ScrollView>

        {/* Sticky Bottom Purchase Bar */}
        <View style={styles.stickyBar}>
          <View style={styles.trustStrip}>
            <AppIcon name="check" size={16} color="#2563EB" />
            <Text style={styles.trustStripText}>41,227+ reports generated</Text>
          </View>
          <View style={styles.buyBarRow}>
            <View>
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>50% off</Text>
              </View>
              <Text style={styles.stickyPrice}>₹{selectedReport.price}</Text>
              <Text style={styles.stickyStrike}>Price ₹299</Text>
            </View>

            <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
              {freeReportCredits > 0 && (
                <TouchableOpacity
                  onPress={() => onBuyReport(selectedReport, true)}
                  style={[styles.buyNowGreen, { backgroundColor: '#F97316' }]}
                >
                  <Text style={styles.buyNowText}>Claim FREE</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => onBuyReport(selectedReport, false)}
                style={styles.buyNowGreen}
              >
                <Text style={styles.buyNowText}>Buy Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Sample Preview Modal */}
        <Modal visible={showSamplePreview} animationType="fade" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.modalTitle}>Sample Report Preview</Text>
                <TouchableOpacity onPress={() => setShowSamplePreview(false)}>
                  <AppIcon name="close" size={20} color="#374151" />
                </TouchableOpacity>
              </View>
              <Text style={styles.modalSub}>{selectedReport.title}</Text>
              <Text style={styles.modalBody}>{selectedReport.fullDesc}</Text>
              <View style={{ gap: 6 }}>
                <Text style={{ fontWeight: '800', color: '#111827', fontSize: 12 }}>
                  What’s Included ({selectedReport.pages} Pages PDF):
                </Text>
                {selectedReport.includes.map((inc) => (
                  <View key={inc} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <AppIcon name="check" size={16} color="#16A34A" />
                    <Text style={{ color: '#374151', fontSize: 12 }}>{inc}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.sampleBox}>
                <Text style={{ color: '#92400E', fontSize: 12, fontStyle: 'italic' }}>
                  {selectedReport.sampleInsight}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowSamplePreview(false)}
                style={styles.buyNowGreen}
              >
                <Text style={styles.buyNowText}>Close Preview</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  // ================= LIST SCREEN (Reference 3) =================
  return (
    <ScrollView
      style={styles.listRoot}
      contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 32 }}
    >
      {/* Header */}
      <View style={styles.rowBetween}>
        <Text style={styles.pageHeading}>Reports</Text>
        {freeReportCredits > 0 && (
          <View style={styles.creditPill}>
            <Text style={styles.creditPillText}>{freeReportCredits} Free Report Credit</Text>
          </View>
        )}
      </View>

      {/* BASED ON YOUR KUNDLI Hero Section */}
      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={styles.kundliKicker}>BASED ON YOUR KUNDLI</Text>
          <View style={styles.greenDot} />
        </View>
        <Text style={styles.personalizedTitle}>Aarav, This report is for you</Text>

        <TouchableOpacity
          onPress={() => setSelectedReport(featuredReport)}
          style={styles.featuredCard}
        >
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={styles.featuredThumb}>
              <AppIcon name="sparkles" size={32} color="#D97706" />
              <View style={styles.fromChartsBar}>
                <Text style={styles.fromChartsText}>FROM CHARTS</Text>
              </View>
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <View style={styles.rowBetween}>
                <Text style={styles.cardHeading} numberOfLines={1}>
                  {featuredReport.title}
                </Text>
                <AppIcon name="chevronRight" size={16} color="#6B7280" />
              </View>
              <Text style={styles.metaLine}>Onetime • 20.3K+ orders</Text>
              <Text style={styles.subLine} numberOfLines={1}>
                {featuredReport.shortDesc}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <Text style={styles.priceBold}>₹{featuredReport.price}</Text>
                <Text style={styles.strikeSmall}>₹299</Text>
                <View style={styles.offPill}>
                  <Text style={styles.offPillText}>50% off</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.chartNoteBar}>
            <AppIcon name="sparkles" size={16} color="#B45309" />
            <Text style={styles.chartNoteText}>Venus &amp; 7th House alignment active</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Guidance by category (4 tiles matching Reference 3) */}
      <View style={{ gap: 10 }}>
        <Text style={styles.sectionHeading}>Guidance by category</Text>
        <View style={styles.catGrid}>
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setCategory(cat.id)}
                style={styles.catItem}
              >
                <View style={[styles.catTile, active && styles.catTileActive]}>
                  <AppIcon
                    name={cat.icon}
                    size={24}
                    color={active ? '#9A3412' : '#D97706'}
                  />
                </View>
                <Text style={[styles.catLabel, active && { color: '#111827', fontWeight: '800' }]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Subscription Section (Monthly / Quarterly / Yearly with 2+ Free Reports) */}
      {category === 'monthly' && (
        <View style={styles.subCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <AppIcon name="crown" size={16} color="#FACC15" />
            <Text style={styles.subBadge}>SANATAN PLUS SUBSCRIPTION</Text>
          </View>
          <Text style={styles.subTitle}>
            Get {selectedPlan.freeReports} Reports FREE + {selectedPlan.bonusMinutes} Bonus Mins
          </Text>
          <View style={styles.planSegment}>
            {SUBSCRIPTION_PLANS.map((plan) => {
              const active = selectedPlanId === plan.id;
              return (
                <TouchableOpacity
                  key={plan.id}
                  onPress={() => setSelectedPlanId(plan.id)}
                  style={[styles.planSegBtn, active && styles.planSegActive]}
                >
                  <Text style={[styles.planSegText, active && { color: '#111827' }]}>
                    {plan.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.subFooter}>
            {activePlan ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <AppIcon name="check" size={16} color="#86EFAC" />
                <Text style={{ color: '#86EFAC', fontSize: 13, fontWeight: '700' }}>
                  {activePlan.toUpperCase()} Active • {freeReportCredits} Free Reports Left
                </Text>
              </View>
            ) : (
              <View>
                <Text style={styles.subPrice}>
                  ₹{subPrice}{' '}
                  <Text style={{ color: '#DDD6FE', fontSize: 12 }}>/{selectedPlan.durationLabel}</Text>
                </Text>
                <Text style={{ color: '#86EFAC', fontSize: 10, fontWeight: '700' }}>
                  {selectedPlan.id === 'monthly' && couponApplied
                    ? 'Astro20 applied (20% OFF)'
                    : selectedPlan.tag ?? 'Instant Activation'}
                </Text>
              </View>
            )}
            {!activePlan && (
              <TouchableOpacity
                onPress={() => onBuySubscription(selectedPlan)}
                style={styles.subBtn}
              >
                <Text style={styles.subBtnText}>Subscribe</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}

      {/* Reports List Cards */}
      <View style={{ gap: 12 }}>
        {visibleReports.map((rep) => (
          <TouchableOpacity
            key={rep.id}
            onPress={() => setSelectedReport(rep)}
            style={styles.reportRowCard}
          >
            <View style={styles.rowArchThumb}>
              <AppIcon name="book" size={24} color="#EA580C" />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <View style={styles.rowBetween}>
                <Text style={styles.cardHeading} numberOfLines={1}>
                  {rep.title}
                </Text>
                <AppIcon name="chevronRight" size={16} color="#6B7280" />
              </View>
              <Text style={styles.metaLine}>Onetime • {rep.pages} Pages PDF</Text>
              <Text style={styles.subLine} numberOfLines={1}>
                {rep.shortDesc}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <Text style={styles.priceBold}>₹{rep.price}</Text>
                <Text style={styles.strikeSmall}>₹299</Text>
                <View style={styles.offPill}>
                  <Text style={styles.offPillText}>50% off</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Questions Packs */}
      <View style={{ gap: 10, marginTop: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <AppIcon name="help" size={20} color="#111827" />
          <Text style={styles.sectionHeading}>Ask-an-Astrologer Question Packs</Text>
        </View>
        {QUESTION_PACKS.map((pack) => (
          <View key={pack.id} style={styles.packCard}>
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={styles.cardHeading}>{pack.name}</Text>
              <Text style={styles.subLine}>{pack.desc}</Text>
              <Text style={styles.priceBold}>
                ₹{pack.price}{' '}
                <Text style={styles.strikeSmall}>₹{pack.originalPrice}</Text>
              </Text>
            </View>
            <TouchableOpacity onPress={() => onBuyQuestionPack(pack)} style={styles.packBuyBtn}>
              <Text style={styles.packBuyText}>Buy Pack</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // List Screen (Warm Sandalwood/Parchment theme)
  listRoot: { flex: 1, backgroundColor: colors.canvas },
  pageHeading: { color: '#111827', fontSize: 26, fontWeight: '900' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  creditPill: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  creditPillText: { color: '#15803D', fontSize: 11, fontWeight: '800' },
  kundliKicker: { color: '#4B5563', fontSize: 11, fontWeight: '800', letterSpacing: 0.8 },
  greenDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#16A34A' },
  personalizedTitle: { color: '#111827', fontSize: 18, fontWeight: '800' },
  featuredCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  featuredThumb: {
    width: 92,
    height: 104,
    borderRadius: 14,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fromChartsBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(17,24,39,0.75)',
    paddingVertical: 3,
    alignItems: 'center',
  },
  fromChartsText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  cardHeading: { color: '#111827', fontSize: 15, fontWeight: '800', flex: 1, marginRight: 6 },
  metaLine: { color: '#6B7280', fontSize: 11, fontWeight: '600' },
  subLine: { color: '#4B5563', fontSize: 12 },
  priceBold: { color: '#111827', fontSize: 16, fontWeight: '900' },
  strikeSmall: { color: '#9CA3AF', fontSize: 12, textDecorationLine: 'line-through' },
  offPill: { backgroundColor: '#16A34A', paddingHorizontal: 7, paddingVertical: 2, borderRadius: 99 },
  offPillText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  chartNoteBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  chartNoteText: { color: '#374151', fontSize: 12, fontWeight: '600' },
  sectionHeading: { color: '#111827', fontSize: 17, fontWeight: '800' },
  catGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  catItem: { flex: 1, alignItems: 'center', gap: 6 },
  catTile: {
    width: '100%',
    height: 68,
    borderRadius: 16,
    backgroundColor: '#EDE4D5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  catTileActive: {
    backgroundColor: '#FDE68A',
    borderWidth: 2,
    borderColor: '#D97706',
  },
  catLabel: { color: '#4B5563', fontSize: 11, fontWeight: '600', textAlign: 'center' },
  reportRowCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  rowArchThumb: {
    width: 82,
    height: 92,
    borderRadius: 14,
    backgroundColor: '#FAF5EE',
    borderWidth: 1,
    borderColor: '#E5DEC9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subCard: { backgroundColor: '#2E1065', borderRadius: 18, padding: 16, gap: 10 },
  subBadge: { color: '#FACC15', fontSize: 10, fontWeight: '800' },
  subTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  planSegment: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 10,
    padding: 3,
  },
  planSegBtn: { flex: 1, paddingVertical: 6, borderRadius: 8, alignItems: 'center' },
  planSegActive: { backgroundColor: '#FACC15' },
  planSegText: { color: '#E9D5FF', fontSize: 12, fontWeight: '800' },
  subFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
  },
  subPrice: { color: '#FACC15', fontSize: 20, fontWeight: '800' },
  subBtn: { backgroundColor: '#FACC15', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12 },
  subBtnText: { color: '#111827', fontWeight: '800', fontSize: 12 },
  packCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  packBuyBtn: { backgroundColor: '#F97316', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  packBuyText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },

  // Detail Screen (References 1 & 2)
  detailRoot: { flex: 1, backgroundColor: '#EFE6D5' },
  detailTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F5EFE6',
    borderBottomWidth: 1,
    borderBottomColor: '#E5DEC9',
  },
  backIconBtn: { padding: 4 },
  detailTopTitle: { color: '#111827', fontSize: 16, fontWeight: '800' },
  detailTopSub: { color: '#6B7280', fontSize: 11 },
  previewPillBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D6C7B2',
    backgroundColor: '#FAF5EE',
  },
  previewPillText: { color: '#78350F', fontSize: 12, fontWeight: '700' },
  heroArch: {
    width: 150,
    height: 150,
    borderTopLeftRadius: 75,
    borderTopRightRadius: 75,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    backgroundColor: '#FAF5EE',
    borderWidth: 3,
    borderColor: '#D6C7B2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  samplePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: '#E8DCCB',
    borderWidth: 1,
    borderColor: '#D6C7B2',
  },
  samplePillText: { color: '#78350F', fontSize: 12, fontWeight: '700' },
  detailReportTitle: { color: '#111827', fontSize: 22, fontWeight: '900', textAlign: 'center' },
  detailReportSub: { color: '#4B5563', fontSize: 13, textAlign: 'center' },
  availLang: { color: '#4B5563', fontSize: 12 },
  answersCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    gap: 12,
  },
  kickerTitle: { color: '#1F2937', fontSize: 12, fontWeight: '800', letterSpacing: 0.6 },
  questionRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  qMarkBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questionText: { flex: 1, color: '#1F2937', fontSize: 13, lineHeight: 19, fontWeight: '500' },
  testimonialCard: {
    backgroundColor: '#EAE0CE',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D6C7B2',
    padding: 16,
    gap: 10,
  },
  initialCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D6C7B2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quoteText: { color: '#1F2937', fontSize: 13, fontStyle: 'italic', lineHeight: 20 },
  quoteTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCCEB8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  quoteTagText: { color: '#78350F', fontSize: 10, fontWeight: '800' },
  alsoBoughtCard: {
    width: 155,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    gap: 8,
  },
  smallArch: {
    height: 90,
    borderTopLeftRadius: 45,
    borderTopRightRadius: 45,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: '#FAF5EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alsoTitle: { color: '#111827', fontSize: 12, fontWeight: '800', minHeight: 32 },
  unlockChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  unlockText: { color: '#374151', fontSize: 10, fontWeight: '700' },
  stickyBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F5EFE6',
    borderTopWidth: 1,
    borderTopColor: '#D6C7B2',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 8,
  },
  trustStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  trustStripText: { color: '#2563EB', fontSize: 12, fontWeight: '700' },
  buyBarRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  discountBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#16A34A',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
  },
  discountText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800' },
  stickyPrice: { color: '#111827', fontSize: 22, fontWeight: '900' },
  stickyStrike: { color: '#6B7280', fontSize: 11, textDecorationLine: 'line-through' },
  buyNowGreen: {
    flex: 1,
    backgroundColor: '#15803D',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyNowText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: 18,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  modalTitle: { color: '#111827', fontSize: 16, fontWeight: '800' },
  modalSub: { color: '#EA580C', fontSize: 13, fontWeight: '700' },
  modalBody: { color: '#374151', fontSize: 13, lineHeight: 19 },
  sampleBox: { backgroundColor: '#FEF3C7', padding: 12, borderRadius: 12 },
});
