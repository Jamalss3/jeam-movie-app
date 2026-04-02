import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, fontSizes, borderRadius } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.38;

const MovieCard = ({ movie, onPress, onBookmark, isBookmarked, size = 'medium' }) => {
  const cardWidth = size === 'large' ? width * 0.55 : CARD_WIDTH;
  const cardHeight = cardWidth * 1.5;

  return (
    <TouchableOpacity style={[styles.card, { width: cardWidth }]} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.posterContainer, { height: cardHeight }]}>
        {movie.poster ? (
          <Image
            source={{ uri: movie.poster }}
            style={styles.poster}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.poster, styles.placeholderPoster]}>
            <Ionicons name="film-outline" size={40} color={colors.textMuted} />
          </View>
        )}
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={10} color={colors.primary} />
          <Text style={styles.ratingText}>{movie.rating?.toFixed(1)}</Text>
        </View>
        {onBookmark && (
          <TouchableOpacity style={styles.bookmarkBtn} onPress={() => onBookmark(movie)}>
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={18}
              color={isBookmarked ? colors.primary : colors.text}
            />
          </TouchableOpacity>
        )}
        <View style={styles.typeBadge}>
          <Text style={styles.typeText}>{movie.type === 'series' ? 'TV' : 'Film'}</Text>
        </View>
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.year}>
          {movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  posterContainer: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    backgroundColor: colors.card,
    position: 'relative',
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  placeholderPoster: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingBadge: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    backgroundColor: 'rgba(0,0,0,0.75)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    gap: 2,
  },
  ratingText: {
    color: colors.text,
    fontSize: fontSizes.xs,
    fontWeight: '600',
  },
  bookmarkBtn: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 4,
    borderRadius: borderRadius.sm,
  },
  typeBadge: {
    position: 'absolute',
    bottom: spacing.xs,
    left: spacing.xs,
    backgroundColor: colors.primary,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  typeText: {
    color: colors.text,
    fontSize: fontSizes.xs,
    fontWeight: '700',
  },
  info: {
    marginTop: spacing.xs,
    paddingHorizontal: 2,
  },
  title: {
    color: colors.text,
    fontSize: fontSizes.sm,
    fontWeight: '600',
  },
  year: {
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    marginTop: 2,
  },
});

export default MovieCard;
