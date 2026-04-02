import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeroCarousel from '../components/HeroCarousel';
import MovieCarousel from '../components/MovieCarousel';
import { movieService, bookmarkService } from '../services/api';
import { colors, spacing, fontSizes } from '../theme/colors';
import { useAuth } from '../hooks/useAuth';

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [recentMovies, setRecentMovies] = useState([]);
  const [series, setSeries] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [featured, trending, recent, seriesRes] = await Promise.all([
        movieService.getFeatured(),
        movieService.getTrending(),
        movieService.getAll({ sort: '-createdAt', limit: 10 }),
        movieService.getAll({ type: 'series', limit: 10 }),
      ]);
      setFeaturedMovies(featured.data);
      setTrendingMovies(trending.data);
      setRecentMovies(recent.data.movies);
      setSeries(seriesRes.data.movies);

      if (user) {
        const bookmarks = await bookmarkService.getAll();
        setBookmarkedIds(bookmarks.data.map((b) => b.movieId?._id));
      }
    } catch (err) {
      console.error('Error fetching home data:', err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleBookmark = async (movie) => {
    if (!user) {
      navigation.navigate('Profile');
      return;
    }
    try {
      if (bookmarkedIds.includes(movie._id)) {
        await bookmarkService.remove(movie._id);
        setBookmarkedIds((prev) => prev.filter((id) => id !== movie._id));
      } else {
        await bookmarkService.add(movie._id);
        setBookmarkedIds((prev) => [...prev, movie._id]);
      }
    } catch (err) {
      console.error('Bookmark error:', err.message);
    }
  };

  const goToMovie = (movie) => navigation.navigate('MovieDetails', { movieId: movie._id });

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchData(); }} tintColor={colors.primary} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.logo}>🎬 Jeam</Text>
          <Text style={styles.greeting}>
            {user ? `Hi, ${user.name?.split(' ')[0]}` : 'Good evening'}
          </Text>
        </View>

        <HeroCarousel movies={featuredMovies} onPress={goToMovie} />

        <MovieCarousel
          title="🔥 Trending Now"
          movies={trendingMovies}
          onMoviePress={goToMovie}
          onBookmark={handleBookmark}
          bookmarkedIds={bookmarkedIds}
          size="large"
        />

        <MovieCarousel
          title="🆕 Latest Movies"
          movies={recentMovies}
          onMoviePress={goToMovie}
          onBookmark={handleBookmark}
          bookmarkedIds={bookmarkedIds}
        />

        <MovieCarousel
          title="📺 TV Series"
          movies={series}
          onMoviePress={goToMovie}
          onBookmark={handleBookmark}
          bookmarkedIds={bookmarkedIds}
        />

        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  logo: {
    color: colors.primary,
    fontSize: fontSizes.xl,
    fontWeight: '800',
  },
  greeting: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
  },
  spacer: {
    height: spacing.xxl,
  },
});

export default HomeScreen;
