import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const EMPTY = { name: '', description: '', isActive: true };

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/categories');
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const openCreate = () => { setForm(EMPTY); setEditId(null); setShowModal(true); };
  const openEdit = (cat) => { setForm(cat); setEditId(cat._id); setShowModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editId) await api.put(`/admin/categories/${editId}`, form);
      else await api.post('/admin/categories', form);
      setShowModal(false);
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/categories/${id}`);
      setDeleteConfirm(null);
      fetchCategories();
    } catch (err) {
      alert('Error deleting category');
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h1 style={styles.pageTitle}>Categories</h1>
          <p style={styles.pageSubtitle}>{categories.length} categories</p>
        </div>
        <button style={styles.addBtn} onClick={openCreate}>+ Add Category</button>
      </div>

      {loading ? (
        <div style={styles.loading}>Loading...</div>
      ) : (
        <div style={styles.grid}>
          {categories.map((cat) => (
            <div key={cat._id} style={styles.card}>
              <div style={styles.cardIcon}>🏷️</div>
              <div style={{ flex: 1 }}>
                <div style={styles.catName}>{cat.name}</div>
                <div style={styles.catDesc}>{cat.description || 'No description'}</div>
                <div style={styles.catMeta}>{cat.featuredMovies?.length || 0} featured movies</div>
              </div>
              <div style={styles.cardActions}>
                <button style={styles.editBtn} onClick={() => openEdit(cat)}>Edit</button>
                <button style={styles.deleteBtn} onClick={() => setDeleteConfirm(cat._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteConfirm && (
        <div style={styles.overlay}>
          <div style={styles.confirmCard}>
            <h3 style={{ color: '#fff', marginBottom: 12 }}>Delete Category?</h3>
            <p style={{ color: '#b0b0c8', marginBottom: 24 }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button style={styles.cancelBtn} onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button style={styles.confirmDeleteBtn} onClick={() => handleDelete(deleteConfirm)}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h2 style={{ color: '#fff', fontSize: 20 }}>{editId ? 'Edit Category' : 'Add Category'}</h2>
              <button style={styles.closeBtn} onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSave}>
              <div style={styles.formField}>
                <label style={styles.formLabel}>Name *</label>
                <input style={styles.formInput} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div style={styles.formField}>
                <label style={styles.formLabel}>Description</label>
                <textarea style={{ ...styles.formInput, height: 80, resize: 'vertical' }} value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#b0b0c8', fontSize: 14, cursor: 'pointer', marginBottom: 24 }}>
                <input type="checkbox" checked={!!form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
                Active
              </label>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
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
  loading: { color: '#FFA500', fontSize: 16, padding: 24 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 },
  card: { background: '#1a1a2e', borderRadius: 12, padding: '20px', border: '1px solid #2a2a4a', display: 'flex', alignItems: 'flex-start', gap: 16 },
  cardIcon: { fontSize: 28, flexShrink: 0, marginTop: 2 },
  catName: { color: '#fff', fontWeight: 700, fontSize: 16, marginBottom: 4 },
  catDesc: { color: '#b0b0c8', fontSize: 13, marginBottom: 6 },
  catMeta: { color: '#FFA500', fontSize: 12, fontWeight: 600 },
  cardActions: { display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 },
  editBtn: { background: 'rgba(68,136,255,0.2)', border: '1px solid #4488ff', color: '#4488ff', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12 },
  deleteBtn: { background: 'rgba(255,68,68,0.15)', border: '1px solid #ff4444', color: '#ff4444', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12 },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 },
  confirmCard: { background: '#1a1a2e', borderRadius: 12, padding: 32, border: '1px solid #2a2a4a', maxWidth: 360, width: '100%' },
  modal: { background: '#1a1a2e', borderRadius: 16, padding: 32, border: '1px solid #2a2a4a', maxWidth: 480, width: '100%' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  closeBtn: { background: 'none', border: 'none', color: '#666680', cursor: 'pointer', fontSize: 20 },
  formField: { marginBottom: 16 },
  formLabel: { display: 'block', color: '#b0b0c8', fontSize: 12, fontWeight: 600, marginBottom: 5 },
  formInput: { width: '100%', padding: '9px 12px', background: '#0f0f1a', border: '1px solid #2a2a4a', borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none', boxSizing: 'border-box' },
  cancelBtn: { background: 'none', border: '1px solid #2a2a4a', color: '#b0b0c8', padding: '9px 20px', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
  saveBtn: { background: '#FFA500', border: 'none', color: '#0f0f1a', padding: '9px 24px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 14 },
  confirmDeleteBtn: { background: '#ff4444', border: 'none', color: '#fff', padding: '9px 20px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: 14 },
};

export default CategoriesPage;
