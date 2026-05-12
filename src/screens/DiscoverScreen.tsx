import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Icon from '../components/Icon';
import { colors } from '../theme/colors';

export default function DiscoverScreen() {
  const categories = [
    { name: '健康食谱', icon: 'utensils', color: colors.purple.primary },
    { name: '运动健身', icon: 'dumbbell', color: colors.green.primary },
    { name: '睡眠监测', icon: 'moon', color: colors.purple.mid },
    { name: '饮水记录', icon: 'droplets', color: colors.green.dark },
    { name: '体重管理', icon: 'trending-up', color: colors.orange },
  ];

  const articles = [
    { title: '10种低卡路里晚餐推荐', desc: '健康饮食 · 286千卡', tag: '食谱' },
    { title: '办公室瑜伽缓解颈椎疲劳', desc: '运动健身 · 15分钟', tag: '教程' },
    { title: '如何科学计算每日所需...', desc: '营养知识 · 收藏', tag: '科普' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>发现</Text>
        <Icon name="search" size={22} color={colors.text.primary} />
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.searchBar}>
          <Icon name="search" size={16} color={colors.text.tertiary} />
          <Text style={styles.searchPlaceholder}>搜索食谱、运动、科普...</Text>
        </View>
        <View style={styles.categoriesWrap}>
          <Text style={styles.sectionTitle}>快捷功能</Text>
          <View style={styles.categories}>
            {categories.map((cat, index) => (
              <View key={index} style={styles.categoryItem}>
                <View style={[styles.catIcon, { backgroundColor: cat.color + '20' }]}>
                  <Icon name={cat.icon} size={22} color={cat.color} />
                </View>
                <Text style={styles.catName}>{cat.name}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.articlesWrap}>
          <Text style={styles.sectionTitle}>推荐内容</Text>
          {articles.map((article, index) => (
            <View key={index} style={styles.articleCard}>
              <View style={styles.articleContent}>
                <Text style={styles.articleTitle}>{article.title}</Text>
                <Text style={styles.articleDesc}>{article.desc}</Text>
              </View>
              <View style={styles.articleTag}>
                <Text style={styles.tagText}>{article.tag}</Text>
              </View>
            </View>
          ))}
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 40,
    gap: 8,
  },
  searchPlaceholder: {
    fontSize: 13,
    color: colors.text.tertiary,
  },
  categoriesWrap: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 12,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryItem: {
    alignItems: 'center',
    width: 60,
    gap: 6,
  },
  catIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catName: {
    fontSize: 10,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  articlesWrap: {
    marginTop: 20,
    marginBottom: 20,
  },
  articleCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    alignItems: 'center',
  },
  articleContent: {
    flex: 1,
    gap: 4,
  },
  articleTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text.primary,
  },
  articleDesc: {
    fontSize: 11,
    color: colors.text.secondary,
  },
  articleTag: {
    backgroundColor: colors.bg.purple.soft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  tagText: {
    fontSize: 10,
    color: colors.purple.mid,
  },
});
