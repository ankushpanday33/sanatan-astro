import React, { useRef } from 'react';
import {
  Animated,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../theme/tokens';
import { AppIcon, AppIconName } from './AppIcon';

interface PressableScaleProps {
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  children: React.ReactNode;
}

export const PressableScale: React.FC<PressableScaleProps> = ({
  onPress,
  disabled,
  style,
  accessibilityLabel,
  children,
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue: number) => {
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 28,
      bounciness: 4,
    }).start();
  };

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <TouchableOpacity
        activeOpacity={0.88}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        accessibilityLabel={accessibilityLabel}
      >
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
};

interface SurfaceCardProps {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

export const SurfaceCard: React.FC<SurfaceCardProps> = ({ style, children }) => (
  <View style={[styles.card, style]}>{children}</View>
);

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionLabel,
  onAction,
}) => (
  <View style={styles.sectionHeader}>
    <View style={{ flex: 1, gap: 2 }}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle ? <Text style={styles.sectionSub}>{subtitle}</Text> : null}
    </View>
    {actionLabel && onAction ? (
      <TouchableOpacity onPress={onAction} hitSlop={8}>
        <Text style={styles.actionText}>{actionLabel}</Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: AppIconName;
  variant?: 'primary' | 'secondary' | 'success';
  style?: StyleProp<ViewStyle>;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onPress,
  disabled,
  icon,
  variant = 'primary',
  style,
}) => {
  const bg =
    variant === 'success'
      ? colors.success
      : variant === 'secondary'
      ? colors.surface
      : colors.primary;
  const textColor =
    variant === 'secondary' ? colors.ink : colors.inkInverse;
  const borderColor =
    variant === 'secondary' ? colors.border : 'transparent';

  return (
    <PressableScale onPress={onPress} disabled={disabled} style={style}>
      <View
        style={[
          styles.btn,
          {
            backgroundColor: bg,
            borderColor,
            borderWidth: variant === 'secondary' ? 1 : 0,
            opacity: disabled ? 0.6 : 1,
          },
        ]}
      >
        {icon ? <AppIcon name={icon} size={16} color={textColor} /> : null}
        <Text style={[styles.btnText, { color: textColor }]}>{label}</Text>
      </View>
    </PressableScale>
  );
};

interface EmptyStateProps {
  icon: AppIconName;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <View style={styles.emptyBox}>
    <View style={styles.emptyIconCircle}>
      <AppIcon name={icon} size={24} color={colors.primary} />
    </View>
    <Text style={styles.emptyTitle}>{title}</Text>
    <Text style={styles.emptyDesc}>{description}</Text>
    {actionLabel && onAction ? (
      <PrimaryButton
        label={actionLabel}
        onPress={onAction}
        variant="secondary"
        style={{ marginTop: spacing.xs }}
      />
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadows.card,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.ink,
  },
  sectionSub: {
    ...typography.caption,
    color: colors.inkMuted,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  btn: {
    minHeight: 44,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  btnText: {
    fontSize: 13.5,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  emptyBox: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xxl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.ink,
    textAlign: 'center',
  },
  emptyDesc: {
    ...typography.caption,
    color: colors.inkMuted,
    textAlign: 'center',
    maxWidth: 260,
  },
});
