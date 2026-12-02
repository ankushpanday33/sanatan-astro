import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StoryItem } from '../types';
import { AppIcon } from './AppIcon';

interface StoryModalProps {
  story: StoryItem | null;
  onClose: () => void;
  onGoToBhagya: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({ story, onClose, onGoToBhagya }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  if (!story) return null;

  const slide = story.slides[slideIdx] ?? story.slides[0];

  return (
    <Modal visible={!!story} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* Progress */}
          <View style={styles.progressRow}>
            {story.slides.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.progressBar,
                  { backgroundColor: i <= slideIdx ? '#fbbf24' : 'rgba(255,255,255,0.2)' },
                ]}
              />
            ))}
          </View>

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.iconWrap}>
                <AppIcon name="sparkles" size={20} color="#FDE68A" />
              </View>
              <View>
                <Text style={styles.title}>{story.title}</Text>
                <Text style={styles.subtitle}>{story.subtitle}</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => { setSlideIdx(0); onClose(); }}
              style={styles.closeBtn}
              accessibilityLabel="Close story"
            >
              <AppIcon name="close" size={20} color="#FEF3C7" />
            </TouchableOpacity>
          </View>

          {/* Center Slide */}
          <View style={styles.bodyWrap}>
            <View style={styles.headingPill}>
              <Text style={styles.headingText}>{slide.heading}</Text>
            </View>
            <Text style={styles.highlight}>{slide.highlight}</Text>
            <Text style={styles.body}>{slide.body}</Text>
            {slide.meta && (
              <View style={styles.metaBox}>
                <Text style={styles.metaText}>{slide.meta}</Text>
              </View>
            )}
          </View>

          {/* Actions */}
          <View style={styles.footer}>
            <TouchableOpacity
              onPress={() => {
                setSlideIdx(0);
                onClose();
                onGoToBhagya();
              }}
              style={styles.bhagyaBtn}
            >
              <Text style={styles.bhagyaBtnText}>Explore Full Insights in Bhagya →</Text>
            </TouchableOpacity>
            <View style={styles.navRow}>
              <TouchableOpacity
                disabled={slideIdx === 0}
                onPress={() => setSlideIdx((i) => Math.max(0, i - 1))}
                style={[styles.navBtn, slideIdx === 0 && { opacity: 0.35 }]}
              >
                <AppIcon name="chevronLeft" size={16} color="#FEF3C7" />
                <Text style={styles.navBtnText}>Prev</Text>
              </TouchableOpacity>
              <Text style={styles.counter}>
                {slideIdx + 1} / {story.slides.length}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  if (slideIdx < story.slides.length - 1) setSlideIdx((i) => i + 1);
                  else {
                    setSlideIdx(0);
                    onClose();
                  }
                }}
                style={styles.navBtn}
              >
                <Text style={styles.navBtnText}>
                  {slideIdx === story.slides.length - 1 ? 'Done' : 'Next'}
                </Text>
                <AppIcon name="chevronRight" size={16} color="#FEF3C7" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.92)',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#261309',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.35)',
    padding: 18,
    minHeight: 540,
    justifyContent: 'space-between',
  },
  progressRow: { flexDirection: 'row', gap: 6, marginBottom: 14 },
  progressBar: { flex: 1, height: 3.5, borderRadius: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(245,158,11,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: '#fef3c7', fontSize: 15, fontWeight: '700' },
  subtitle: { color: '#fcd34d', fontSize: 12, opacity: 0.75 },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { color: '#fef3c7', fontSize: 16, fontWeight: '700' },
  bodyWrap: { alignItems: 'center', paddingVertical: 24, gap: 12 },
  headingPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(245,158,11,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.35)',
  },
  headingText: { color: '#fcd34d', fontSize: 12, fontWeight: '600' },
  highlight: { color: '#ffffff', fontSize: 22, fontWeight: '800', textAlign: 'center' },
  body: { color: '#fde68a', fontSize: 14, lineHeight: 22, textAlign: 'center', opacity: 0.92 },
  metaBox: {
    marginTop: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  metaText: { color: '#fcd34d', fontSize: 12, textAlign: 'center' },
  footer: { gap: 10 },
  bhagyaBtn: {
    backgroundColor: '#f59e0b',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  bhagyaBtnText: { color: '#1c1008', fontWeight: '800', fontSize: 13 },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  navBtnText: { color: '#fef3c7', fontSize: 12, fontWeight: '600' },
  counter: { color: 'rgba(253,230,138,0.7)', fontSize: 12 },
});
