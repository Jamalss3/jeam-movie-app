import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSizes, borderRadius } from '../theme/colors';

const NEWS = [
  {
    id: '1',
    title: 'Top 10 Most Anticipated Movies of 2024',
    category: 'Movies',
    time: '2 hours ago',
    icon: 'film',
    description:
      'From blockbuster sequels to indie darlings, here are the most anticipated films coming to theaters and streaming platforms this year.',
  },
  {
    id: '2',
    title: 'Streaming Wars: Who Won 2023?',
    category: 'Streaming',
    time: '5 hours ago',
    icon: 'tv',
    description:
      'Netflix, Disney+, HBO Max and Apple TV+ all had landmark years. We break down which service came out on top with the best original content.',
  },
  {
    id: '3',
    title: 'Award Season Preview: Early Predictions',
    category: 'Awards',
    time: '1 day ago',
    icon: 'trophy',
    description:
      'As awards season heats up, several films are already emerging as frontrunners for the Oscars and Golden Globes. Here are our early predictions.',
  },
  {
    id: '4',
    title: 'New Releases This Week',
    category: 'New',
    time: '1 day ago',
    icon: 'star',
    description:
      "This week brings a mix of major studio releases and streaming debuts. Don't miss these highly-rated titles dropping this week.",
  },
  {
    id: '5',
    title: 'Behind the Scenes: Biggest Stunts of 2023',
    category: 'Feature',
    time: '2 days ago',
    icon: 'flame',
    description:
      "From impossible car chases to breathtaking aerial sequences, here's a look at the most impressive practical stunt work in recent cinema.",
  },
  {
    id: '6',
    title: 'Interview: Christopher Nolan on His Next Film',
    category: 'Interview',
    time: '3 days ago',
    icon: 'mic',
    description:
      'The acclaimed director sits down to discuss his upcoming project, his philosophy on storytelling, and why he still prefers practical effects.',
  },
];

const NewsScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <View style={styles.header}>
        <Text style={styles.title}>Entertainment News</Text>
        <Text style={styles.subtitle}>Stay up to date</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {NEWS.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.8}>
            <View style={styles.iconContainer}>
              <Ionicons name={item.icon} size={28} color={colors.primary} />
            </View>
            <View style={styles.cardContent}>
              <View style={styles.cardMeta}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{item.category}</Text>
                </View>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.md, paddingTop: spacing.sm, paddingBottom: spacing.md },
  title: { color: colors.text, fontSize: fontSizes.xxl, fontWeight: '800' },
  subtitle: { color: colors.textMuted, fontSize: fontSizes.sm, marginTop: 2 },
  content: { paddingHorizontal: spacing.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    gap: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,165,0,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  cardContent: { flex: 1 },
  cardMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  categoryBadge: {
    backgroundColor: 'rgba(255,165,0,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  categoryText: { color: colors.primary, fontSize: fontSizes.xs, fontWeight: '700' },
  time: { color: colors.textMuted, fontSize: fontSizes.xs },
  cardTitle: { color: colors.text, fontSize: fontSizes.md, fontWeight: '700', marginBottom: spacing.xs },
  cardDescription: { color: colors.textSecondary, fontSize: fontSizes.sm, lineHeight: 20 },
});

export default NewsScreen;
