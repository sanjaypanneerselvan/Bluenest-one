import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft, FiUser } from 'react-icons/fi';

const portalInfo = {
  customer: { label: 'Customer Portal', color: '#1a56db', desc: 'Access your financial dashboard' },
  bank: { label: 'Bank Portal', color: '#7c3aed', desc: 'Bank operations & management' },
  superadmin: { label: 'Super Admin', color: '#0f172a', desc: 'Platform administration & control' },
};

const demoCredentials = {
  customer: [
    { email: 'swetha@bluenest.in', password: 'Customer@123', name: 'Swetha Ramamoorthi', avatar: 'SR', tier: '⭐ Primary' },
    { email: 'sanjay@bluenest.in', password: 'Customer@123', name: 'Sanjay Panneerselvan', avatar: 'SP', tier: '⭐ Primary' },
    { email: 'akshaya@bluenest.in', password: 'Customer@123', name: 'Akshaya Manian', avatar: 'AM', tier: '⭐ Primary' },
    { email: 'arjun@bluenest.in', password: 'Customer@123', name: 'Arjun Kumar', avatar: 'AK', tier: 'Demo' },
  ],
  bank: [
    { email: 'bank@hdfc.bluenest.in', password: 'Bank@123', name: 'HDFC Bank Admin', avatar: 'HB', tier: 'Bank' },
    { email: 'bank@sbi.bluenest.in', password: 'Bank@123', name: 'SBI Admin', avatar: 'SB', tier: 'Bank' },
  ],
  superadmin: [
    { email: 'admin@bluenest.in', password: 'Admin@123', name: 'Super Admin', avatar: 'SA', tier: 'Admin' },
  ],
};

export default function Login() {
  const { portal } = useParams();
  const { login, t, language } = useAuth();
  const navigate = useNavigate();
  const info = portalInfo[portal] || portalInfo.customer;
  const demos = demoCredentials[portal] || demoCredentials.customer;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getPortalLabel = (p) => {
    if (p === 'customer') return language === 'ta' ? 'வாடிக்கையாளர் போர்டல்' : 'Customer Portal';
    if (p === 'bank') return language === 'ta' ? 'வங்கி போர்டல்' : 'Bank Portal';
    return language === 'ta' ? 'சூப்பர் அட்மின்' : 'Super Admin';
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    await new Promise(r => setTimeout(r, 700));
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      const role = result.user.role;
      if (role === 'customer') navigate('/customer');
      else if (role === 'bank') navigate('/bank');
      else if (role === 'superadmin') navigate('/admin');
    } else {
      setError(t('invalid_credentials') || 'Invalid credentials. Click a demo user below to auto-fill.');
    }
  };

  const fillDemo = (d) => { setEmail(d.email); setPassword(d.password); setError(''); };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0a0f1e,#1a2563)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', maxWidth: 460 }}>
        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.6)', fontSize: 14, marginBottom: 24 }}>
          <FiArrowLeft size={16} /> {t('back_to_home') || 'Back to Home'}
        </Link>

        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: '32px 28px', backdropFilter: 'blur(20px)' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ width: 52, height: 52, borderRadius: 16, background: info.color, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', fontSize: 22, fontWeight: 900, color: '#fff' }}>B</div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>BlueNest One</h1>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{getPortalLabel(portal)}</p>
          </div>

          {/* Demo Users */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {portal === 'customer' ? `⭐ ${t('select_demo_user') || 'Select a Demo User'}` : t('demo_credentials') || 'Demo Credentials'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {demos.map((d, i) => (
                <motion.button key={d.email} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                  onClick={() => fillDemo(d)}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, background: email === d.email ? 'rgba(26,86,219,0.3)' : 'rgba(255,255,255,0.05)', border: email === d.email ? '1px solid rgba(26,86,219,0.6)' : '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '10px 14px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', width: '100%' }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg,${info.color},#06b6d4)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12, color: '#fff', flexShrink: 0 }}>{d.avatar}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.name}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{d.email}</div>
                  </div>
                  {i < 3 && portal === 'customer' && <span style={{ fontSize: 10, background: 'rgba(26,86,219,0.4)', color: '#93c5fd', padding: '2px 8px', borderRadius: 999, fontWeight: 700, whiteSpace: 'nowrap' }}>{t('active').toUpperCase() || 'PRIMARY'}</span>}
                </motion.button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: 6 }}>{t('email_address') || 'Email Address'}</label>
              <div style={{ position: 'relative' }}>
                <FiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} size={15} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t('enter_email') || "Enter your email"} required
                  style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.1)', borderRadius: 11, padding: '11px 12px 11px 40px', fontSize: 14, color: '#fff', boxSizing: 'border-box' }} />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: 6 }}>{t('password_label') || 'Password'}</label>
              <div style={{ position: 'relative' }}>
                <FiLock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }} size={15} />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder={t('enter_password') || "Enter your password"} required
                  style={{ width: '100%', background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.1)', borderRadius: 11, padding: '11px 42px', fontSize: 14, color: '#fff', boxSizing: 'border-box' }} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: 0 }}>
                  {showPass ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#f87171', marginBottom: 16 }}>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.98 }}
              style={{ width: '100%', background: `linear-gradient(135deg,${info.color},#06b6d4)`, color: '#fff', border: 'none', borderRadius: 12, padding: '13px', fontSize: 15, fontWeight: 700, cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.75 : 1, transition: 'all 0.2s' }}>
              {loading ? `⏳ ${t('signing_in') || 'Signing In...'}` : `🔐 ${t('sign_in') || 'Sign In'}`}
            </motion.button>
          </form>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
            {portal === 'customer' && (
              <Link to="/signup" style={{ fontSize: 13, color: '#60a5fa' }}>{t('create_account') || 'Create account'}</Link>
            )}
            <Link to="/forgot-password" style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>{t('forgot_password_q') || 'Forgot password?'}</Link>
          </div>
        </div>

        {/* Portal switcher */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
          {['customer', 'bank', 'superadmin'].map(p => (
            <Link key={p} to={`/login/${p}`}
              style={{ padding: '6px 16px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: p === portal ? 'rgba(26,86,219,0.4)' : 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.1)', textDecoration: 'none' }}>
              {p === 'customer' 
                ? `👤 ${language === 'ta' ? 'வாடிக்கையாளர்' : 'Customer'}` 
                : p === 'bank' 
                  ? `🏦 ${language === 'ta' ? 'வங்கி' : 'Bank'}` 
                  : `🛡️ ${language === 'ta' ? 'நிர்வாகி' : 'Admin'}`}
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
