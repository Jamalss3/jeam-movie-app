import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { movieService, bookmarkService } from '../services/api';
import { colors, spacing, fontSizes, borderRadius } from '../theme/colors';
import { useAuth } from '../hooks/useAuth';

const { width, height } = Dimensions.get('window');

const MovieDetailsScreen = ({ route, navigation }) => {
  const { movieId } = route.params;
  const { user } = useAuth();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);

  useEffect(() => {
    fetchMovie();
  }, [movieId]);

  const fetchMovie = async () => {
    try {
      const [movieRes] = await Promise.all([movieService.getById(movieId)]);
      setMovie(movieRes.data);
      if (user) {
        const checkRes = await bookmarkService.check(movieId);
        setBookmarked(checkRes.data.bookmarked);
      }
    } catch (err) {
      console.error('Error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBookmark = async () => {
    if (!user) return navigation.navigate('Profile');
    setBookmarkLoading(true);
    try {
      if (bookmarked) {
        await bookmarkService.remove(movieId);
        setBookmarked(false);
      } else {
        await bookmarkService.add(movieId);
        setBookmarked(true);
      }
    } catch (err) {
      console.error('Bookmark error:', err.message);
    } finally {
      setBookmarkLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.loading}>
        <Text style={styles.errorText}>Movie not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Backdrop */}
        <View style={styles.backdropContainer}>
          <Image
            source={{ uri: movie.backdrop || movie.poster }}
            style={styles.backdrop}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.3)', colors.background]}
            style={styles.backdropGradient}
          />
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.bookmarkBtn} onPress={handleBookmark} disabled={bookmarkLoading}>
            <Ionicons
              name={bookmarked ? 'bookmark' : 'bookmark-outline'}
              size={24}
              color={bookmarked ? colors.primary : colors.text}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Poster + Info */}
          <View style={styles.posterRow}>
            <Image
              source={{ uri: movie.poster }}
              style={styles.poster}
              resizeMode="cover"
            />
            <View style={styles.mainInfo}>
              <Text style={styles.title}>{movie.title}</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color={colors.primary} />
                <Text style={styles.rating}>{movie.rating?.toFixed(1)}</Text>
                <Text style={styles.ratingMax}>/10</Text>
              </View>
              <View style={styles.metaGrid}>
                {movie.releaseDate && (
                  <View style={styles.metaItem}>
                    <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
                    <Text style={styles.metaText}>
                      {new Date(movie.releaseDate).getFullYear()}
                    </Text>
                  </View>
                )}
                {movie.duration > 0 && (
                  <View style={styles.metaItem}>
                    <Ionicons name="time-outline" size={14} color={colors.textMuted} />
                    <Text style={styles.metaText}>{movie.duration} min</Text>
                  </View>
                )}
                {movie.type === 'series' && (
                  <View style={styles.metaItem}>
                    <Ionicons name="tv-outline" size={14} color={colors.textMuted} />
                    <Text style={styles.metaText}>{movie.seasons} seasons</Text>
                  </View>
                )}
                {movie.language && (
                  <View style={styles.metaItem}>
                    <Ionicons name="globe-outline" size={14} color={colors.textMuted} />
                    <Text style={styles.metaText}>{movie.language}</Text>
                  </View>
                )}
              </View>
              {movie.director && (
                <Text style={styles.director}>Dir. {movie.director}</Text>
              )}
            </View>
          </View>

          {/* Genres */}
          <View style={styles.genreRow}>
            {movie.genres?.map((g) => (
              <View key={g} style={styles.genreChip}>
                <Text style={styles.genreText}>{g}</Text>
              </View>
            ))}
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Overview</Text>
            <Text style={styles.description}>{movie.description}</Text>
          </View>

          {/* Cast */}
          {movie.cast && movie.cast.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cast</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {movie.cast.map((actor, i) => (
                  <View key={i} style={styles.castItem}>
                    <View style={styles.castAvatar}>
                      {actor.photo ? (
                        <Image source={{ uri: actor.photo }} style={styles.castPhoto} />
                      ) : (
                        <Ionicons name="person" size={28} color={colors.textMuted} />
                      )}
                    </View>
                    <Text style={styles.castName} numberOfLines={2}>
                      {actor.name}
                    </Text>
                    <Text style={styles.castRole} numberOfLines={1}>
                      {actor.character}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  errorText: { color: colors.error, fontSize: fontSizes.md },
  backdropContainer: { height: height * 0.35, position: 'relative' },
  backdrop: { width: '100%', height: '100%' },
  backdropGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%' },
  backBtn: {
    position: 'absolute',
    top: 50,
    left: spacing.md,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: spacing.sm,
    borderRadius: borderRadius.full,
  },
  bookmarkBtn: {
    position: 'absolute',
    top: 50,
    right: spacing.md,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: spacing.sm,
    borderRadius: borderRadius.full,
  },
  content: { paddingHorizontal: spacing.md, paddingTop: spacing.md },
  posterRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  poster: { width: 110, height: 165, borderRadius: borderRadius.md },
  mainInfo: { flex: 1, justifyContent: 'center' },
  title: { color: colors.text, fontSize: fontSizes.xl, fontWeight: '800', marginBottom: spacing.xs },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: spacing.xs },
  rating: { color: colors.primary, fontSize: fontSizes.lg, fontWeight: '700' },
  ratingMax: { color: colors.textMuted, fontSize: fontSizes.sm },
  metaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginBottom: spacing.xs },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { color: colors.textSecondary, fontSize: fontSizes.sm },
  director: { color: colors.textMuted, fontSize: fontSizes.sm, fontStyle: 'italic' },
  genreRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginBottom: spacing.md },
  genreChip: {
    backgroundColor: 'rgba(255,165,0,0.15)',
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  genreText: { color: colors.primary, fontSize: fontSizes.xs, fontWeight: '600' },
  section: { marginBottom: spacing.lg },
  sectionTitle: { color: colors.text, fontSize: fontSizes.lg, fontWeight: '700', marginBottom: spacing.sm },
  description: { color: colors.textSecondary, fontSize: fontSizes.md, lineHeight: 22 },
  castItem: { alignItems: 'center', width: 80, marginRight: spacing.sm },
  castAvatar: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
    overflow: 'hidden',
  },
  castPhoto: { width: '100%', height: '100%' },
  castName: { color: colors.text, fontSize: fontSizes.xs, fontWeight: '600', textAlign: 'center' },
  castRole: { color: colors.textMuted, fontSize: fontSizes.xs, textAlign: 'center' },
});

export default MovieDetailsScreen;
