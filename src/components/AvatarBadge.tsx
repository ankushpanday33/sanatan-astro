import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/tokens';

const PORTRAITS: Record<string, ImageSourcePropType> = {
  'Acharya Raghavendra Shastri': require('../../assets/astrologers/acharya-raghav.jpg'),
  'Maa Gayatri Devi': require('../../assets/astrologers/maa-gayatri.jpg'),
  'Pandit Devansh Kaushik': require('../../assets/astrologers/pandit-devansh.jpg'),
};

const PALETTES = [
  { bg: '#FFEDD5', text: '#9A3412', border: '#FDBA74' },
  { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
  { bg: '#E0F2FE', text: '#075985', border: '#BAE6FD' },
  { bg: '#EDE9FE', text: '#5B21B6', border: '#DDD6FE' },
  { bg: '#DCFCE7', text: '#166534', border: '#BBF7D0' },
  { bg: '#FCE7F3', text: '#9D174D', border: '#FBCFE8' },
];

function getInitials(name: string): string {
  const parts = name
    .replace(/^(Acharya|Pandit|Maa|Swami|Dr\.?)\s+/i, '')
    .trim()
    .split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function getPaletteIndex(name: string): number {
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) {
    sum += name.charCodeAt(i);
  }
  return sum % PALETTES.length;
}

interface AvatarBadgeProps {
  name: string;
  size?: number;
  ringColor?: string;
}

export const AvatarBadge: React.FC<AvatarBadgeProps> = ({
  name,
  size = 52,
  ringColor,
}) => {
  const palette = PALETTES[getPaletteIndex(name)];
  const portrait = PORTRAITS[name];

  if (portrait) {
    return (
      <View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: ringColor ?? palette.border,
          },
        ]}
      >
        <Image
          source={portrait}
          style={{
            width: size - 4,
            height: size - 4,
            borderRadius: (size - 4) / 2,
          }}
          resizeMode="cover"
        />
      </View>
    );
  }

  const initials = getInitials(name);

  return (
    <View
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: ringColor ?? palette.border,
          backgroundColor: palette.bg,
        },
      ]}
    >
      <Text
        style={[
          styles.initials,
          {
            color: palette.text,
            fontSize: Math.round(size * 0.34),
          },
        ]}
      >
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  ring: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  initials: {
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});
