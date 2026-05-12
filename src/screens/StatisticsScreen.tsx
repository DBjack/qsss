import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';

export default function StatisticsScreen() {
  const weeklyData = [
    { day: '周一', value: 1200, active: true },
    { day: '周二', value: 1350, active: true },
    { day: '周三', value: 1100, active: true },
    { day: '周四', value: 1420, active: true },
    { day: '周五', value: 1280, active: true },
    { day: '周六', value: 1500, active: false },
    { day: '周日', value: 0, active: false },
  ];

  const maxValue = Math.max(...weeklyData.map(d => d.value));

  const monthlyStats = [
    { label: '平均摄入', value: '1,285', unit: 'kcal' },
    { label: '达标天数', value: '21', unit: '天' },
    { label: '平均睡眠', value: '7.5', unit: '小时' },
    { label: '平均饮水', value: '6.8', unit: '杯' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>统计</Text>
        <View style={styles.headerRight}>
          <Text style={styles.dateText}>2024年3月</Text>
          <Icon name="chevron-down" size={16} color={colors.text.secondary} />
        </View>
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>本周摄入趋势</Text>
            <View style={styles.summaryBadge}>
              <Text style={styles.badgeText}>较上周 +5%</Text>
            </View>
          </View>
          <View style={styles.chartContainer}>
            {weeklyData.map((item, index) => (
              <View key={index} style={styles.barColumn}>
                <View style={styles.barWrapper}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: item.active ? (item.value / maxValue) * 100 : 0,
                        backgroundColor: item.active ? colors.purple.primary : colors.bg.purple.soft,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.barLabel, !item.active && styles.inactiveLabel]}>
                  {item.day}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.monthlyGrid}>
          {monthlyStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statUnit}>{stat.unit}</Text>
              </View>
            </View>
          ))}
        </View>
        <View style={styles.goalCard}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalTitle}>目标完成情况</Text>
          </View>
          <View style={styles.goalList}>
            <View style={styles.goalItem}>
              <View style={styles.goalLeft}>
                <Icon name="target" size={18} color={colors.purple.primary} />
                <Text style={styles.goalName}>每日卡路里</Text>
              </View>
              <View style={styles.goalRight}>
                <Text style={styles.goalValue}>85%</Text>
                <View style={styles.goalProgress}>
                  <View style={[styles.goalFill, { width: '85%' }]} />
                </View>
              </View>
            </View>
            <View style={styles.goalItem}>
              <View style={styles.goalLeft}>
                <Icon name="droplets" size={18} color={colors.green.primary} />
                <Text style={styles.goalName}>每日饮水</Text>
              </View>
              <View style={styles.goalRight}>
                <Text style={styles.goalValue}>75%</Text>
                <View style={styles.goalProgress}>
                  <View style={[styles.goalFill, { width: '75%', backgroundColor: colors.green.primary }]} />
                </View>
              </View>
            </View>
            <View style={styles.goalItem}>
              <View style={styles.goalLeft}>
                <Icon name="moon" size={18} color={colors.purple.mid} />
                <Text style={styles.goalName}>每日睡眠</Text>
              </View>
              <View style={styles.goalRight}>
                <Text style={styles.goalValue}>90%</Text>
                <View style={styles.goalProgress}>
                  <View style={[styles.goalFill, { width: '90%', backgroundColor: colors.purple.mid }]} />
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.purple.soft,
    paddingTop: 44,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 18,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  summaryBadge: {
    backgroundColor: colors.green.light,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 10,
    color: colors.green.dark,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    height: 100,
    justifyContent: 'flex-end',
  },
  bar: {
    width: 24,
    borderRadius: 12,
    minHeight: 4,
  },
  barLabel: {
    fontSize: 10,
    color: colors.text.secondary,
    marginTop: 6,
  },
  inactiveLabel: {
    color: colors.text.tertiary,
  },
  monthlyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 20,
  },
  statCard: {
    width: '47%',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
  },
  statLabel: {
    fontSize: 11,
    color: colors.text.secondary,
    marginBottom: 6,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text.primary,
  },
  statUnit: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  goalCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 18,
    marginTop: 20,
    marginBottom: 20,
  },
  goalHeader: {
    marginBottom: 16,
  },
  goalTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  goalList: {
    gap: 16,
  },
  goalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  goalName: {
    fontSize: 13,
    color: colors.text.primary,
  },
  goalRight: {
    alignItems: 'flex-end',
    gap: 6,
  },
  goalValue: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.purple.primary,
  },
  goalProgress: {
    width: 80,
    height: 6,
    backgroundColor: colors.bg.purple.soft,
    borderRadius: 3,
    overflow: 'hidden',
  },
  goalFill: {
    height: '100%',
    backgroundColor: colors.purple.primary,
    borderRadius: 3,
  },
});
