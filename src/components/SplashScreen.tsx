import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, spacing, typography } from '../theme/tokens';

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
        <Text style={styles.om}>ॐ</Text>
        <View style={styles.rule} />

        <View style={styles.brandRow}>
          <Text style={styles.titlePrimary}>Sanatan</Text>
          <Text style={styles.titleInk}>Astro</Text>
        </View>

        <Text style={styles.subtitle}>
          Kashi ki parampara, aapki zindagi ke sawaal
        </Text>
      </Animated.View>

      <Text style={styles.tapHint}>Aage badhne ke liye kahin bhi chhuyein</Text>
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
  om: {
    fontSize: 64,
    lineHeight: 76,
    color: colors.primary,
  },
  rule: {
    width: 40,
    height: 1,
    backgroundColor: colors.gold,
    marginVertical: spacing.lg,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  titlePrimary: {
    ...typography.display,
    fontSize: 34,
    lineHeight: 40,
    color: colors.primary,
  },
  titleInk: {
    ...typography.display,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '400',
    color: colors.ink,
  },
  subtitle: {
    marginTop: spacing.sm,
    fontFamily: fonts.serif,
    fontStyle: 'italic',
    fontSize: 14,
    color: colors.inkSecondary,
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
