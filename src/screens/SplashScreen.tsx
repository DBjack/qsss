import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <View style={styles.container}>
      <View style={styles.logoCircle}>
        <Icon name="leaf" size={64} color={colors.white} />
      </View>
      <Text style={styles.title}>轻食生活</Text>
      <Text style={styles.subtitle}>Light Food Life</Text>
      <View style={styles.dotsRow}>
        <View style={[styles.dot, { backgroundColor: colors.purple.primary }]} />
        <View style={[styles.dot, { backgroundColor: colors.green.primary }]} />
        <View style={[styles.dot, { backgroundColor: colors.purple.mid }]} />
      </View>
      <View style={styles.spacer} />
      <Text style={styles.tagline}>健康每一天</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.purple.soft,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 60,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.purple.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.purple.dark,
    letterSpacing: 4,
    marginTop: 24,
  },
  subtitle: {
    fontSize: 14,
    color: colors.text.secondary,
    letterSpacing: 3,
    marginTop: 8,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  spacer: {
    height: 80,
  },
  tagline: {
    fontSize: 13,
    color: colors.text.tertiary,
    letterSpacing: 2,
  },
});
