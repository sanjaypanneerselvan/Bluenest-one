import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  FiGrid, FiUsers, FiBriefcase, FiCreditCard, FiActivity,
  FiShield, FiFileText, FiSettings, FiDollarSign, FiServer,
  FiMoon, FiSun, FiLogOut, FiMenu, FiX, FiChevronLeft, FiChevronRight, FiEdit
} from 'react-icons/fi';

const navItems = [
  { label: 'Global Dashboard', path: '/admin', icon: FiGrid, exact: true },
  { label: 'Customers', path: '/admin/customers', icon: FiUsers },
  { label: 'Partner Banks', path: '/admin/banks', icon: FiBriefcase },
  { label: 'Cards Issued', path: '/admin/cards', icon: FiCreditCard },
  { label: 'Payments', path: '/admin/payments', icon: FiActivity },
  { label: 'Fraud Detection', path: '/admin/fraud', icon: FiShield },
  { label: 'Audit Logs', path: '/admin/audit', icon: FiFileText },
  { label: 'Role Management', path: '/admin/roles', icon: FiUsers },
  { label: 'CMS Manager', path: '/admin/cms', icon: FiEdit },
  { label: 'System Config', path: '/admin/settings', icon: FiSettings },
  { label: 'Revenue', path: '/admin/revenue', icon: FiDollarSign },
  { label: 'Server Status', path: '/admin/system', icon: FiServer },
];

function SidebarContent({ user, collapsed, setCollapsed, location, theme, toggleTheme, handleLogout, onNavClick }) {
  return (
    <>
      <div style={{ padding: '18px 14px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 14, color: '#fff', flexShrink: 0 }}>🛡️</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 14, color: '#fff', lineHeight: 1 }}>Super Admin</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>BlueNest One</div>
            </div>
          </div>
        )}
        {collapsed && <div style={{ width: 34, height: 34, borderRadius: 10, background: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🛡️</div>}
        <button onClick={() => setCollapsed(!collapsed)}
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'rgba(255,255,255,0.6)' }}>
          {collapsed ? <FiChevronRight size={13} /> : <FiChevronLeft size={13} />}
        </button>
      </div>

      {!collapsed && user && (
        <div style={{ padding: '12px 14px', borderBottom: '1px solid rgba(255,255,255,0.1)', flexShrink: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>System Administrator</div>
        </div>
      )}

      <nav style={{ flex: 1, overflowY: 'auto', padding: '6px' }}>
        {navItems.map(item => {
          const active = item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);
          return (
            <Link key={item.path} to={item.path} onClick={onNavClick}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '10px 16px' : '9px 10px', borderRadius: 10, marginBottom: 1, background: active ? '#ef4444' : 'transparent', color: active ? '#fff' : 'rgba(255,255,255,0.6)', fontWeight: active ? 600 : 500, fontSize: 13, transition: 'all 0.15s', textDecoration: 'none', whiteSpace: 'nowrap' }}>
              <item.icon size={15} style={{ flexShrink: 0 }} />
              {!collapsed && item.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: '10px 6px', borderTop: '1px solid rgba(255,255,255,0.1)', flexShrink: 0 }}>
        <button onClick={toggleTheme}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, background: 'transparent', color: 'rgba(255,255,255,0.6)', fontSize: 13, cursor: 'pointer', width: '100%', border: 'none', whiteSpace: 'nowrap' }}>
          {theme === 'light' ? <FiMoon size={14} /> : <FiSun size={14} />}
          {!collapsed && (theme === 'light' ? 'Dark Mode' : 'Light Mode')}
        </button>
        <button onClick={handleLogout}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, background: 'transparent', color: '#f87171', fontSize: 13, cursor: 'pointer', width: '100%', border: 'none', whiteSpace: 'nowrap' }}>
          <FiLogOut size={14} />
          {!collapsed && 'Logout'}
        </button>
      </div>
    </>
  );
}

export default function AdminLayout() {
  const { user, logout, theme, toggleTheme } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark'); // Admin is always dark mode
    const handleResize = () => { setIsMobile(window.innerWidth <= 768); };
    window.addEventListener('resize', handleResize);
    return () => {
      document.documentElement.setAttribute('data-theme', theme);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleLogout = () => { logout(); navigate('/'); };
  const currentPage = navItems.find(item => item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path))?.label || 'Dashboard';

  const sidebarProps = { user, collapsed, setCollapsed, location, theme, toggleTheme, handleLogout, onNavClick: () => setMobileOpen(false) };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0f1e', color: '#fff' }}>
      <AnimatePresence>
        {mobileOpen && isMobile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 150, backdropFilter: 'blur(2px)' }} />
        )}
      </AnimatePresence>

      {!isMobile && (
        <motion.div animate={{ width: collapsed ? 68 : 240 }} transition={{ duration: 0.2 }}
          style={{ position: 'fixed', left: 0, top: 0, height: '100vh', background: '#111827', borderRight: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', zIndex: 200, overflow: 'hidden' }}>
          <SidebarContent {...sidebarProps} />
        </motion.div>
      )}

      {isMobile && (
        <motion.div initial={{ x: -260 }} animate={{ x: mobileOpen ? 0 : -260 }} transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          style={{ position: 'fixed', left: 0, top: 0, height: '100vh', width: 240, background: '#111827', borderRight: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', zIndex: 200, overflow: 'hidden', boxShadow: mobileOpen ? '4px 0 30px rgba(0,0,0,0.5)' : 'none' }}>
          <SidebarContent {...{ ...sidebarProps, collapsed: false, setCollapsed: () => { } }} />
        </motion.div>
      )}

      <div style={{ marginLeft: isMobile ? 0 : (collapsed ? 68 : 240), flex: 1, transition: 'margin 0.2s', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', height: 56, background: '#111827', borderBottom: '1px solid rgba(255,255,255,0.1)', position: 'sticky', top: 0, zIndex: 100, flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {isMobile && (
              <button onClick={() => setMobileOpen(!mobileOpen)}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
                {mobileOpen ? <FiX size={17} /> : <FiMenu size={17} />}
              </button>
            )}
            <span style={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>{isMobile ? currentPage : '🛡️ Super Admin'}</span>
          </div>
        </div>
        <div style={{ flex: 1, padding: isMobile ? '16px 12px' : '24px 28px', overflowX: 'hidden' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
