import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const EMPTY_FORM = {
  title: '', description: '', genres: '', poster: '', backdrop: '', rating: '',
  releaseDate: '', duration: '', director: '', language: 'English', country: '',
  type: 'movie', featured: false, trending: false, isActive: true,
};

const MoviesPage = () => {
  const [movies, setMovies] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 15 };
      if (search) params.search = search;
      const res = await api.get('/admin/movies', { params });
      setMovies(res.data.movies);
      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => { fetchMovies(); }, [fetchMovies]);

  const openCreate = () => { setForm(EMPTY_FORM); setEditId(null); setShowModal(true); };
  const openEdit = (movie) => {
    setForm({
      ...movie,
      genres: Array.isArray(movie.genres) ? movie.genres.join(', ') : movie.genres,
      releaseDate: movie.releaseDate ? movie.releaseDate.split('T')[0] : '',
    });
    setEditId(movie._id);
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = {
        ...form,
        genres: form.genres ? form.genres.split(',').map((g) => g.trim()).filter(Boolean) : [],
        rating: parseFloat(form.rating) || 0,
        duration: parseInt(form.duration) || 0,
      };
      if (editId) await api.put(`/admin/movies/${editId}`, data);
      else await api.post('/admin/movies', data);
      setShowModal(false);
      fetchMovies();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving movie');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/movies/${id}`);
      setDeleteConfirm(null);
      fetchMovies();
    } catch (err) {
      alert('Error deleting movie');
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h1 style={styles.pageTitle}>Movies</h1>
          <p style={styles.pageSubtitle}>{total} total movies</p>
        </div>
        <button style={styles.addBtn} onClick={openCreate}>+ Add Movie</button>
      </div>

      <div style={styles.toolbar}>
        <input
          style={styles.searchInput}
          placeholder="Search movies..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
      </div>

      {loading ? (
        <div style={styles.loading}>Loading movies...</div>
      ) : (
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                {['Poster', 'Title', 'Rating', 'Type', 'Year', 'Featured', 'Actions'].map((h) => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {movies.map((movie) => (
                <tr key={movie._id} style={styles.tr}>
                  <td style={styles.td}>
                    {movie.poster ? (
                      <img src={movie.poster} alt="" style={styles.posterThumb} onError={(e) => { e.target.style.display = 'none'; }} />
                    ) : <span style={{ color: '#444460' }}>No image</span>}
                  </td>
                  <td style={styles.td}>
                    <div style={styles.movieTitle}>{movie.title}</div>
                    <div style={styles.movieGenres}>{movie.genres?.join(', ')}</div>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.ratingBadge}>⭐ {movie.rating?.toFixed(1)}</span>
                  </td>
                  <td style={styles.td}>
                    <span style={{ ...styles.typeBadge, background: movie.type === 'series' ? 'rgba(68,136,255,0.2)' : 'rgba(255,165,0,0.2)', color: movie.type === 'series' ? '#4488ff' : '#FFA500' }}>
                      {movie.type}
                    </span>
                  </td>
                  <td style={styles.td}>{movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : '—'}</td>
                  <td style={styles.td}>
                    {movie.featured ? <span style={styles.badge}>✓</span> : <span style={styles.badgeOff}>✗</span>}
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <button style={styles.editBtn} onClick={() => openEdit(movie)}>Edit</button>
                      <button style={styles.deleteBtn} onClick={() => setDeleteConfirm(movie._id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div style={styles.pagination}>
        <button style={styles.pageBtn} onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>← Prev</button>
        <span style={{ color: '#b0b0c8', fontSize: 13 }}>Page {page} of {Math.ceil(total / 15)}</span>
        <button style={styles.pageBtn} onClick={() => setPage((p) => p + 1)} disabled={page >= Math.ceil(total / 15)}>Next →</button>
      </div>

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div style={styles.overlay}>
          <div style={styles.confirmCard}>
            <h3 style={{ color: '#fff', marginBottom: 12 }}>Delete Movie?</h3>
            <p style={{ color: '#b0b0c8', marginBottom: 24 }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button style={styles.cancelBtn} onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button style={styles.confirmDeleteBtn} onClick={() => handleDelete(deleteConfirm)}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Movie Form Modal */}
      {showModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h2 style={{ color: '#fff', fontSize: 20 }}>{editId ? 'Edit Movie' : 'Add Movie'}</h2>
              <button style={styles.closeBtn} onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSave} style={styles.form}>
              <div style={styles.formGrid}>
                {[
                  { key: 'title', label: 'Title', required: true },
                  { key: 'director', label: 'Director' },
                  { key: 'genres', label: 'Genres (comma-separated)' },
                  { key: 'rating', label: 'Rating (0-10)', type: 'number' },
                  { key: 'duration', label: 'Duration (minutes)', type: 'number' },
                  { key: 'releaseDate', label: 'Release Date', type: 'date' },
                  { key: 'language', label: 'Language' },
                  { key: 'country', label: 'Country' },
                  { key: 'poster', label: 'Poster URL' },
                  { key: 'backdrop', label: 'Backdrop URL' },
                ].map(({ key, label, type, required }) => (
                  <div key={key} style={styles.formField}>
                    <label style={styles.formLabel}>{label}</label>
                    <input
                      type={type || 'text'}
                      style={styles.formInput}
                      value={form[key] || ''}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      required={required}
                    />
                  </div>
                ))}
              </div>
              <div style={styles.formField}>
                <label style={styles.formLabel}>Description</label>
                <textarea
                  style={{ ...styles.formInput, height: 90, resize: 'vertical' }}
                  value={form.description || ''}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <div style={styles.checkboxRow}>
                {[
                  { key: 'featured', label: 'Featured' },
                  { key: 'trending', label: 'Trending' },
                  { key: 'isActive', label: 'Active' },
                ].map(({ key, label }) => (
                  <label key={key} style={styles.checkbox}>
                    <input type="checkbox" checked={!!form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} />
                    {label}
                  </label>
                ))}
                <div>
                  <label style={styles.formLabel}>Type</label>
                  <select style={styles.formInput} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    <option value="movie">Movie</option>
                    <option value="series">Series</option>
                  </select>
                </div>
              </div>
              <div style={styles.formActions}>
                <button type="button" style={styles.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" style={styles.saveBtn} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  pageTitle: { color: '#fff', fontSize: 28, fontWeight: 800, marginBottom: 4 },
  pageSubtitle: { color: '#666680', fontSize: 14 },
  addBtn: { background: '#FFA500', border: 'none', borderRadius: 100, padding: '10px 22px', color: '#0f0f1a', fontWeight: 700, cursor: 'pointer', fontSize: 14 },
  toolbar: { marginBottom: 16 },
  searchInput: { padding: '10px 14px', background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8, color: '#fff', fontSize: 14, width: 280, outline: 'none' },
  loading: { color: '#FFA500', fontSize: 16, padding: 24 },
  tableWrap: { overflowX: 'auto', borderRadius: 12, border: '1px solid #2a2a4a' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#1a1a2e' },
  th: { padding: '14px 16px', textAlign: 'left', color: '#666680', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', borderBottom: '1px solid #2a2a4a' },
  tr: { borderBottom: '1px solid #2a2a4a' },
  td: { padding: '12px 16px', color: '#fff', fontSize: 14, verticalAlign: 'middle' },
  posterThumb: { width: 40, height: 60, borderRadius: 6, objectFit: 'cover' },
  movieTitle: { fontWeight: 600, marginBottom: 2 },
  movieGenres: { color: '#666680', fontSize: 12 },
  ratingBadge: { background: 'rgba(255,165,0,0.15)', color: '#FFA500', padding: '3px 8px', borderRadius: 6, fontSize: 13, fontWeight: 600 },
  typeBadge: { padding: '3px 8px', borderRadius: 6, fontSize: 12, fontWeight: 600 },
  badge: { color: '#44ff88', fontWeight: 700 },
  badgeOff: { color: '#444460', fontWeight: 700 },
  actions: { display: 'flex', gap: 8 },
  editBtn: { background: 'rgba(68,136,255,0.2)', border: '1px solid #4488ff', color: '#4488ff', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 13 },
  deleteBtn: { background: 'rgba(255,68,68,0.15)', border: '1px solid #ff4444', color: '#ff4444', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 13 },
  pagination: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 24 },
  pageBtn: { background: '#1a1a2e', border: '1px solid #2a2a4a', color: '#b0b0c8', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 },
  confirmCard: { background: '#1a1a2e', borderRadius: 12, padding: 32, border: '1px solid #2a2a4a', maxWidth: 360, width: '100%' },
  modal: { background: '#1a1a2e', borderRadius: 16, padding: 32, border: '1px solid #2a2a4a', maxWidth: 700, width: '100%', maxHeight: '90vh', overflowY: 'auto' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  closeBtn: { background: 'none', border: 'none', color: '#666680', cursor: 'pointer', fontSize: 20 },
  form: {},
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginBottom: 16 },
  formField: { marginBottom: 12 },
  formLabel: { display: 'block', color: '#b0b0c8', fontSize: 12, fontWeight: 600, marginBottom: 5 },
  formInput: { width: '100%', padding: '9px 12px', background: '#0f0f1a', border: '1px solid #2a2a4a', borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  checkboxRow: { display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 24, alignItems: 'center' },
  checkbox: { display: 'flex', alignItems: 'center', gap: 6, color: '#b0b0c8', fontSize: 14, cursor: 'pointer' },
  formActions: { display: 'flex', gap: 12, justifyContent: 'flex-end' },
  cancelBtn: { background: 'none', border: '1px solid #2a2a4a', color: '#b0b0c8', padding: '9px 20px', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
  saveBtn: { background: '#FFA500', border: 'none', color: '#0f0f1a', padding: '9px 24px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 14 },
  confirmDeleteBtn: { background: '#ff4444', border: 'none', color: '#fff', padding: '9px 20px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 14 },
};

export default MoviesPage;
