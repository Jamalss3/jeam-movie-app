import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  FlatList,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSizes, borderRadius } from '../theme/colors';

const { width, height } = Dimensions.get('window');
const ITEM_HEIGHT = height * 0.38;

const HeroCarousel = ({ movies, onPress }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  useEffect(() => {
    if (!movies || movies.length === 0) return;
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % movies.length;
      setActiveIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 4000);
    return () => clearInterval(interval);
  }, [activeIndex, movies]);

  if (!movies || movies.length === 0) return null;

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={movies}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item._id}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setActiveIndex(index);
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.slide, { width }]}
            onPress={() => onPress && onPress(item)}
            activeOpacity={0.9}
          >
            <Image
              source={{ uri: item.backdrop || item.poster }}
              style={styles.image}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(15,15,26,0.7)', colors.background]}
              style={styles.gradient}
            />
            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={styles.meta}>
                <Ionicons name="star" size={13} color={colors.primary} />
                <Text style={styles.rating}>{item.rating?.toFixed(1)}</Text>
                <Text style={styles.dot}>•</Text>
                <Text style={styles.metaText}>
                  {item.releaseDate ? new Date(item.releaseDate).getFullYear() : ''}
                </Text>
                {item.duration > 0 && (
                  <>
                    <Text style={styles.dot}>•</Text>
                    <Text style={styles.metaText}>{item.duration} min</Text>
                  </>
                )}
              </View>
              <View style={styles.genreTags}>
                {item.genres?.slice(0, 3).map((g) => (
                  <View key={g} style={styles.genreTag}>
                    <Text style={styles.genreText}>{g}</Text>
                  </View>
                ))}
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
      <View style={styles.dots}>
        {movies.map((_, i) => (
          <View
            key={i}
            style={[styles.dot2, i === activeIndex && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT,
    marginBottom: spacing.lg,
  },
  slide: {
    height: ITEM_HEIGHT,
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: ITEM_HEIGHT * 0.6,
  },
  info: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.md,
    right: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: fontSizes.xl,
    fontWeight: '800',
    marginBottom: spacing.xs,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: spacing.sm,
  },
  rating: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: '700',
  },
  dot: {
    color: colors.textMuted,
    fontSize: fontSizes.sm,
  },
  metaText: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
  },
  genreTags: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  genreTag: {
    backgroundColor: 'rgba(255,165,0,0.2)',
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  genreText: {
    color: colors.primary,
    fontSize: fontSizes.xs,
    fontWeight: '600',
  },
  dots: {
    position: 'absolute',
    bottom: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    gap: 4,
  },
  dot2: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.textMuted,
  },
  activeDot: {
    backgroundColor: colors.primary,
    width: 20,
  },
});

export default HeroCarousel;
