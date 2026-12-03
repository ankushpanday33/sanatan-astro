import React, { useEffect, useRef, useState } from 'react';
import {
  Modal,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, G, Line, Text as SvgText } from 'react-native-svg';
import { Magnetometer } from 'expo-sensors';
import {
  VAASTU_AREAS,
  evaluateVaastuDegree,
  getDirectionLabel,
} from '../data/vaastuData';
import { VaastuArea } from '../types';
import { colors, fonts, radii, typography } from '../theme/tokens';
import { AppIcon } from './AppIcon';

interface VaastuCompassProps {
  onNavigateHome?: () => void;
}

function getRoomTips(areaName: string, category: 'home' | 'office') {
  const lower = areaName.toLowerCase();
  if (lower.includes('reception')) {
    return [
      {
        q: 'What should be the position of the receptionist?',
        a: 'Receptionist should be seated placing their back towards the North or East direction, as this direction is associated with prosperity and clarity.',
      },
      {
        q: 'What should be avoided at the reception desk?',
        a: 'Avoid leaning or sleeping at the reception desk, and never leave the desk cluttered or completely empty for long durations.',
      },
      {
        q: 'What should be the colour of the reception walls?',
        a: 'Subtle, welcoming colours like cream, off-white, or light beige are ideal. Avoid overly dark shades like black or deep navy.',
      },
      {
        q: 'How do you clear negative energy from the reception area?',
        a: 'Keep vents clean, allow natural daylight to enter, and place a small bowl of sea salt or clear quartz near the entrance corners.',
      },
    ];
  }
  if (lower.includes('pooja')) {
    return [
      {
        q: 'Which direction is best for the Pooja Room?',
        a: 'North-East (Ishanya, 22°–66°) is the most auspicious zone for a Pooja Room, inviting peace and spiritual clarity.',
      },
      {
        q: 'How should idols be placed?',
        a: 'Face East or North while praying. Keep idols slightly away from the wall and ensure the space stays clean and well-lit.',
      },
      {
        q: 'What colours suit the Pooja Room?',
        a: 'Light yellow, ivory, or soft saffron tones amplify positive vibrations during daily Aarti and meditation.',
      },
    ];
  }
  if (lower.includes('kitchen')) {
    return [
      {
        q: 'Which direction is ideal for the Kitchen?',
        a: 'South-East (Agneya, 112°–156°) ruled by Agni is ideal. Facing East while cooking supports health and harmony.',
      },
      {
        q: 'What should be avoided in the Kitchen?',
        a: 'Keep the cooking stove and water sink separated so Fire and Water elements do not clash.',
      },
    ];
  }
  if (lower.includes('bedroom')) {
    return [
      {
        q: 'Which direction is best for the Master Bedroom?',
        a: 'South-West (202°–246°) promotes restful sleep, stability, and grounded decision-making.',
      },
      {
        q: 'Which direction should the head point while sleeping?',
        a: 'Sleep with your head towards the South or East for deeper rest and balanced energy.',
      },
    ];
  }
  return [
    {
      q: `What is the best orientation for ${areaName}?`,
      a: `Check the live compass above against your ${category === 'home' ? 'Home' : 'Office'} degree chart. Favourable zones align naturally with sunlight and prana flow.`,
    },
    {
      q: `What should be avoided in the ${areaName}?`,
      a: 'Avoid heavy clutter, broken items, or blocked ventilation in corners. Keep natural light and subtle colours.',
    },
    {
      q: 'How to balance a Not Favourable degree?',
      a: 'Use non-structural remedies like sea-salt bowls, brass pyramids, mirrors, or consult a Vaastu Acharya for personalized alignment.',
    },
  ];
}

