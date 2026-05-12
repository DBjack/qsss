import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';

interface OnboardingScreenProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function OnboardingScreen({ onNext, onSkip }: OnboardingScreenProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    {
      title: '记录每一餐',
      subtitle1: '轻松管理你的饮食日记',
      subtitle2: '养成健康好习惯',
    },
    {
      title: '营养分析',
      subtitle1: '智能分析每餐营养成分',
      subtitle2: '科学搭配健康饮食',
    },
    {
      title: '健康目标',
      subtitle1: '设定个人健康目标',
      subtitle2: '见证你的进步与成长',
    },
  ];

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      onNext();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusBar}>
        <Text style={styles.time}>9:41</Text>
        <View style={styles.statusIcons}>
          <Icon name="signal" size={12} color={colors.text.primary} />
          <Icon name="wifi" size={12} color={colors.text.primary} />
          <Icon name="battery-full" size={14} color={colors.text.primary} />
        </View>
      </View>
      <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
        <Text style={styles.skipText}>跳过 ></Text>
      </TouchableOpacity>
      <View style={styles.spacer} />
      <View style={styles.illusBox}>
        <View style={styles.illusBg}>
          <View style={styles.bowl}>
            <View style={styles.bowlInner}>
              <View style={styles.vegRow}>
                <View style={[styles.veg, { backgroundColor: colors.orange }]} />
                <View style={[styles.veg, { backgroundColor: colors.pink }]} />
                <View style={[styles.veg, { backgroundColor: colors.green.dark }]} />
                <View style={[styles.vegSmall, { backgroundColor: '#FFD89E' }]} />
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.spacerSmall} />
      <View style={styles.textBox}>
        <Text style={styles.title}>{pages[currentPage].title}</Text>
        <Text style={styles.subtitle}>{pages[currentPage].subtitle1}</Text>
        <Text style={styles.subtitle}>{pages[currentPage].subtitle2}</Text>
      </View>
      <View style={styles.spacer} />
      <View style={styles.dotsRow}>
        {pages.map((_, index) => (
          <View
            key={index}
            style={[
              index === currentPage ? styles.activeDot : styles.dot,
            ]}
          />
        ))}
      </View>
      <View style={styles.spacerMini} />
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextText}>{currentPage < pages.length - 1 ? '下一步' : '开始'}
</Text>
        <Icon name="arrow-right" size={16} color={colors.white} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 0,
    paddingTop: 44,
    paddingBottom: 28,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 20,
    paddingHorizontal: 28,
  },
  time: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text.primary,
  },
  statusIcons: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  skipButton: {
    paddingHorizontal: 28,
    paddingTop: 16,
    alignItems: 'flex-end',
  },
  skipText: {
    fontSize: 12,
    color: colors.text.tertiary,
  },
  spacer: {
    height: 30,
  },
  spacerSmall: {
    height: 24,
  },
  spacerMini: {
    height: 24,
  },
  illusBox: {
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illusBg: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: colors.bg.purple.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bowl: {
    width: 160,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bowlInner: {
    width: 140,
    height: 90,
    backgroundColor: colors.green.primary,
    borderRadius: 20,
    borderBottomLeftRadius: 70,
    borderBottomRightRadius: 70,
    alignItems: 'center',
    paddingTop: 10,
    gap: 4,
  },
  vegRow: {
    flexDirection: 'row',
    gap: 6,
  },
  veg: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  vegSmall: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  textBox: {
    paddingHorizontal: 28,
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text.primary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.text.secondary,
    textAlign: 'center',
    width: '100%',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.border.mid,
  },
  activeDot: {
    width: 20,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.purple.primary,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 46,
    backgroundColor: colors.purple.primary,
    borderRadius: 23,
    marginHorizontal: 28,
    gap: 8,
  },
  nextText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
});
