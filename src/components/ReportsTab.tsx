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
import { colors, fonts, radii, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';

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

  const priceFor = (plan: SubscriptionPlan) =>
    plan.id === 'monthly' && couponApplied ? Math.round(plan.price * 0.8) : plan.price;

  const featuredReport = REPORTS[1]; // Vivah & Love Compatibility / Marriage Report

  const visibleReports =
    category === 'foryou'
      ? REPORTS.filter((r) => r.popular)
      : REPORTS;

  const categories: { id: CategoryTab; label: string }[] = [
    { id: 'all', label: 'Sab reports' },
    { id: 'foryou', label: 'Aapke liye' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'onetime', label: 'One time' },
  ];

  // ================= DETAIL SCREEN =================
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
            <AppIcon name="arrowLeft" size={20} color={colors.ink} />
          </TouchableOpacity>
          <Text style={styles.detailTopTitle}>Reports</Text>
          <TouchableOpacity onPress={() => setShowSamplePreview(true)} hitSlop={8}>
            <Text style={styles.textLink}>See a sample</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, gap: 26, paddingBottom: 140 }}
        >
          {/* Title block */}
          <View style={{ gap: 8 }}>
            <Text style={styles.eyebrow}>{selectedReport.category}  ·  {selectedReport.pages} page PDF</Text>
            <Text style={styles.detailReportTitle}>{selectedReport.title}</Text>
            <Text style={styles.detailReportSub}>{selectedReport.shortDesc}</Text>
            <Text style={styles.availLang}>
              Hindi, English, Sanskrit aur 6 aur bhashaon mein
            </Text>
          </View>

          {/* Questions answered */}
          <View style={{ gap: 14 }}>
            <Text style={styles.sectionHeading}>Is report mein aapko milega</Text>
            {questions.map((q, idx) => (
              <View key={idx} style={styles.questionRow}>
                <Text style={styles.questionNum}>{idx + 1}</Text>
                <Text style={styles.questionText}>{q}</Text>
              </View>
            ))}
          </View>

          {/* Testimonial */}
          <View style={styles.quoteBlock}>
            <Text style={styles.quoteText}>“{selectedReport.sampleInsight}”</Text>
            <Text style={styles.quoteBy}>
              Neha Kulkarni, Pune
            </Text>
          </View>

          {/* Users also bought */}
          <View style={{ gap: 12 }}>
            <Text style={styles.sectionHeading}>Log yeh bhi padhte hain</Text>
            <View style={styles.listCard}>
              {otherReports.map((other, idx) => (
                <TouchableOpacity
                  key={other.id}
                  onPress={() => setSelectedReport(other)}
                  style={[styles.listRow, idx > 0 && styles.listRowDivider]}
                >
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={styles.cardHeading} numberOfLines={1}>
                      {other.title}
                    </Text>
                    <Text style={styles.metaLine}>One time  ·  ₹{other.price}</Text>
                  </View>
                  <AppIcon name="chevronRight" size={16} color={colors.inkMuted} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Sticky Bottom Purchase Bar */}
        <View style={styles.stickyBar}>
          <View style={styles.buyBarRow}>
            <View>
              <Text style={styles.stickyPrice}>
                ₹{selectedReport.price}{' '}
                <Text style={styles.stickyStrike}>₹299</Text>
              </Text>
              <Text style={styles.stickyNote}>41,227 log bana chuke hain</Text>
            </View>

            <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
              {freeReportCredits > 0 && (
                <TouchableOpacity
                  onPress={() => onBuyReport(selectedReport, true)}
                  style={[styles.buyBtn, styles.buyBtnOutline]}
                >
                  <Text style={[styles.buyBtnText, { color: colors.primary }]}>Use free credit</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => onBuyReport(selectedReport, false)}
                style={styles.buyBtn}
              >
                <Text style={styles.buyBtnText}>Get my report</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Sample Preview Modal */}
        <Modal visible={showSamplePreview} animationType="fade" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.eyebrow}>Sample pages</Text>
                <TouchableOpacity onPress={() => setShowSamplePreview(false)} hitSlop={8}>
                  <AppIcon name="close" size={20} color={colors.inkSecondary} />
                </TouchableOpacity>
              </View>
              <Text style={styles.modalTitle}>{selectedReport.title}</Text>
              <Text style={styles.modalBody}>{selectedReport.fullDesc}</Text>
              <View style={{ gap: 6 }}>
                <Text style={styles.modalLabel}>
                  Andar kya hai ({selectedReport.pages} pages)
                </Text>
                {selectedReport.includes.map((inc) => (
                  <View key={inc} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <AppIcon name="check" size={16} color={colors.success} strokeWidth={1.6} />
                    <Text style={styles.modalItem}>{inc}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.sampleBox}>
                <Text style={styles.sampleText}>{selectedReport.sampleInsight}</Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowSamplePreview(false)}
                style={[styles.buyBtn, { flex: 0 }]}
              >
                <Text style={styles.buyBtnText}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    );
  }

  // ================= LIST SCREEN =================
  return (
    <ScrollView
      style={styles.listRoot}
      contentContainerStyle={{ padding: 20, gap: 28, paddingBottom: 40 }}
    >
      {/* Header */}
      <View style={{ gap: 4 }}>
        <Text style={styles.eyebrow}>Aapki kundli, aapke sawaal</Text>
        <View style={styles.rowBetween}>
          <Text style={styles.pageHeading}>Reports</Text>
          {freeReportCredits > 0 && (
            <Text style={styles.creditText}>
              {freeReportCredits} free {freeReportCredits === 1 ? 'credit' : 'credits'} left
            </Text>
          )}
        </View>
      </View>

      {/* Featured report for this user */}
      <TouchableOpacity
        onPress={() => setSelectedReport(featuredReport)}
        style={styles.featuredCard}
        activeOpacity={0.85}
      >
        <Text style={styles.featuredKicker}>Aarav, yeh aapke liye hai</Text>
        <Text style={styles.featuredTitle}>{featuredReport.title}</Text>
        <Text style={styles.subLine} numberOfLines={2}>
          {featuredReport.shortDesc}
        </Text>
        <Text style={styles.chartNoteText}>
          Venus aur 7th house abhi ek line mein hain, isliye yeh sahi waqt hai.
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.priceBold}>₹{featuredReport.price}</Text>
          <Text style={styles.strikeSmall}>₹299</Text>
          <Text style={styles.offText}>50% off</Text>
          <View style={{ flex: 1 }} />
          <Text style={styles.textLink}>Padhiye</Text>
        </View>
      </TouchableOpacity>

      {/* Category tabs */}
      <View style={styles.catRow}>
        {categories.map((cat) => {
          const active = category === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setCategory(cat.id)}
              style={[styles.catItem, active && styles.catItemActive]}
            >
              <Text style={[styles.catLabel, active && styles.catLabelActive]}>{cat.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Subscription plans */}
      {category === 'monthly' && (
        <View style={{ gap: 12 }}>
          <View style={{ gap: 2 }}>
            <Text style={styles.eyebrow}>Sanatan Plus</Text>
            <Text style={styles.sectionHeading}>
              {selectedPlan.freeReports} reports free, plus {selectedPlan.bonusMinutes} bonus minutes
            </Text>
          </View>

          {activePlan ? (
            <View style={styles.activeNote}>
              <AppIcon name="check" size={16} color={colors.success} strokeWidth={1.6} />
              <Text style={styles.activeNoteText}>
                {activePlan.charAt(0).toUpperCase() + activePlan.slice(1)} plan chal raha hai,{' '}
                {freeReportCredits} free reports baaki
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.listCard}>
                {SUBSCRIPTION_PLANS.map((plan, idx) => {
                  const active = selectedPlanId === plan.id;
                  const price = priceFor(plan);
                  return (
                    <TouchableOpacity
                      key={plan.id}
                      onPress={() => setSelectedPlanId(plan.id)}
                      style={[
                        styles.planRow,
                        idx > 0 && styles.listRowDivider,
                        active && styles.planRowActive,
                      ]}
                    >
                      <View style={[styles.radio, active && styles.radioActive]}>
                        {active ? <View style={styles.radioDot} /> : null}
                      </View>
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text style={styles.cardHeading}>{plan.name}</Text>
                        <Text style={styles.metaLine}>
                          {plan.id === 'monthly' && couponApplied
                            ? 'Astro20 laga hua hai, 20% kam'
                            : plan.tag ?? `${plan.freeReports} free reports`}
                        </Text>
                      </View>
                      <Text style={styles.planPrice}>
                        ₹{price}
                        <Text style={styles.planPer}> /{plan.durationLabel}</Text>
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <TouchableOpacity
                onPress={() => onBuySubscription(selectedPlan)}
                style={[styles.buyBtn, { flex: 0 }]}
              >
                <Text style={styles.buyBtnText}>
                  Start {selectedPlan.name} for ₹{priceFor(selectedPlan)}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      )}

      {/* Reports list */}
      <View style={styles.listCard}>
        {visibleReports.map((rep, idx) => (
          <TouchableOpacity
            key={rep.id}
            onPress={() => setSelectedReport(rep)}
            style={[styles.reportRow, idx > 0 && styles.listRowDivider]}
          >
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.cardHeading} numberOfLines={1}>
                {rep.title}
              </Text>
              <Text style={styles.subLine} numberOfLines={2}>
                {rep.shortDesc}
              </Text>
              <View style={styles.priceRow}>
                <Text style={styles.priceBold}>₹{rep.price}</Text>
                <Text style={styles.strikeSmall}>₹299</Text>
                <Text style={styles.metaLine}>·  {rep.pages} pages</Text>
              </View>
            </View>
            <AppIcon name="chevronRight" size={16} color={colors.inkMuted} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Question packs */}
      <View style={{ gap: 12 }}>
        <View style={{ gap: 2 }}>
          <Text style={styles.eyebrow}>Seedha jyotishi se</Text>
          <Text style={styles.sectionHeading}>Ek sawaal poochiye</Text>
        </View>
        <View style={styles.listCard}>
          {QUESTION_PACKS.map((pack, idx) => (
            <View key={pack.id} style={[styles.packRow, idx > 0 && styles.listRowDivider]}>
              <View style={{ flex: 1, gap: 3 }}>
                <Text style={styles.cardHeading}>{pack.name}</Text>
                <Text style={styles.subLine}>{pack.desc}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.priceBold}>₹{pack.price}</Text>
                  <Text style={styles.strikeSmall}>₹{pack.originalPrice}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => onBuyQuestionPack(pack)} style={styles.packBuyBtn}>
                <Text style={styles.packBuyText}>Buy</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  // Shared
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  textLink: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  sectionHeading: { ...typography.h2, color: colors.ink },
  cardHeading: { ...typography.h3, color: colors.ink, flexShrink: 1 },
  metaLine: { ...typography.caption, color: colors.inkMuted },
  subLine: { ...typography.caption, color: colors.inkSecondary },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 2 },
  priceBold: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  strikeSmall: { color: colors.inkMuted, fontSize: 12, textDecorationLine: 'line-through' },
  offText: { color: colors.success, fontSize: 12, fontWeight: '600' },
  listCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  listRowDivider: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },

  // List screen
  listRoot: { flex: 1, backgroundColor: colors.canvas },
  pageHeading: { ...typography.display, color: colors.ink },
  creditText: { color: colors.success, fontSize: 12.5, fontWeight: '600' },
  featuredCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    padding: 18,
    gap: 8,
  },
  featuredKicker: { ...typography.eyebrow, color: colors.primary },
  featuredTitle: { ...typography.h1, color: colors.ink },
  chartNoteText: {
    color: colors.gold,
    fontSize: 13,
    fontStyle: 'italic',
    fontFamily: fonts.serif,
    lineHeight: 19,
  },
  catRow: {
    flexDirection: 'row',
    gap: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  catItem: {
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginBottom: -1,
  },
  catItemActive: { borderBottomColor: colors.primary },
  catLabel: { color: colors.inkMuted, fontSize: 13.5, fontWeight: '500' },
  catLabelActive: { color: colors.ink, fontWeight: '600' },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  planRowActive: { borderLeftColor: colors.primary, backgroundColor: colors.primarySoft },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: colors.inkMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioActive: { borderColor: colors.primary },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },
  planPrice: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  planPer: { color: colors.inkMuted, fontSize: 12, fontWeight: '400' },
  activeNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.successBorder,
    backgroundColor: colors.successSoft,
  },
  activeNoteText: { color: colors.success, fontSize: 13, fontWeight: '600', flex: 1 },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  packRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  packBuyBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: radii.sm,
  },
  packBuyText: { color: colors.primary, fontSize: 13, fontWeight: '600' },

  // Detail screen
  detailRoot: { flex: 1, backgroundColor: colors.canvas },
  detailTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backIconBtn: { padding: 4 },
  detailTopTitle: { flex: 1, color: colors.ink, fontSize: 15, fontWeight: '600' },
  detailReportTitle: { ...typography.display, color: colors.ink },
  detailReportSub: { ...typography.body, color: colors.inkSecondary },
  availLang: { ...typography.caption, color: colors.inkMuted },
  questionRow: { flexDirection: 'row', gap: 14, alignItems: 'flex-start' },
  questionNum: {
    fontFamily: fonts.serif,
    fontSize: 20,
    lineHeight: 22,
    color: colors.gold,
    width: 16,
  },
  questionText: { ...typography.body, flex: 1, color: colors.ink },
  quoteBlock: {
    borderLeftWidth: 2,
    borderLeftColor: colors.gold,
    paddingLeft: 16,
    gap: 8,
  },
  quoteText: {
    fontFamily: fonts.serif,
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink,
    fontStyle: 'italic',
  },
  quoteBy: { ...typography.caption, color: colors.inkMuted },
  stickyBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
  },
  buyBarRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  stickyPrice: { color: colors.ink, fontSize: 22, fontWeight: '700' },
  stickyStrike: {
    color: colors.inkMuted,
    fontSize: 13,
    fontWeight: '400',
    textDecorationLine: 'line-through',
  },
  stickyNote: { color: colors.inkMuted, fontSize: 11.5 },
  buyBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyBtnOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  buyBtnText: { color: colors.inkInverse, fontSize: 14.5, fontWeight: '600' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(42,33,27,0.55)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 20,
    gap: 12,
  },
  modalTitle: { ...typography.h1, color: colors.ink },
  modalBody: { ...typography.body, color: colors.inkSecondary },
  modalLabel: { color: colors.ink, fontSize: 13, fontWeight: '600' },
  modalItem: { color: colors.inkSecondary, fontSize: 13 },
  sampleBox: {
    borderLeftWidth: 2,
    borderLeftColor: colors.gold,
    paddingLeft: 12,
    paddingVertical: 4,
  },
  sampleText: {
    color: colors.inkSecondary,
    fontSize: 13.5,
    fontStyle: 'italic',
    fontFamily: fonts.serif,
    lineHeight: 20,
  },
});
