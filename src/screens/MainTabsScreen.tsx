import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';
import DiscoverScreen from './DiscoverScreen';
import StatisticsScreen from './StatisticsScreen';
import ProfileScreen from './ProfileScreen';

type TabName = 'home' | 'discover' | 'statistics' | 'profile';

export default function MainTabsScreen() {
  const [activeTab, setActiveTab] = useState<TabName>('home');

  return (
    <View style={styles.container}>
      {activeTab === 'home' && <HomeContent />}
      {activeTab === 'discover' && <DiscoverScreen />}
      {activeTab === 'statistics' && <StatisticsScreen />}
      {activeTab === 'profile' && <ProfileScreen />}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('home')}>
          <Icon name="home" size={22} color={activeTab === 'home' ? colors.purple.primary : colors.text.secondary} />
          <Text style={[styles.navText, activeTab === 'home' && styles.activeNavText]}>首页</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('discover')}>
          <Icon name="search" size={22} color={activeTab === 'discover' ? colors.purple.primary : colors.text.secondary} />
          <Text style={[styles.navText, activeTab === 'discover' && styles.activeNavText]}>发现</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navCenter}>
          <Icon name="plus" size={24} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('statistics')}>
          <Icon name="bar-chart-2" size={22} color={activeTab === 'statistics' ? colors.purple.primary : colors.text.secondary} />
          <Text style={[styles.navText, activeTab === 'statistics' && styles.activeNavText]}>统计</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('profile')}>
          <Icon name="user" size={22} color={activeTab === 'profile' ? colors.purple.primary : colors.text.secondary} />
          <Text style={[styles.navText, activeTab === 'profile' && styles.activeNavText]}>我的</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function HomeContent() {
  return (
    <ScrollView style={styles.homeContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.statusBar}>
        <Text style={styles.time}>9:41</Text>
        <View style={styles.statusIcons}>
          <Icon name="signal" size={12} color={colors.text.primary} />
          <Icon name="wifi" size={12} color={colors.text.primary} />
          <Icon name="battery-full" size={14} color={colors.text.primary} />
        </View>
      </View>
      <View style={styles.headerBox}>
        <View style={styles.greetCol}>
          <Text style={styles.greetText}>早安，小桃 ☀</Text>
          <Text style={styles.greetSubtitle}>今天也要好好吃饭哦</Text>
        </View>
        <View style={styles.avMini}>
          <Text style={styles.avText}>桃</Text>
        </View>
      </View>
      <View style={styles.calWrap}>
        <View style={styles.calCard}>
          <View style={styles.calRow1}>
            <Text style={styles.calLabel}>今日摄入</Text>
            <Text style={styles.calTarget}>目标 1500 kcal</Text>
          </View>
          <View style={styles.calMid}>
            <Text style={styles.calValue}>892</Text>
            <Text style={styles.calUnit}>kcal</Text>
          </View>
          <View style={styles.progBg}>
            <View style={styles.progFill} />
          </View>
          <View style={styles.calRow2}>
            <View style={styles.calItem}>
              <Text style={styles.calItemValue}>28g</Text>
              <Text style={styles.calItemLabel}>蛋白质</Text>
            </View>
            <View style={styles.calItem}>
              <Text style={styles.calItemValue}>52g</Text>
              <Text style={styles.calItemLabel}>碳水</Text>
            </View>
            <View style={styles.calItem}>
              <Text style={styles.calItemValue}>18g</Text>
              <Text style={styles.calItemLabel}>脂肪</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>今日记录</Text>
          <TouchableOpacity>
            <Text style={styles.sectionMore}>查看全部</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.mealList}>
          <View style={styles.mealItem}>
            <View style={styles.mealIcon}>
              <Icon name="coffee" size={20} color={colors.purple.primary} />
            </View>
            <View style={styles.mealInfo}>
              <Text style={styles.mealName}>早餐</Text>
              <Text style={styles.mealDesc}>燕麦粥 + 牛奶</Text>
            </View>
            <Text style={styles.mealCal}>280 kcal</Text>
          </View>
          <View style={styles.mealItem}>
            <View style={styles.mealIcon}>
              <Icon name="utensils" size={20} color={colors.green.primary} />
            </View>
            <View style={styles.mealInfo}>
              <Text style={styles.mealName}>午餐</Text>
              <Text style={styles.mealDesc}>鸡胸肉沙拉</Text>
            </View>
            <Text style={styles.mealCal}>420 kcal</Text>
          </View>
          <View style={styles.mealItem}>
            <View style={styles.mealIcon}>
              <Icon name="sunset" size={20} color={colors.orange} />
            </View>
            <View style={styles.mealInfo}>
              <Text style={styles.mealName}>晚餐</Text>
              <Text style={styles.mealDesc}>待记录</Text>
            </View>
            <TouchableOpacity style={styles.addBtn}>
              <Text style={styles.addText}>+ 添加</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>健康建议</Text>
        </View>
        <View style={styles.tipCard}>
          <View style={styles.tipIcon}>
            <Icon name="droplets" size={20} color={colors.purple.primary} />
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>记得多喝水</Text>
            <Text style={styles.tipDesc}>今日已饮水 6 杯，建议每天喝 8 杯</Text>
          </View>
          <Icon name="chevron-right" size={16} color={colors.text.secondary} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.purple.soft,
  },
  homeContainer: {
    flex: 1,
    paddingTop: 44,
    paddingBottom: 80,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 20,
    paddingHorizontal: 20,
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
  headerBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  greetCol: {
    gap: 2,
  },
  greetText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
  },
  greetSubtitle: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  avMini: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.purple.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
  },
  calWrap: {
    paddingHorizontal: 20,
  },
  calCard: {
    backgroundColor: colors.purple.primary,
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  calRow1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  calLabel: {
    fontSize: 12,
    color: colors.white,
  },
  calTarget: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
  },
  calMid: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  calValue: {
    fontSize: 34,
    fontWeight: '700',
    color: colors.white,
  },
  calUnit: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    paddingBottom: 4,
  },
  progBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progFill: {
    width: '60%',
    height: '100%',
    backgroundColor: colors.white,
    borderRadius: 3,
  },
  calRow2: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  calItem: {
    alignItems: 'center',
    gap: 4,
  },
  calItemValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  calItemLabel: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.7)',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  sectionMore: {
    fontSize: 11,
    color: colors.purple.mid,
  },
  mealList: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 12,
    gap: 8,
  },
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  mealIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.bg.purple.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mealInfo: {
    flex: 1,
    gap: 2,
  },
  mealName: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text.primary,
  },
  mealDesc: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  mealCal: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.purple.mid,
  },
  addBtn: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: colors.bg.purple.soft,
    borderRadius: 12,
  },
  addText: {
    fontSize: 11,
    color: colors.purple.mid,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    gap: 12,
    marginBottom: 20,
  },
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.bg.purple.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipContent: {
    flex: 1,
    gap: 4,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text.primary,
  },
  tipDesc: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 60,
    backgroundColor: colors.white,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  navItem: {
    alignItems: 'center',
    gap: 4,
  },
  navText: {
    fontSize: 10,
    color: colors.text.secondary,
  },
  activeNavText: {
    color: colors.purple.primary,
  },
  navCenter: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.purple.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20,
  },
});
