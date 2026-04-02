import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users', { params: { page, limit: 15 } });
      setUsers(res.data.users);
      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const toggleActive = async (user) => {
    try {
      await api.put(`/admin/users/${user._id}`, { isActive: !user.isActive });
      fetchUsers();
    } catch (err) {
      alert('Error updating user');
    }
  };

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h1 style={styles.pageTitle}>Users</h1>
          <p style={styles.pageSubtitle}>{total} total users</p>
        </div>
      </div>

      {loading ? (
        <div style={styles.loading}>Loading users...</div>
      ) : (
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                {['User', 'Email', 'Bookmarks', 'Joined', 'Status', 'Actions'].map((h) => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} style={styles.tr}>
                  <td style={styles.td}>
                    <div style={styles.userRow}>
                      <div style={styles.avatar}>{user.name?.[0]?.toUpperCase()}</div>
                      <span style={styles.name}>{user.name}</span>
                    </div>
                  </td>
                  <td style={styles.td}><span style={styles.email}>{user.email}</span></td>
                  <td style={styles.td}><span style={styles.bookmarkCount}>{user.bookmarks?.length || 0}</span></td>
                  <td style={styles.td}><span style={styles.date}>{new Date(user.createdAt).toLocaleDateString()}</span></td>
                  <td style={styles.td}>
                    <span style={{ ...styles.statusBadge, background: user.isActive ? 'rgba(68,255,136,0.15)' : 'rgba(255,68,68,0.15)', color: user.isActive ? '#44ff88' : '#ff4444' }}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <button
                      style={user.isActive ? styles.deactivateBtn : styles.activateBtn}
                      onClick={() => toggleActive(user)}
                    >
                      {user.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={styles.pagination}>
        <button style={styles.pageBtn} onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>← Prev</button>
        <span style={{ color: '#b0b0c8', fontSize: 13 }}>Page {page} of {Math.ceil(total / 15) || 1}</span>
        <button style={styles.pageBtn} onClick={() => setPage((p) => p + 1)} disabled={page >= Math.ceil(total / 15)}>Next →</button>
      </div>
    </div>
  );
};

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  pageTitle: { color: '#fff', fontSize: 28, fontWeight: 800, marginBottom: 4 },
  pageSubtitle: { color: '#666680', fontSize: 14 },
  loading: { color: '#FFA500', fontSize: 16, padding: 24 },
  tableWrap: { overflowX: 'auto', borderRadius: 12, border: '1px solid #2a2a4a' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#1a1a2e' },
  th: { padding: '14px 16px', textAlign: 'left', color: '#666680', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', borderBottom: '1px solid #2a2a4a' },
  tr: { borderBottom: '1px solid #2a2a4a' },
  td: { padding: '12px 16px', verticalAlign: 'middle' },
  userRow: { display: 'flex', alignItems: 'center', gap: 10 },
  avatar: { width: 36, height: 36, borderRadius: '50%', background: '#FFA500', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f0f1a', fontWeight: 800, fontSize: 15, flexShrink: 0 },
  name: { color: '#fff', fontWeight: 600, fontSize: 14 },
  email: { color: '#b0b0c8', fontSize: 14 },
  bookmarkCount: { color: '#FFA500', fontWeight: 700, fontSize: 14 },
  date: { color: '#666680', fontSize: 13 },
  statusBadge: { padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700 },
  activateBtn: { background: 'rgba(68,255,136,0.15)', border: '1px solid #44ff88', color: '#44ff88', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12 },
  deactivateBtn: { background: 'rgba(255,68,68,0.15)', border: '1px solid #ff4444', color: '#ff4444', padding: '5px 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12 },
  pagination: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 24 },
  pageBtn: { background: '#1a1a2e', border: '1px solid #2a2a4a', color: '#b0b0c8', padding: '8px 16px', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
};

export default UsersPage;
