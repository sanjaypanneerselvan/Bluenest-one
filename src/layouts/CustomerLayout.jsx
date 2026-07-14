import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  FiHome, FiCreditCard, FiDollarSign, FiCalendar, FiList,
  FiGift, FiShield, FiMessageSquare, FiFileText, FiBell,
  FiUser, FiTrendingUp, FiTarget, FiBarChart2, FiSun, FiMoon,
  FiLogOut, FiChevronLeft, FiChevronRight, FiGlobe, FiSettings,
  FiArchive, FiSliders, FiActivity, FiZap, FiGrid, FiMenu, FiX
} from 'react-icons/fi';

const navItems = [
  { label: 'Dashboard', path: '/customer', icon: FiHome, exact: true },
  { label: 'Loans', path: '/customer/loans', icon: FiDollarSign },
  { label: 'Credit Cards', path: '/customer/cards', icon: FiCreditCard },
  { label: 'EMI Manager', path: '/customer/emi', icon: FiList },
  { label: 'Transactions', path: '/customer/transactions', icon: FiActivity },
  { label: 'Bill Pay', path: '/customer/billpay', icon: FiZap },
  { label: 'Wallet', path: '/customer/wallet', icon: FiGrid },
  { label: 'Rewards', path: '/customer/rewards', icon: FiGift },
  { label: 'Credit Score', path: '/customer/credit-score', icon: FiShield },
  { label: 'AI Assistant', path: '/customer/ai-assistant', icon: FiMessageSquare },
  { label: 'Calendar', path: '/customer/calendar', icon: FiCalendar },
  { label: 'Expenses', path: '/customer/expenses', icon: FiBarChart2 },
  { label: 'Savings Goals', path: '/customer/savings', icon: FiTarget },
  { label: 'Investments', path: '/customer/investments', icon: FiTrendingUp },
  { label: 'Insurance', path: '/customer/insurance', icon: FiShield },
  { label: 'Doc Vault', path: '/customer/doc-vault', icon: FiArchive },
  { label: 'EMI Calculator', path: '/customer/emi-calc', icon: FiSliders },
  { label: 'Net Worth', path: '/customer/net-worth', icon: FiBarChart2 },
  { label: 'Payments', path: '/customer/payments', icon: FiZap },
  { label: 'Reports', path: '/customer/reports', icon: FiFileText },
  { label: 'Notifications', path: '/customer/notifications', icon: FiBell },
  { label: 'Profile', path: '/customer/profile', icon: FiUser },
];

const SidebarContent = ({ user, collapsed, setCollapsed, handleLogout, onNavClick }) => {
  const { t, theme, toggleTheme, language, toggleLanguage } = useAuth();
  const translateLabel = (lbl) => t(lbl.toLowerCase().replace(' ', '_'));

  return (
    <>
      {/* Logo */}
      <div style={{ padding: '18px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#1a56db,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 15, color: '#fff', flexShrink: 0 }}>B</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text)', lineHeight: 1 }}>BlueNest</div>
              <div style={{ fontSize: 9, color: 'var(--text3)', fontWeight: 700, letterSpacing: 1 }}>ONE</div>
            </div>
          </div>
        )}
        {collapsed && <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#1a56db,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 15, color: '#fff' }}>B</div>}
        <button onClick={() => setCollapsed(!collapsed)}
          style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)', flexShrink: 0 }}>
          {collapsed ? <FiChevronRight size={13} /> : <FiChevronLeft size={13} />}
        </button>
      </div>

      {/* User info */}
      {!collapsed && (
        <div style={{ padding: '14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#1a56db,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12, color: '#fff', flexShrink: 0 }}>
            {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div style={{ overflow: 'hidden', flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)' }}>Customer</div>
          </div>
        </div>
      )}

      {/* Nav items */}
      <nav style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '6px' }}>
        {navItems.map(item => {
          const active = item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);
          return (
            <Link key={item.path} to={item.path} onClick={onNavClick} title={collapsed ? translateLabel(item.label) : ''}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '10px 16px' : '9px 10px', borderRadius: 10, marginBottom: 1, background: active ? 'var(--primary)' : 'transparent', color: active ? '#fff' : 'var(--text2)', fontWeight: active ? 600 : 500, fontSize: 13, transition: 'all 0.15s', textDecoration: 'none', whiteSpace: 'nowrap' }}>
              <item.icon size={15} style={{ flexShrink: 0 }} />
              {!collapsed && translateLabel(item.label)}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div style={{ padding: '10px 6px', borderTop: '1px solid var(--border)', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <button onClick={toggleTheme}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, background: 'transparent', color: 'var(--text2)', fontSize: 13, cursor: 'pointer', width: '100%', border: 'none', whiteSpace: 'nowrap' }}>
          {theme === 'light' ? <FiMoon size={14} /> : <FiSun size={14} />}
          {!collapsed && (theme === 'light' ? 'Dark Mode' : 'Light Mode')}
        </button>
        <button onClick={toggleLanguage}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, background: 'transparent', color: 'var(--text2)', fontSize: 13, cursor: 'pointer', width: '100%', border: 'none', whiteSpace: 'nowrap' }}>
          <FiGlobe size={14} />
          {!collapsed && (language === 'en' ? 'தமிழ்' : 'English')}
        </button>
        <button onClick={handleLogout}
          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, background: 'transparent', color: '#ef4444', fontSize: 13, cursor: 'pointer', width: '100%', border: 'none', whiteSpace: 'nowrap' }}>
          <FiLogOut size={14} />
          {!collapsed && t('logout')}
        </button>
      </div>
    </>
  );
};

