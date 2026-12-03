import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, radii, shadows, spacing } from '../theme/tokens';
import { AppIcon } from './AppIcon';

export interface PendingCashfreeCheckout {
  orderId: string;
  title: string;
  subtitle?: string;
  amount: number;
  onSuccess: () => void;
}

interface CashfreeCheckoutModalProps {
  checkout: PendingCashfreeCheckout | null;
  onClose: () => void;
}

type PayMode = 'UPI' | 'Card' | 'NetBanking';

export const CashfreeCheckoutModal: React.FC<CashfreeCheckoutModalProps> = ({
  checkout,
  onClose,
}) => {
  const [mode, setMode] = useState<PayMode>('UPI');
  const [processing, setProcessing] = useState(false);

  if (!checkout) return null;

  const handleConfirm = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      checkout.onSuccess();
      onClose();
    }, 650);
  };

  return (
    <Modal visible={!!checkout} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.handleWrap}>
            <View style={styles.handle} />
          </View>

          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <View style={styles.cfBadge}>
                <AppIcon name="shield" size={16} color={colors.purple} />
                <Text style={styles.cfBadgeText}>CASHFREE PAYMENTS • SANDBOX</Text>
              </View>
              <Text style={styles.title} numberOfLines={1}>
                {checkout.title}
              </Text>
              {checkout.subtitle ? (
                <Text style={styles.sub}>{checkout.subtitle}</Text>
              ) : null}
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <AppIcon name="close" size={20} color={colors.inkSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.amountBox}>
            <Text style={styles.amountLabel}>Order #{checkout.orderId}</Text>
            <Text style={styles.amountValue}>₹{checkout.amount}</Text>
          </View>

          <Text style={styles.sectionLabel}>SELECT PAYMENT METHOD</Text>
          <View style={styles.modeRow}>
            {(['UPI', 'Card', 'NetBanking'] as PayMode[]).map((m) => {
              const active = mode === m;
              return (
                <TouchableOpacity
                  key={m}
                  onPress={() => setMode(m)}
                  style={[styles.modePill, active && styles.modePillActive]}
                >
                  <Text style={[styles.modeText, active && styles.modeTextActive]}>
                    {m}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.infoBox}>
            <AppIcon name="lock" size={16} color={colors.success} />
            <Text style={styles.infoText}>
              {mode === 'UPI'
                ? 'Pay instantly via GPay, PhonePe, Paytm, or BHIM UPI.'
                : mode === 'Card'
                ? '256-bit SSL secured Visa, Mastercard, or RuPay checkout.'
                : 'Supports HDFC, ICICI, SBI, Axis, and 50+ Indian banks.'}
            </Text>
          </View>

          <TouchableOpacity
            disabled={processing}
            onPress={handleConfirm}
            style={styles.payBtn}
          >
            {processing ? (
              <ActivityIndicator size="small" color={colors.inkInverse} />
            ) : (
              <Text style={styles.payBtnText}>
                Pay ₹{checkout.amount} via Cashfree
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(24, 24, 27, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: 14,
    ...shadows.elevated,
  },
  handleWrap: { alignItems: 'center', paddingTop: 10 },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  cfBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 4,
  },
  cfBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.purple,
    letterSpacing: 0.6,
  },
  title: { fontSize: 17, fontWeight: '800', color: colors.ink },
  sub: { fontSize: 12, color: colors.inkMuted, marginTop: 2 },
  closeBtn: { padding: 6 },
  amountBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: colors.border,
  },
  amountLabel: { fontSize: 12, fontWeight: '600', color: colors.inkSecondary },
  amountValue: { fontSize: 20, fontWeight: '800', color: colors.ink },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.inkMuted,
    letterSpacing: 0.6,
  },
  modeRow: { flexDirection: 'row', gap: 8 },
  modePill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  modePillActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  modeText: { fontSize: 13, fontWeight: '600', color: colors.inkSecondary },
  modeTextActive: { color: colors.primary, fontWeight: '700' },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: radii.sm,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: colors.successBorder,
  },
  infoText: { flex: 1, fontSize: 12, color: colors.success, fontWeight: '600' },
  payBtn: {
    minHeight: 48,
    borderRadius: radii.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  payBtnText: { color: colors.inkInverse, fontSize: 15, fontWeight: '800' },
});
