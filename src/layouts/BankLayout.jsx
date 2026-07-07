import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  FiHome, FiUsers, FiDollarSign, FiList, FiBarChart2,
  FiAlertTriangle, FiHeadphones, FiBell, FiLogOut,
  FiMoon, FiSun, FiCreditCard, FiMenu, FiX, FiChevronLeft, FiChevronRight
} from 'react-icons/fi';

const navItems = [
  { label: 'Dashboard', path: '/bank', icon: FiHome, exact: true },
  { label: 'Customers', path: '/bank/customers', icon: FiUsers },
  { label: 'Loan Approvals', path: '/bank/loans', icon: FiDollarSign },
  { label: 'EMI Collections', path: '/bank/emi', icon: FiList },
  { label: 'Credit Cards', path: '/bank/cards', icon: FiCreditCard },
  { label: 'Analytics', path: '/bank/analytics', icon: FiBarChart2 },
  { label: 'Risk Dashboard', path: '/bank/risk', icon: FiAlertTriangle },
  { label: 'Support', path: '/bank/support', icon: FiHeadphones },
  { label: 'Notifications', path: '/bank/notifications', icon: FiBell },
];

function SidebarContent({ user, collapsed, setCollapsed, location, theme, toggleTheme, handleLogout, onNavClick }) {
  return (
    <>
      <div style={{ padding: '18px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#7c3aed,#a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 14, color: '#fff', flexShrink: 0 }}>🏦</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--text)', lineHeight: 1 }}>Bank Portal</div>
              <div style={{ fontSize: 10, color: 'var(--text3)' }}>BlueNest One</div>
            </div>
          </div>
        )}
        {collapsed && <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#7c3aed,#a78bfa)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🏦</div>}
        <button onClick={() => setCollapsed(!collapsed)}
          style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)' }}>
          {collapsed ? <FiChevronRight size={13} /> : <FiChevronLeft size={13} />}
        </button>
      </div>

      {!collapsed && user && (
        <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)', flexShrink: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
          <div style={{ fontSize: 11, color: 'var(--text3)' }}>Bank Administrator</div>
        </div>
      )}

      <nav style={{ flex: 1, overflowY: 'auto', padding: '6px' }}>
        {navItems.map(item => {
          const active = item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);
          return (
            <Link key={item.path} to={item.path} onClick={onNavClick}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '10px 16px' : '9px 10px', borderRadius: 10, marginBottom: 1, background: active ? '#7c3aed' : 'transparent', color: active ? '#fff' : 'var(--text2)', fontWeight: active ? 600 : 500, fontSize: 13, transition: 'all 0.15s', textDecoration: 'none', whiteSpace: 'nowrap' }}>
              <item.icon size={15} style={{ flexShrink: 0 }} />
              {!collapsed && item.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ padding: '10px 6px', borderTop: '1px solid var(--border)', flexShrink: 0 }}>
        <button onClick={toggleTheme}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, background: 'transparent', color: 'var(--text2)', fontSize: 13, cursor: 'pointer', width: '100%', border: 'none', whiteSpace: 'nowrap' }}>
          {theme === 'light' ? <FiMoon size={14} /> : <FiSun size={14} />}
          {!collapsed && (theme === 'light' ? 'Dark Mode' : 'Light Mode')}
        </button>
        <button onClick={handleLogout}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, background: 'transparent', color: '#ef4444', fontSize: 13, cursor: 'pointer', width: '100%', border: 'none', whiteSpace: 'nowrap' }}>
          <FiLogOut size={14} />
          {!collapsed && 'Logout'}
        </button>
      </div>
    </>
  );
}

export default function BankLayout() {
  const { user, logout, theme, toggleTheme } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => { setIsMobile(window.innerWidth <= 768); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleLogout = () => { logout(); navigate('/'); };
  const currentPage = navItems.find(item => item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path))?.label || 'Dashboard';

  const sidebarProps = { user, collapsed, setCollapsed, location, theme, toggleTheme, handleLogout, onNavClick: () => setMobileOpen(false) };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <AnimatePresence>
        {mobileOpen && isMobile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 150, backdropFilter: 'blur(2px)' }} />
        )}
      </AnimatePresence>

      {!isMobile && (
        <motion.div animate={{ width: collapsed ? 68 : 240 }} transition={{ duration: 0.2 }}
          style={{ position: 'fixed', left: 0, top: 0, height: '100vh', background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', zIndex: 200, overflow: 'hidden' }}>
          <SidebarContent {...sidebarProps} />
        </motion.div>
      )}

      {isMobile && (
        <motion.div initial={{ x: -260 }} animate={{ x: mobileOpen ? 0 : -260 }} transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          style={{ position: 'fixed', left: 0, top: 0, height: '100vh', width: 240, background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', zIndex: 200, overflow: 'hidden', boxShadow: mobileOpen ? '4px 0 30px rgba(0,0,0,0.2)' : 'none' }}>
          <SidebarContent {...{ ...sidebarProps, collapsed: false, setCollapsed: () => { } }} />
        </motion.div>
      )}

      <div style={{ marginLeft: isMobile ? 0 : (collapsed ? 68 : 240), flex: 1, transition: 'margin 0.2s', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', height: 56, background: 'var(--surface)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100, flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {isMobile && (
              <button onClick={() => setMobileOpen(!mobileOpen)}
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text)' }}>
                {mobileOpen ? <FiX size={17} /> : <FiMenu size={17} />}
              </button>
            )}
            <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>{isMobile ? currentPage : '🏦 Bank Portal'}</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button onClick={toggleTheme}
              style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)' }}>
              {theme === 'light' ? <FiMoon size={14} /> : <FiSun size={14} />}
            </button>
          </div>
        </div>
        <div style={{ flex: 1, padding: isMobile ? '16px 12px' : '24px 28px', overflowX: 'hidden' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
