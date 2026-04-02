import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: '📊', exact: true },
  { path: '/movies', label: 'Movies', icon: '🎬' },
  { path: '/categories', label: 'Categories', icon: '🏷️' },
  { path: '/users', label: 'Users', icon: '👥' },
];

const Layout = () => {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div style={styles.wrapper}>
      {/* Sidebar */}
      <aside style={{ ...styles.sidebar, width: sidebarOpen ? 240 : 70 }}>
        <div style={styles.logoArea}>
          {sidebarOpen && <span style={styles.logo}>🎬 Jeam Admin</span>}
          <button style={styles.toggleBtn} onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        <nav style={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              style={({ isActive }) => ({
                ...styles.navItem,
                backgroundColor: isActive ? 'rgba(255,165,0,0.15)' : 'transparent',
                color: isActive ? '#FFA500' : '#b0b0c8',
                borderLeft: isActive ? '3px solid #FFA500' : '3px solid transparent',
              })}
            >
              <span style={styles.navIcon}>{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>
        <div style={styles.adminInfo}>
          {sidebarOpen && (
            <>
              <div style={styles.adminAvatar}>{admin?.name?.[0]?.toUpperCase()}</div>
              <div>
                <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{admin?.name}</div>
                <div style={{ color: '#666680', fontSize: 11 }}>{admin?.role}</div>
              </div>
            </>
          )}
          <button style={styles.logoutBtn} onClick={handleLogout} title="Logout">
            🚪
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

const styles = {
  wrapper: { display: 'flex', minHeight: '100vh', background: '#0f0f1a' },
  sidebar: {
    background: '#1a1a2e',
    display: 'flex',
    flexDirection: 'column',
    borderRight: '1px solid #2a2a4a',
    position: 'sticky',
    top: 0,
    height: '100vh',
    transition: 'width 0.3s',
    overflow: 'hidden',
    flexShrink: 0,
  },
  logoArea: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 16px',
    borderBottom: '1px solid #2a2a4a',
  },
  logo: { color: '#FFA500', fontWeight: 800, fontSize: 16, whiteSpace: 'nowrap' },
  toggleBtn: {
    background: 'none',
    border: 'none',
    color: '#666680',
    cursor: 'pointer',
    fontSize: 14,
    padding: '4px 8px',
    borderRadius: 6,
  },
  nav: { flex: 1, padding: '16px 8px' },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 16px',
    textDecoration: 'none',
    borderRadius: 8,
    marginBottom: 4,
    fontWeight: 600,
    fontSize: 14,
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  },
  navIcon: { fontSize: 18, flexShrink: 0 },
  adminInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '16px',
    borderTop: '1px solid #2a2a4a',
  },
  adminAvatar: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: '#FFA500',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#0f0f1a',
    fontWeight: 800,
    fontSize: 16,
    flexShrink: 0,
  },
  logoutBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: 18,
    marginLeft: 'auto',
    opacity: 0.7,
  },
  main: { flex: 1, overflow: 'auto', padding: '24px' },
};

export default Layout;