export default function CustomerLayout() {
  const { user, logout, theme, toggleTheme, language, toggleLanguage, t } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const translateLabel = (lbl) => t(lbl.toLowerCase().replace(' ', '_'));

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close mobile sidebar on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleLogout = () => { logout(); navigate('/'); };
  const isActive = (item) => item.exact ? location.pathname === item.path : location.pathname.startsWith(item.path);

  const currentPage = navItems.find(item => isActive(item))?.label || 'Dashboard';

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && isMobile && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 150, backdropFilter: 'blur(2px)' }} />
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      {!isMobile && (
        <motion.div animate={{ width: collapsed ? 68 : 260 }} transition={{ duration: 0.2 }}
          style={{ position: 'fixed', left: 0, top: 0, height: '100vh', background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', zIndex: 200, overflow: 'hidden' }}>
          <SidebarContent user={user} collapsed={collapsed} setCollapsed={setCollapsed} isActive={isActive}
            handleLogout={handleLogout} onNavClick={() => { }} />
        </motion.div>
      )}

      {/* Mobile drawer */}
      {isMobile && (
        <motion.div initial={{ x: -280 }} animate={{ x: mobileOpen ? 0 : -280 }} transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          style={{ position: 'fixed', left: 0, top: 0, height: '100vh', width: 260, background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', zIndex: 200, overflow: 'hidden', boxShadow: mobileOpen ? '4px 0 30px rgba(0,0,0,0.2)' : 'none' }}>
          <SidebarContent user={user} collapsed={false} setCollapsed={() => { }} isActive={isActive}
            handleLogout={handleLogout} onNavClick={() => setMobileOpen(false)} />
        </motion.div>
      )}

      {/* Main content */}
      <div style={{ marginLeft: isMobile ? 0 : (collapsed ? 68 : 260), flex: 1, transition: 'margin 0.2s', padding: isMobile ? '0' : '0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

        {/* Mobile topbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', height: 56, background: 'var(--surface)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 100, flexShrink: 0 }}>
          {isMobile && (
            <button onClick={() => setMobileOpen(!mobileOpen)}
              style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text)' }}>
              {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg,#1a56db,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 900, color: '#fff' }}>B</div>
            <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>{isMobile ? translateLabel(currentPage) : 'BlueNest One'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={toggleTheme}
              style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text2)' }}>
              {theme === 'light' ? <FiMoon size={15} /> : <FiSun size={15} />}
            </button>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#1a56db,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 11, color: '#fff', cursor: 'pointer' }}>
              {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex: 1, padding: isMobile ? '16px 12px' : '24px 28px', overflowX: 'hidden' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
