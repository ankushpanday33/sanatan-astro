import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.94)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 8,
        tension: 45,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(onComplete, 2000);
    return () => clearTimeout(timer);
  }, [onComplete, opacity, scale]);

  return (
    <TouchableOpacity
      activeOpacity={0.96}
      onPress={onComplete}
      style={styles.container}
    >
      <Animated.View
        style={[styles.centerWrap, { opacity, transform: [{ scale }] }]}
      >
        <View style={styles.emblemOuter}>
          <View style={styles.emblemInner}>
            <Text style={styles.om}>ॐ</Text>
          </View>
        </View>

        <View style={styles.badge}>
          <AppIcon name="sparkles" size={16} color={colors.primary} />
          <Text style={styles.badgeText}>VEDIC ASTROLOGY & VAASTU</Text>
        </View>

        <View style={styles.brandRow}>
          <Text style={styles.titlePrimary}>Sanatan</Text>
          <Text style={styles.titleInk}>Astro</Text>
        </View>

        <Text style={styles.subtitle}>
          Verified Acharyas • Kundli • Panchang • Remedies
        </Text>
      </Animated.View>

      <Text style={styles.tapHint}>Tap anywhere to continue</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 50,
    backgroundColor: colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  centerWrap: {
    alignItems: 'center',
  },
  emblemOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  emblemInner: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  om: {
    fontSize: 38,
    color: colors.primary,
    fontWeight: '700',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginBottom: spacing.md,
  },
  badgeText: {
    color: colors.inkSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  titlePrimary: {
    ...typography.display,
    fontSize: 32,
    color: colors.primary,
  },
  titleInk: {
    ...typography.display,
    fontSize: 32,
    color: colors.ink,
  },
  subtitle: {
    marginTop: spacing.sm,
    fontSize: 13,
    color: colors.inkSecondary,
    fontWeight: '500',
    textAlign: 'center',
  },
  tapHint: {
    position: 'absolute',
    bottom: 48,
    fontSize: 12,
    color: colors.inkMuted,
    fontWeight: '500',
  },
});
