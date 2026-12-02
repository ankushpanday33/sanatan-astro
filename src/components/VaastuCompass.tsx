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
      verdict === 'Favourable' ? '#16A34A' : verdict === 'Not Favourable' ? '#DC2626' : '#D97706';

    const handleShare = async () => {
      try {
        await Share.share({
          message: `Sanatan Astro Vaastu Check — ${selectedArea.name} at ${degree}° (${dirLabel}): ${verdict}`,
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
            <AppIcon name="arrowLeft" size={20} color="#111827" />
          </TouchableOpacity>
          <Text style={styles.topTitle} numberOfLines={1}>
            {selectedArea.name}
          </Text>
          <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
            <AppIcon name="send" size={16} color="#16A34A" />
            <Text style={styles.shareText}>Share</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 32 }}>
          {/* Prompt Banner */}
          <View style={styles.promptBanner}>
            <View style={styles.promptIcon}>
              <AppIcon name="refresh" size={16} color="#FFFFFF" />
            </View>
            <Text style={styles.promptText}>What changes are coming in my life?</Text>
            <TouchableOpacity onPress={onNavigateHome} style={styles.promptCircle}>
              <AppIcon name="phone" size={16} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onNavigateHome} style={styles.promptCircle}>
              <AppIcon name="chat" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Instruction */}
          <Text style={styles.instruction}>
            Point this towards the direction for your{'\n'}
            <Text style={{ fontWeight: '800', color: '#111827' }}>{selectedArea.name}</Text> to be
          </Text>

          {/* Sensor / Lock Controls */}
          <View style={styles.controlsRow}>
            <TouchableOpacity
              onPress={() => {
                if (!sensorAvailable) return;
                setLiveSensorOn((v) => !v);
                setBearingLocked(false);
              }}
              style={[
                styles.ctrlBadge,
                liveSensorOn && sensorAvailable ? styles.ctrlLive : styles.ctrlManual,
              ]}
            >
              <AppIcon
                name={liveSensorOn && sensorAvailable ? 'sensor' : 'settings'}
                size={16}
                color={liveSensorOn && sensorAvailable ? '#15803D' : '#4B5563'}
              />
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '700',
                  color: liveSensorOn && sensorAvailable ? '#15803D' : '#4B5563',
                }}
              >
                {liveSensorOn && sensorAvailable ? 'Live Sensor' : 'Manual'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setBearingLocked((l) => !l)}
              style={[styles.ctrlBadge, bearingLocked ? styles.ctrlLocked : styles.ctrlManual]}
            >
              <AppIcon
                name={bearingLocked ? 'lock' : 'pin'}
                size={16}
                color={bearingLocked ? '#FFFFFF' : '#374151'}
              />
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '700',
                  color: bearingLocked ? '#FFFFFF' : '#374151',
                }}
              >
                {bearingLocked ? 'Locked' : 'Pin Bearing'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Precision SVG 360° Tick Compass (matching Image 5) */}
          <View style={{ alignItems: 'center', gap: 10 }}>
            <Text style={styles.pointerQuestion}>▼</Text>
            <Svg width={250} height={250} viewBox="0 0 260 260">
              <G transform={`rotate(${-degree} 130 130)`}>
                <Circle
                  cx="130"
                  cy="130"
                  r="96"
                  fill="#FFFFFF"
                  stroke="#1F2937"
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
                        stroke="#111827"
                        strokeWidth={isMajor ? 2 : 1}
                      />
                      {isMajor && (
                        <SvgText
                          x={lx}
                          y={ly + 4}
                          fontSize="10"
                          fontWeight="700"
                          fill="#111827"
                          textAnchor="middle"
                        >
                          {deg}
                        </SvgText>
                      )}
                    </G>
                  );
                })}

                {/* Cardinal Labels inside ring */}
                <SvgText x="130" y="64" fontSize="14" fontWeight="800" fill="#DC2626" textAnchor="middle">
                  N
                </SvgText>
                <SvgText x="196" y="135" fontSize="14" fontWeight="800" fill="#111827" textAnchor="middle">
                  E
                </SvgText>
                <SvgText x="130" y="206" fontSize="14" fontWeight="800" fill="#111827" textAnchor="middle">
                  S
                </SvgText>
                <SvgText x="64" y="135" fontSize="14" fontWeight="800" fill="#111827" textAnchor="middle">
                  W
                </SvgText>

                {/* Crosshair lines */}
                <Line x1="130" y1="74" x2="130" y2="186" stroke="#9CA3AF" strokeWidth="1.2" />
                <Line x1="74" y1="130" x2="186" y2="130" stroke="#9CA3AF" strokeWidth="1.2" />

                {/* Center Emblem */}
                <Circle cx="130" cy="130" r="22" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.5" />
                <SvgText x="130" y="136" fontSize="20" fontWeight="800" fill="#F97316" textAnchor="middle">
                  ॐ
                </SvgText>
              </G>
            </Svg>

            {/* Degree Pill + Verdict */}
            <View style={styles.degreePill}>
              <Text style={styles.degreePillText}>
                {degree}° {dirLabel}
              </Text>
            </View>
            <Text style={[styles.verdictText, { color: verdictColor }]}>{verdict}</Text>

            {hasInterference && (
              <View style={styles.warnBox}>
                <AppIcon name="warning" size={16} color="#B91C1C" />
                <Text style={styles.warnText}>
                  Magnetic interference ({microTesla} μT) — move away from metal or use Manual mode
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

          {/* Vaastu Q&A Guidance Cards (Images 1 & 4) */}
          <View style={{ gap: 12 }}>
            {tips.map((tip, i) => (
              <View key={i} style={styles.qaCard}>
                <Text style={styles.qaQuestion}>{tip.q}</Text>
                <Text style={styles.qaAnswer}>{tip.a}</Text>
              </View>
            ))}
          </View>

          {/* Talk to Vaastu Expert Bar (Image 4) */}
          <View style={styles.expertBar}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
              <View style={styles.expertIcon}>
                <AppIcon name="phone" size={16} color="#FFFFFF" />
              </View>
              <Text style={styles.expertText}>Talk to Vaastu expert.</Text>
            </View>
            <TouchableOpacity onPress={onNavigateHome} style={styles.consultBtn}>
              <Text style={styles.consultBtnText}>Consult now</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  // ================= HOME / OFFICE ROOM LIST SCREEN (Images 2, 3 & 6) =================
  return (
    <View style={styles.listRoot}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.listTitle}>Vaastu</Text>
        <TouchableOpacity
          onPress={() => setShowAboutModal(true)}
          style={styles.iconBtn}
          accessibilityLabel="About Vaastu"
        >
          <AppIcon name="help" size={20} color="#374151" />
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
            <AppIcon name="chevronRight" size={16} color="#6B7280" />
          </TouchableOpacity>
        ))}
      </View>

      {/* About Vaastu Modal (Image 6) */}
      <Modal visible={showAboutModal} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.aboutCard}>
            <TouchableOpacity
              onPress={() => setShowAboutModal(false)}
              style={styles.aboutClose}
              accessibilityLabel="Close"
            >
              <AppIcon name="close" size={20} color="#111827" />
            </TouchableOpacity>
            <Text style={styles.aboutTitle}>About Vaastu</Text>
            <Text style={styles.aboutBody}>
              Vaastu is an ancient Indian science which helps to identify energy associated with
              each space, building or land. It focuses on creating harmonious and balanced living
              spaces with energy flows.
            </Text>
            <TouchableOpacity
              onPress={() => setShowAboutModal(false)}
              style={styles.aboutBtn}
            >
              <Text style={styles.aboutBtnText}>Explore Home/Office</Text>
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
  listTitle: { color: '#111827', fontSize: 18, fontWeight: '800' },
  topTitle: { flex: 1, color: '#111827', fontSize: 17, fontWeight: '800' },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  shareText: { color: '#111827', fontSize: 12, fontWeight: '700' },
  underlineTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginBottom: 4,
  },
  underlineTab: {
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  underlineTabActive: { borderBottomColor: '#F97316' },
  underlineTabText: { color: '#6B7280', fontSize: 14, fontWeight: '700' },
  underlineTabTextActive: { color: '#F97316' },
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  listRowText: { color: '#111827', fontSize: 15, fontWeight: '600' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 24,
  },
  aboutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    gap: 14,
  },
  aboutClose: { alignSelf: 'flex-end' },
  aboutTitle: { color: '#111827', fontSize: 18, fontWeight: '800' },
  aboutBody: { color: '#374151', fontSize: 14, lineHeight: 21, textAlign: 'center' },
  aboutBtn: {
    width: '100%',
    backgroundColor: '#F97316',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  aboutBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },

  // Detail Compass
  promptBanner: {
    backgroundColor: '#0F766E',
    borderRadius: 14,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  promptIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptText: { flex: 1, color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  promptCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  instruction: { color: '#6B7280', fontSize: 14, textAlign: 'center', lineHeight: 20 },
  controlsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  ctrlBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  ctrlLive: { backgroundColor: '#DCFCE7', borderColor: '#86EFAC' },
  ctrlManual: { backgroundColor: '#F3F4F6', borderColor: '#D1D5DB' },
  ctrlLocked: { backgroundColor: '#F97316', borderColor: '#EA580C' },
  pointerQuestion: { color: '#EF4444', fontSize: 18, fontWeight: '900', marginBottom: -8 },
  degreePill: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#EFF6FF',
  },
  degreePillText: { color: '#1D4ED8', fontSize: 14, fontWeight: '700' },
  verdictText: { fontSize: 22, fontWeight: '900' },
  warnBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    padding: 8,
    borderRadius: 10,
  },
  warnText: { color: '#B91C1C', fontSize: 11, fontWeight: '600', flex: 1 },
  adjBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: '#FFEDD5',
    borderWidth: 1,
    borderColor: '#FDBA74',
  },
  adjBtnText: { color: '#C2410C', fontSize: 12, fontWeight: '800' },
  qaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    gap: 6,
  },
  qaQuestion: { color: '#111827', fontSize: 14, fontWeight: '800' },
  qaAnswer: { color: '#4B5563', fontSize: 13, lineHeight: 19 },
  expertBar: {
    backgroundColor: '#FDE047',
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  expertIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  expertText: { color: '#111827', fontSize: 14, fontWeight: '800' },
  consultBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  consultBtnText: { color: '#111827', fontSize: 12, fontWeight: '800' },
});
