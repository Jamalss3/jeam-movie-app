import React, { useState } from 'react';
import { useAdminAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const { login } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@jeamovie.com');
  const [password, setPassword] = useState('Admin@123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logoArea}>
          <span style={{ fontSize: 48 }}>🎬</span>
          <h1 style={styles.title}>Jeam Admin</h1>
          <p style={styles.subtitle}>Movie Management Dashboard</p>
        </div>

        {error && (
          <div style={styles.errorBox}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p style={styles.hint}>
          Default: admin@jeamovie.com / Admin@123
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0f0f1a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    background: '#1a1a2e',
    borderRadius: 16,
    padding: '40px 36px',
    width: '100%',
    maxWidth: 420,
    border: '1px solid #2a2a4a',
  },
  logoArea: { textAlign: 'center', marginBottom: 32 },
  title: { color: '#FFA500', fontSize: 28, fontWeight: 800, margin: '8px 0 4px' },
  subtitle: { color: '#666680', fontSize: 14 },
  errorBox: {
    background: 'rgba(255,68,68,0.1)',
    border: '1px solid #ff4444',
    color: '#ff4444',
    padding: '10px 14px',
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 14,
  },
  field: { marginBottom: 20 },
  label: { display: 'block', color: '#b0b0c8', fontSize: 13, fontWeight: 600, marginBottom: 6 },
  input: {
    width: '100%',
    padding: '12px 14px',
    background: '#0f0f1a',
    border: '1px solid #2a2a4a',
    borderRadius: 10,
    color: '#fff',
    fontSize: 15,
    outline: 'none',
    boxSizing: 'border-box',
  },
  submitBtn: {
    width: '100%',
    padding: '14px',
    background: '#FFA500',
    border: 'none',
    borderRadius: 100,
    color: '#0f0f1a',
    fontSize: 16,
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: 8,
  },
  hint: { color: '#444460', fontSize: 12, textAlign: 'center', marginTop: 20 },
};

export default LoginPage;
