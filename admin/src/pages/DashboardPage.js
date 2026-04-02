import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import api from '../services/api';

const StatCard = ({ icon, label, value, color }) => (
  <div style={{ ...styles.statCard, borderTop: `3px solid ${color}` }}>
    <div style={{ ...styles.statIcon, background: color + '22' }}>{icon}</div>
    <div>
      <div style={styles.statValue}>{value ?? '—'}</div>
      <div style={styles.statLabel}>{label}</div>
    </div>
  </div>
);

const MOCK_CHART = [
  { month: 'Jan', movies: 12, users: 45 },
  { month: 'Feb', movies: 18, users: 72 },
  { month: 'Mar', movies: 15, users: 98 },
  { month: 'Apr', movies: 22, users: 130 },
  { month: 'May', movies: 28, users: 165 },
  { month: 'Jun', movies: 20, users: 190 },
];

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats')
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={styles.loading}>Loading dashboard...</div>;

  return (
    <div>
      <h1 style={styles.pageTitle}>Dashboard</h1>
      <p style={styles.pageSubtitle}>Welcome back! Here's what's happening.</p>

      {/* Stat Cards */}
      <div style={styles.statsGrid}>
        <StatCard icon="🎬" label="Total Movies" value={stats?.totalMovies} color="#FFA500" />
        <StatCard icon="👥" label="Total Users" value={stats?.totalUsers} color="#4488ff" />
        <StatCard icon="🔖" label="Total Bookmarks" value={stats?.totalBookmarks} color="#44ff88" />
        <StatCard icon="🏷️" label="Categories" value={stats?.totalCategories} color="#ff44aa" />
      </div>

      {/* Charts */}
      <div style={styles.chartsGrid}>
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>Movies Added Monthly</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MOCK_CHART}>
              <XAxis dataKey="month" stroke="#666680" tick={{ fill: '#b0b0c8', fontSize: 12 }} />
              <YAxis stroke="#666680" tick={{ fill: '#b0b0c8', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#1e1e3a', border: '1px solid #2a2a4a', borderRadius: 8, color: '#fff' }} />
              <Bar dataKey="movies" fill="#FFA500" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={styles.chartCard}>
          <h3 style={styles.chartTitle}>User Growth</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={MOCK_CHART}>
              <XAxis dataKey="month" stroke="#666680" tick={{ fill: '#b0b0c8', fontSize: 12 }} />
              <YAxis stroke="#666680" tick={{ fill: '#b0b0c8', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#1e1e3a', border: '1px solid #2a2a4a', borderRadius: 8, color: '#fff' }} />
              <Line type="monotone" dataKey="users" stroke="#4488ff" strokeWidth={2} dot={{ fill: '#4488ff', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Items */}
      <div style={styles.recentGrid}>
        <div style={styles.recentCard}>
          <h3 style={styles.recentTitle}>Recent Movies</h3>
          {stats?.recentMovies?.map((movie) => (
            <div key={movie._id} style={styles.recentItem}>
              <span style={styles.recentIcon}>🎬</span>
              <div style={{ flex: 1 }}>
                <div style={styles.recentName}>{movie.title}</div>
                <div style={styles.recentMeta}>Rating: {movie.rating?.toFixed(1)}</div>
              </div>
              <span style={styles.recentDate}>
                {new Date(movie.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
        <div style={styles.recentCard}>
          <h3 style={styles.recentTitle}>Recent Users</h3>
          {stats?.recentUsers?.map((user) => (
            <div key={user._id} style={styles.recentItem}>
              <div style={styles.userAvatar}>{user.name?.[0]?.toUpperCase()}</div>
              <div style={{ flex: 1 }}>
                <div style={styles.recentName}>{user.name}</div>
                <div style={styles.recentMeta}>{user.email}</div>
              </div>
              <span style={styles.recentDate}>
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  loading: { color: '#FFA500', fontSize: 18, padding: 24 },
  pageTitle: { color: '#fff', fontSize: 28, fontWeight: 800, marginBottom: 4 },
  pageSubtitle: { color: '#666680', fontSize: 14, marginBottom: 32 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 32 },
  statCard: {
    background: '#1a1a2e',
    borderRadius: 12,
    padding: '20px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    border: '1px solid #2a2a4a',
  },
  statIcon: { width: 52, height: 52, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 },
  statValue: { color: '#fff', fontSize: 28, fontWeight: 800 },
  statLabel: { color: '#666680', fontSize: 13, marginTop: 2 },
  chartsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 16, marginBottom: 32 },
  chartCard: { background: '#1a1a2e', borderRadius: 12, padding: '24px', border: '1px solid #2a2a4a' },
  chartTitle: { color: '#fff', fontSize: 16, fontWeight: 700, marginBottom: 16 },
  recentGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 16 },
  recentCard: { background: '#1a1a2e', borderRadius: 12, padding: '24px', border: '1px solid #2a2a4a' },
  recentTitle: { color: '#fff', fontSize: 16, fontWeight: 700, marginBottom: 16 },
  recentItem: { display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid #2a2a4a' },
  recentIcon: { fontSize: 22, flexShrink: 0 },
  userAvatar: { width: 36, height: 36, borderRadius: '50%', background: '#FFA500', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f0f1a', fontWeight: 800, fontSize: 15, flexShrink: 0 },
  recentName: { color: '#fff', fontSize: 14, fontWeight: 600 },
  recentMeta: { color: '#666680', fontSize: 12 },
  recentDate: { color: '#444460', fontSize: 12, whiteSpace: 'nowrap' },
};

export default DashboardPage;
