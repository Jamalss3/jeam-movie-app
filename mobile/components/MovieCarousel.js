import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import MovieCard from './MovieCard';
import { colors, spacing, fontSizes } from '../theme/colors';

const MovieCarousel = ({ title, movies, onMoviePress, onBookmark, bookmarkedIds, size }) => {
  if (!movies || movies.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie._id}
            movie={movie}
            onPress={() => onMoviePress && onMoviePress(movie)}
            onBookmark={onBookmark}
            isBookmarked={bookmarkedIds?.includes(movie._id)}
            size={size}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: fontSizes.lg,
    fontWeight: '700',
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  list: {
    paddingHorizontal: spacing.md,
  },
});

export default MovieCarousel;
