import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import MovieCard from '../components/MovieCard';
import { movieService } from '../services/api';
import { colors, spacing, fontSizes, borderRadius } from '../theme/colors';

const GENRES = ['All', 'Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi', 'Crime', 'Adventure'];

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedType, setSelectedType] = useState('all');

  const search = useCallback(async (text, genre, type) => {
    if (!text && genre === 'All' && type === 'all') {
      setMovies([]);
      return;
    }
    setLoading(true);
    try {
      const params = {};
      if (text) params.search = text;
      if (genre !== 'All') params.genre = genre;
      if (type !== 'all') params.type = type;
      const res = await movieService.getAll(params);
      setMovies(res.data.movies);
    } catch (err) {
      console.error('Search error:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleQueryChange = (text) => {
    setQuery(text);
    search(text, selectedGenre, selectedType);
  };

  const handleGenreSelect = (genre) => {
    setSelectedGenre(genre);
    search(query, genre, selectedType);
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    search(query, selectedGenre, type);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder="Search movies, series..."
            placeholderTextColor={colors.textMuted}
            value={query}
            onChangeText={handleQueryChange}
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => handleQueryChange('')}>
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterRow}>
          {['all', 'movie', 'series'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[styles.filterBtn, selectedType === type && styles.activeFilter]}
              onPress={() => handleTypeSelect(type)}
            >
              <Text style={[styles.filterText, selectedType === type && styles.activeFilterText]}>
                {type === 'all' ? 'All' : type === 'movie' ? 'Movies' : 'Series'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          horizontal
          data={GENRES}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.genreList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.genreChip, selectedGenre === item && styles.activeGenre]}
              onPress={() => handleGenreSelect(item)}
            >
              <Text style={[styles.genreText, selectedGenre === item && styles.activeGenreText]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
      ) : movies.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="film-outline" size={64} color={colors.textMuted} />
          <Text style={styles.emptyText}>
            {query || selectedGenre !== 'All' ? 'No results found' : 'Search for movies & series'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={movies}
          numColumns={2}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.movieGrid}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              onPress={() => navigation.navigate('MovieDetails', { movieId: item._id })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.md, paddingTop: spacing.sm },
  title: { color: colors.text, fontSize: fontSizes.xxl, fontWeight: '800', marginBottom: spacing.md },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  input: { flex: 1, color: colors.text, fontSize: fontSizes.md },
  filterRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  filterBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeFilter: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText: { color: colors.textSecondary, fontSize: fontSizes.sm },
  activeFilterText: { color: colors.background, fontWeight: '700' },
  genreList: { paddingBottom: spacing.sm },
  genreChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    marginRight: spacing.xs,
  },
  activeGenre: { backgroundColor: colors.primary },
  genreText: { color: colors.textSecondary, fontSize: fontSizes.sm },
  activeGenreText: { color: colors.background, fontWeight: '700' },
  loader: { marginTop: spacing.xxl },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: spacing.md },
  emptyText: { color: colors.textMuted, fontSize: fontSizes.md, textAlign: 'center' },
  movieGrid: { paddingHorizontal: spacing.md, paddingTop: spacing.md },
  columnWrapper: { gap: spacing.sm },
});

export default SearchScreen;
