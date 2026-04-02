import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import MovieCard from '../components/MovieCard';
import { bookmarkService } from '../services/api';
import { colors, spacing, fontSizes } from '../theme/colors';
import { useAuth } from '../hooks/useAuth';

const BookmarksScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = useCallback(async () => {
    if (!user) { setLoading(false); return; }
    try {
      const res = await bookmarkService.getAll();
      setBookmarks(res.data.map((b) => b.movieId).filter(Boolean));
    } catch (err) {
      console.error('Error fetching bookmarks:', err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchBookmarks);
    return unsubscribe;
  }, [navigation, fetchBookmarks]);

  const handleRemove = async (movieId) => {
    try {
      await bookmarkService.remove(movieId);
      setBookmarks((prev) => prev.filter((m) => m._id !== movieId));
    } catch (err) {
      console.error('Remove bookmark error:', err.message);
    }
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Ionicons name="bookmark-outline" size={64} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>Sign in to bookmark movies</Text>
          <TouchableOpacity
            style={styles.signInBtn}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={styles.signInText}>Go to Profile</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <View style={styles.header}>
        <Text style={styles.title}>My Bookmarks</Text>
        <Text style={styles.count}>{bookmarks.length} saved</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
      ) : bookmarks.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="bookmark-outline" size={64} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No bookmarks yet</Text>
          <Text style={styles.emptySubtitle}>Save movies to watch later</Text>
        </View>
      ) : (
        <FlatList
          data={bookmarks}
          numColumns={2}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              onPress={() => navigation.navigate('MovieDetails', { movieId: item._id })}
              onBookmark={() => handleRemove(item._id)}
              isBookmarked
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  title: { color: colors.text, fontSize: fontSizes.xxl, fontWeight: '800' },
  count: { color: colors.textMuted, fontSize: fontSizes.sm },
  loader: { marginTop: spacing.xxl },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: { color: colors.text, fontSize: fontSizes.lg, fontWeight: '700', textAlign: 'center' },
  emptySubtitle: { color: colors.textMuted, fontSize: fontSizes.md, textAlign: 'center' },
  signInBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: 100,
    marginTop: spacing.sm,
  },
  signInText: { color: colors.background, fontWeight: '700', fontSize: fontSizes.md },
  grid: { paddingHorizontal: spacing.md, paddingTop: spacing.md },
  columnWrapper: { gap: spacing.sm },
});

export default BookmarksScreen;
