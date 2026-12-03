import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../theme/tokens';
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

const MODE_LABEL: Record<PayMode, string> = {
  UPI: 'UPI',
  Card: 'Card',
  NetBanking: 'Net banking',
};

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
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.eyebrow}>Cashfree sandbox  ·  Order {checkout.orderId}</Text>
              <Text style={styles.title} numberOfLines={2}>
                {checkout.title}
              </Text>
              {checkout.subtitle ? (
                <Text style={styles.sub}>{checkout.subtitle}</Text>
              ) : null}
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn} hitSlop={8}>
              <AppIcon name="close" size={20} color={colors.inkSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Kul rakam</Text>
            <Text style={styles.amountValue}>₹{checkout.amount}</Text>
          </View>

          <Text style={styles.sectionLabel}>Kaise pay karenge?</Text>
          <View style={styles.modeList}>
            {(['UPI', 'Card', 'NetBanking'] as PayMode[]).map((m, idx) => {
              const active = mode === m;
              return (
                <TouchableOpacity
                  key={m}
                  onPress={() => setMode(m)}
                  style={[styles.modeRow, idx > 0 && styles.modeDivider]}
                >
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                  <Text style={[styles.modeText, active && styles.modeTextActive]}>
                    {MODE_LABEL[m]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.infoRow}>
            <AppIcon name="lock" size={16} color={colors.inkMuted} strokeWidth={1.4} />
            <Text style={styles.infoText}>
              {mode === 'UPI'
                ? 'GPay, PhonePe, Paytm ya BHIM se turant.'
                : mode === 'Card'
                ? 'Visa, Mastercard aur RuPay, 256-bit SSL ke saath.'
                : 'HDFC, ICICI, SBI, Axis aur 50 se zyada bank.'}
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
              <Text style={styles.payBtnText}>Pay ₹{checkout.amount}</Text>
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
    backgroundColor: 'rgba(42, 33, 27, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: 16,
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
  eyebrow: { ...typography.eyebrow, color: colors.inkMuted },
  title: { ...typography.h1, color: colors.ink },
  sub: { ...typography.caption, color: colors.inkMuted },
  closeBtn: { padding: 6 },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.borderSubtle,
  },
  amountLabel: { fontSize: 13, color: colors.inkSecondary },
  amountValue: { ...typography.h1, color: colors.ink },
  sectionLabel: { fontSize: 13, fontWeight: '600', color: colors.ink },
  modeList: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  modeDivider: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },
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
  modeText: { fontSize: 14, color: colors.inkSecondary },
  modeTextActive: { color: colors.ink, fontWeight: '600' },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: { flex: 1, ...typography.caption, color: colors.inkMuted },
  payBtn: {
    minHeight: 50,
    borderRadius: radii.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payBtnText: { color: colors.inkInverse, fontSize: 15, fontWeight: '600' },
});
