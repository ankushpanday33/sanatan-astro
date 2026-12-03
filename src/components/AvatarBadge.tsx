import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/tokens';

const PORTRAITS: Record<string, ImageSourcePropType> = {
  'Acharya Raghavendra Shastri': require('../../assets/astrologers/acharya-raghav.jpg'),
  'Maa Gayatri Devi': require('../../assets/astrologers/maa-gayatri.jpg'),
  'Pandit Devansh Kaushik': require('../../assets/astrologers/pandit-devansh.jpg'),
};

const PALETTES = [
  { bg: '#F8E4CF', text: '#7F3414', border: '#E3A877' },
  { bg: '#F7EDD3', text: '#6E4614', border: '#D9B45A' },
  { bg: '#E2EDEC', text: '#1C4A54', border: '#BCD5D3' },
  { bg: '#F1E5EA', text: '#6B3550', border: '#D9C1CC' },
  { bg: '#E7EFE1', text: '#3B6E45', border: '#C5D8BD' },
  { bg: '#F5E3E2', text: '#7E2C39', border: '#E9C3C0' },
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