export const VaastuCompass: React.FC<VaastuCompassProps> = ({ onNavigateHome }) => {
  const [vaastuMode, setVaastuMode] = useState<'home' | 'office'>('home');
  const [selectedArea, setSelectedArea] = useState<VaastuArea | null>(null);
  const [showAboutModal, setShowAboutModal] = useState(false);

  // Sensor state
  const [sensorAvailable, setSensorAvailable] = useState(true);
  const [liveSensorOn, setLiveSensorOn] = useState(true);
  const [bearingLocked, setBearingLocked] = useState(false);
  const [degree, setDegree] = useState<number>(24);
  const [microTesla, setMicroTesla] = useState<number>(44);

  const smoothX = useRef(0);
  const smoothY = useRef(40);

  const areas = VAASTU_AREAS.filter((a) => a.category === vaastuMode);

  useEffect(() => {
    if (!selectedArea) return;
    let subscription: { remove: () => void } | null = null;
    let mounted = true;

    const start = async () => {
      try {
        const available = await Magnetometer.isAvailableAsync();
        if (!mounted) return;
        setSensorAvailable(available);
        if (!available || !liveSensorOn || bearingLocked) return;

        Magnetometer.setUpdateInterval(100);
        subscription = Magnetometer.addListener(({ x, y, z }) => {
          const alpha = 0.22;
          smoothX.current = smoothX.current + alpha * (x - smoothX.current);
          smoothY.current = smoothY.current + alpha * (y - smoothY.current);

          let angle = Math.atan2(smoothY.current, smoothX.current) * (180 / Math.PI);
          if (angle < 0) angle += 360;
          const heading = (Math.round(angle - 90) + 360) % 360;

          setDegree(heading);
          setMicroTesla(Math.round(Math.sqrt(x * x + y * y + z * z)));
        });
      } catch {
        if (mounted) setSensorAvailable(false);
      }
    };

    start();
    return () => {
      mounted = false;
      subscription?.remove();
    };
  }, [selectedArea, liveSensorOn, bearingLocked]);

  // ================= DETAIL COMPASS + Q&A SCREEN =================
  if (selectedArea) {
    const verdict = evaluateVaastuDegree(selectedArea, degree);
    const dirLabel = getDirectionLabel(degree).toLowerCase();
    const tips = getRoomTips(selectedArea.name, selectedArea.category);
    const hasInterference = liveSensorOn && sensorAvailable && (microTesla < 20 || microTesla > 75);

    const verdictColor =
      verdict === 'Favourable'
        ? colors.success
        : verdict === 'Not Favourable'
        ? colors.danger
        : colors.gold;

    const handleShare = async () => {
      try {
        await Share.share({
          message: `Sanatan Astro Vaastu check: ${selectedArea.name} at ${degree}° (${dirLabel}): ${verdict}`,
        });
      } catch {
        // Ignore cancelled share
      }
    };

    // Build 72 tick marks (every 5°) and 12 major labels (every 30°)
    const ticks = Array.from({ length: 72 }, (_, idx) => idx * 5);

    return (
      <View style={styles.detailRoot}>
        {/* Header Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => setSelectedArea(null)}
            style={styles.iconBtn}
            accessibilityLabel="Back to Vaastu list"
          >
            <AppIcon name="arrowLeft" size={20} color={colors.ink} />
          </TouchableOpacity>
          <Text style={styles.topTitle} numberOfLines={1}>
            {selectedArea.name}
          </Text>
          <TouchableOpacity onPress={handleShare} hitSlop={8}>
            <Text style={styles.shareText}>Share</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 32 }}>
          {/* Gentle nudge to talk to someone */}
          <TouchableOpacity onPress={onNavigateHome} style={styles.promptBanner} activeOpacity={0.8}>
            <Text style={styles.promptText}>Kya badlav aane wale hain meri zindagi mein?</Text>
            <Text style={styles.promptLink}>Ask</Text>
          </TouchableOpacity>

          {/* Instruction */}
          <Text style={styles.instruction}>
            Hold your phone flat and point it the way your{'\n'}
            <Text style={styles.instructionStrong}>{selectedArea.name.toLowerCase()}</Text> faces
          </Text>

          {/* Sensor / Lock Controls */}
          <View style={styles.controlsRow}>
            <TouchableOpacity
              onPress={() => {
                if (!sensorAvailable) return;
                setLiveSensorOn((v) => !v);
                setBearingLocked(false);
              }}
              style={styles.ctrlBadge}
              hitSlop={8}
            >
              <View
                style={[
                  styles.ctrlDot,
                  {
                    backgroundColor:
                      liveSensorOn && sensorAvailable ? colors.success : colors.inkMuted,
                  },
                ]}
              />
              <Text style={styles.ctrlText}>
                {liveSensorOn && sensorAvailable ? 'Using phone compass' : 'Setting by hand'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setBearingLocked((l) => !l)}
              style={styles.ctrlBadge}
              hitSlop={8}
            >
              <AppIcon
                name={bearingLocked ? 'lock' : 'pin'}
                size={16}
                color={bearingLocked ? colors.primary : colors.inkMuted}
                strokeWidth={1.4}
              />
              <Text style={[styles.ctrlText, bearingLocked && { color: colors.primary }]}>
                {bearingLocked ? 'Held' : 'Hold reading'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* 360° tick compass */}
          <View style={{ alignItems: 'center', gap: 10 }}>
            <Text style={styles.pointerQuestion}>▼</Text>
            <Svg width={250} height={250} viewBox="0 0 260 260">
              <G transform={`rotate(${-degree} 130 130)`}>
                <Circle
                  cx="130"
                  cy="130"
                  r="96"
                  fill="#FFFFFF"
                  stroke="#2A211B"
                  strokeWidth="1.5"
                />
                {ticks.map((deg) => {
                  const isMajor = deg % 30 === 0;
                  const rad = ((deg - 90) * Math.PI) / 180;
                  const rOuter = 96;
                  const rInner = isMajor ? 84 : 90;
                  const x1 = 130 + rInner * Math.cos(rad);
                  const y1 = 130 + rInner * Math.sin(rad);
                  const x2 = 130 + rOuter * Math.cos(rad);
                  const y2 = 130 + rOuter * Math.sin(rad);
                  const labelR = 114;
                  const lx = 130 + labelR * Math.cos(rad);
                  const ly = 130 + labelR * Math.sin(rad);

                  return (
                    <G key={deg}>
                      <Line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#2A211B"
                        strokeWidth={isMajor ? 2 : 1}
                      />
                      {isMajor && (
                        <SvgText
                          x={lx}
                          y={ly + 4}
                          fontSize="10"
                          fontWeight="700"
                          fill="#2A211B"
                          textAnchor="middle"
                        >
                          {deg}
                        </SvgText>
                      )}
                    </G>
                  );
                })}

                {/* Cardinal Labels inside ring */}
                <SvgText x="130" y="64" fontSize="14" fontWeight="800" fill="#B3341F" textAnchor="middle">
                  N
                </SvgText>
                <SvgText x="196" y="135" fontSize="14" fontWeight="800" fill="#2A211B" textAnchor="middle">
                  E
                </SvgText>
                <SvgText x="130" y="206" fontSize="14" fontWeight="800" fill="#2A211B" textAnchor="middle">
                  S
                </SvgText>
                <SvgText x="64" y="135" fontSize="14" fontWeight="800" fill="#2A211B" textAnchor="middle">
                  W
                </SvgText>

                {/* Crosshair lines */}
                <Line x1="130" y1="74" x2="130" y2="186" stroke="#A39484" strokeWidth="1.2" />
                <Line x1="74" y1="130" x2="186" y2="130" stroke="#A39484" strokeWidth="1.2" />

                {/* Center Emblem */}
                <Circle cx="130" cy="130" r="22" fill="#FFFFFF" stroke="#A39484" strokeWidth="1.5" />
                <SvgText x="130" y="136" fontSize="20" fontWeight="800" fill="#C8531A" textAnchor="middle">
                  ॐ
                </SvgText>
              </G>
            </Svg>

            {/* Reading + verdict */}
            <Text style={styles.degreePillText}>
              {degree}° <Text style={styles.degreeDir}>{dirLabel}</Text>
            </Text>
            <Text style={[styles.verdictText, { color: verdictColor }]}>{verdict}</Text>

            {hasInterference && (
              <View style={styles.warnBox}>
                <AppIcon name="warning" size={16} color={colors.danger} strokeWidth={1.4} />
                <Text style={styles.warnText}>
                  Something metal nearby is confusing the compass ({microTesla} μT). Step away from
                  it, or set the direction by hand.
                </Text>
              </View>
            )}

            {/* Manual Adjust Buttons */}
            {(!liveSensorOn || !sensorAvailable || bearingLocked) && (
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                {[-15, -1, 1, 15, 45].map((d) => (
                  <TouchableOpacity
                    key={d}
                    onPress={() => setDegree((prev) => (prev + d + 360) % 361)}
                    style={styles.adjBtn}
                  >
                    <Text style={styles.adjBtnText}>{d > 0 ? `+${d}°` : `${d}°`}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Vaastu questions people usually ask */}
          <View>
            <Text style={styles.eyebrow}>Common questions</Text>
            <Text style={styles.sectionTitle}>For your {selectedArea.name.toLowerCase()}</Text>
            <View style={styles.qaList}>
              {tips.map((tip, i) => (
                <View key={i} style={[styles.qaCard, i > 0 && styles.qaDivider]}>
                  <Text style={styles.qaQuestion}>{tip.q}</Text>
                  <Text style={styles.qaAnswer}>{tip.a}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Talk to a Vaastu expert */}
          <View style={styles.expertBar}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.expertText}>Not sure about your layout?</Text>
              <Text style={styles.expertSub}>A Vaastu Acharya can look at it with you.</Text>
            </View>
            <TouchableOpacity onPress={onNavigateHome} style={styles.consultBtn}>
              <Text style={styles.consultBtnText}>Talk now</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  // ================= HOME / OFFICE ROOM LIST SCREEN =================
  return (
    <View style={styles.listRoot}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>Vaastu Shastra</Text>
          <Text style={styles.listTitle}>Which room are you checking?</Text>
        </View>
        <TouchableOpacity
          onPress={() => setShowAboutModal(true)}
          style={styles.iconBtn}
          accessibilityLabel="About Vaastu"
        >
          <AppIcon name="help" size={20} color={colors.inkMuted} strokeWidth={1.4} />
        </TouchableOpacity>
      </View>

      {/* Home | Office Underline Tabs */}
      <View style={styles.underlineTabs}>
        <TouchableOpacity
          onPress={() => setVaastuMode('home')}
          style={[styles.underlineTab, vaastuMode === 'home' && styles.underlineTabActive]}
        >
          <Text
            style={[
              styles.underlineTabText,
              vaastuMode === 'home' && styles.underlineTabTextActive,
            ]}
          >
            Home
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setVaastuMode('office')}
          style={[styles.underlineTab, vaastuMode === 'office' && styles.underlineTabActive]}
        >
          <Text
            style={[
              styles.underlineTabText,
              vaastuMode === 'office' && styles.underlineTabTextActive,
            ]}
          >
            Office
          </Text>
        </TouchableOpacity>
      </View>

      {/* Clean Room/Area List */}
      <View style={styles.listCard}>
        {areas.map((area, idx) => (
          <TouchableOpacity
            key={area.name}
            onPress={() => setSelectedArea(area)}
            style={[styles.listRow, idx === areas.length - 1 && { borderBottomWidth: 0 }]}
          >
            <Text style={styles.listRowText}>{area.name}</Text>
            <AppIcon name="chevronRight" size={16} color={colors.inkMuted} />
          </TouchableOpacity>
        ))}
      </View>

      {/* About Vaastu modal */}
      <Modal visible={showAboutModal} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.aboutCard}>
            <TouchableOpacity
              onPress={() => setShowAboutModal(false)}
              style={styles.aboutClose}
              accessibilityLabel="Close"
            >
              <AppIcon name="close" size={20} color={colors.inkMuted} />
            </TouchableOpacity>
            <Text style={styles.aboutTitle}>What is Vaastu?</Text>
            <Text style={styles.aboutBody}>
              Vaastu is the old Indian way of reading the energy of a space. It looks at which
              direction each room faces, so your home or office feels balanced and easy to live in.
            </Text>
            <TouchableOpacity
              onPress={() => setShowAboutModal(false)}
              style={styles.aboutBtn}
            >
              <Text style={styles.aboutBtnText}>Pick a room</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  listRoot: { gap: 0 },
  detailRoot: { gap: 0 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    gap: 10,
  },
  iconBtn: { padding: 4 },
  eyebrow: { ...typography.eyebrow, color: colors.gold },
  listTitle: { ...typography.h1, color: colors.ink },
  topTitle: { flex: 1, ...typography.h2, color: colors.ink },
  shareText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  underlineTabs: {
    flexDirection: 'row',
    gap: 22,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginTop: 6,
    marginBottom: 10,
  },
  underlineTab: {
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginBottom: -1,
  },
  underlineTabActive: { borderBottomColor: colors.primary },
  underlineTabText: { color: colors.inkMuted, fontSize: 15, fontWeight: '500' },
  underlineTabTextActive: { color: colors.ink, fontWeight: '600' },
  listCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
  },
  listRowText: { color: colors.ink, fontSize: 15 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(42,33,27,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  aboutCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 22,
    gap: 12,
  },
  aboutClose: { alignSelf: 'flex-end' },
  aboutTitle: { ...typography.h1, color: colors.ink },
  aboutBody: { ...typography.body, color: colors.inkSecondary },
  aboutBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 13,
    borderRadius: radii.md,
    alignItems: 'center',
    marginTop: 6,
  },
  aboutBtnText: { color: colors.inkInverse, fontSize: 15, fontWeight: '600' },

  // Detail compass
  promptBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderLeftWidth: 2,
    borderLeftColor: colors.gold,
    backgroundColor: colors.surface,
    borderRadius: radii.sm,
  },
  promptText: {
    flex: 1,
    fontFamily: fonts.serif,
    fontStyle: 'italic',
    color: colors.ink,
    fontSize: 15,
  },
  promptLink: { color: colors.primary, fontSize: 13, fontWeight: '600', textDecorationLine: 'underline' },
  instruction: { color: colors.inkMuted, fontSize: 14, textAlign: 'center', lineHeight: 21 },
  instructionStrong: { color: colors.ink, fontWeight: '600' },
  controlsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  ctrlBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  ctrlDot: { width: 7, height: 7, borderRadius: 4 },
  ctrlText: { color: colors.inkSecondary, fontSize: 12.5, fontWeight: '500' },
  pointerQuestion: { color: colors.danger, fontSize: 18, fontWeight: '700', marginBottom: -8 },
  degreePillText: { fontFamily: fonts.serif, color: colors.ink, fontSize: 30, fontWeight: '600' },
  degreeDir: { fontSize: 16, fontStyle: 'italic', color: colors.inkMuted, fontWeight: '400' },
  verdictText: { fontFamily: fonts.serif, fontSize: 20, fontWeight: '600', marginTop: -4 },
  warnBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderLeftWidth: 2,
    borderLeftColor: colors.danger,
    backgroundColor: colors.dangerSoft,
    borderRadius: radii.sm,
  },
  warnText: { color: colors.ink, fontSize: 12.5, lineHeight: 18, flex: 1 },
  adjBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  adjBtnText: { color: colors.ink, fontSize: 13, fontWeight: '600' },
  sectionTitle: { ...typography.h2, color: colors.ink, marginBottom: 8 },
  qaList: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
  },
  qaCard: { paddingVertical: 14, gap: 5 },
  qaDivider: { borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  qaQuestion: { color: colors.ink, fontSize: 14.5, fontWeight: '600', lineHeight: 20 },
  qaAnswer: { color: colors.inkSecondary, fontSize: 13.5, lineHeight: 20 },
  expertBar: {
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    backgroundColor: colors.goldSoft,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  expertText: { fontFamily: fonts.serif, color: colors.ink, fontSize: 16, fontWeight: '600' },
  expertSub: { color: colors.inkSecondary, fontSize: 12.5 },
  consultBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radii.sm,
  },
  consultBtnText: { color: colors.inkInverse, fontSize: 13, fontWeight: '600' },
});