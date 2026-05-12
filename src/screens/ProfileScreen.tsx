import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';

export default function ProfileScreen() {
  const userInfo = {
    name: '小桃',
    age: 25,
    height: 165,
    weight: 55,
  };

  const menuItems = [
    { icon: 'user', label: '个人资料', action: '>' },
    { icon: 'bell', label: '消息通知', action: '>' },
    { icon: 'shield', label: '隐私设置', action: '>' },
    { icon: 'clock', label: '历史记录', action: '>' },
    { icon: 'star', label: '我的收藏', action: '>' },
    { icon: 'settings', label: '设置', action: '>' },
    { icon: 'help-circle', label: '帮助与反馈', action: '>' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>我的</Text>
        <Icon name="settings" size={22} color={colors.text.primary} />
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>桃</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{userInfo.name}</Text>
            <View style={styles.userStats}>
              <Text style={styles.statText}>{userInfo.age}岁</Text>
              <Text style={styles.statDot}>·</Text>
              <Text style={styles.statText}>{userInfo.height}cm</Text>
              <Text style={styles.statDot}>·</Text>
              <Text style={styles.statText}>{userInfo.weight}kg</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>编辑</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.achievementCard}>
          <Text style={styles.achieveTitle}>健康成就</Text>
          <View style={styles.achieveStats}>
            <View style={styles.achieveItem}>
              <Text style={styles.achieveValue}>32</Text>
              <Text style={styles.achieveLabel}>连续打卡</Text>
            </View>
            <View style={styles.achieveDivider} />
            <View style={styles.achieveItem}>
              <Text style={styles.achieveValue}>98%</Text>
              <Text style={styles.achieveLabel}>目标完成</Text>
            </View>
            <View style={styles.achieveDivider} />
            <View style={styles.achieveItem}>
              <Text style={styles.achieveValue}>15</Text>
              <Text style={styles.achieveLabel}>获得徽章</Text>
            </View>
          </View>
        </View>
        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem}>
              <View style={styles.menuLeft}>
                <View style={styles.menuIcon}>
                  <Icon name={item.icon} size={18} color={colors.purple.mid} />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <Icon name="chevron-right" size={16} color={colors.text.tertiary} />
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>退出登录</Text>
        </TouchableOpacity>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.purple.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.white,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
    gap: 4,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  userStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  statDot: {
    fontSize: 12,
    color: colors.text.tertiary,
    marginHorizontal: 6,
  },
  editBtn: {
    backgroundColor: colors.bg.purple.soft,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  editBtnText: {
    fontSize: 12,
    color: colors.purple.mid,
  },
  achievementCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 18,
    marginTop: 16,
  },
  achieveTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 16,
  },
  achieveStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  achieveItem: {
    alignItems: 'center',
    gap: 4,
  },
  achieveValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.purple.primary,
  },
  achieveLabel: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  achieveDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border.light,
  },
  menuCard: {
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingVertical: 8,
    marginTop: 16,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.bg.purple.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 14,
    color: colors.text.primary,
  },
  logoutBtn: {
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 30,
  },
  logoutText: {
    fontSize: 14,
    color: colors.red,
  },
});
