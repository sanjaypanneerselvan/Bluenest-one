import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShield, FiUsers, FiSettings, FiArrowRight, FiCheck } from 'react-icons/fi';

const portals = [
  { key: 'customer', label: 'Customer Portal', icon: FiUsers, desc: 'Manage your finances, EMIs, loans, cards & more', color: '#1a56db', bg: 'linear-gradient(135deg,#1a56db,#06b6d4)' },
  { key: 'bank', label: 'Bank Portal', icon: FiShield, desc: 'Bank operations, approvals, analytics & risk management', color: '#7c3aed', bg: 'linear-gradient(135deg,#7c3aed,#a855f7)' },
  { key: 'superadmin', label: 'Super Admin', icon: FiSettings, desc: 'Global administration, fraud detection & platform control', color: '#0f172a', bg: 'linear-gradient(135deg,#0f172a,#1e3a5f)' },
];

const features = ['Unified EMI Management','Credit Score Monitoring','AI Financial Assistant','Real-time Analytics','Fraud Detection','Secure Document Vault'];

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0a0f1e 0%,#1a2563 50%,#0a1628 100%)', color: '#fff', overflow: 'hidden' }}>
      {/* Nav */}
      <nav style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'20px clamp(16px, 5vw, 48px)', borderBottom:'1px solid rgba(255,255,255,0.08)', flexWrap:'wrap', gap:16 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <div style={{ width:40, height:40, borderRadius:12, background:'linear-gradient(135deg,#1a56db,#06b6d4)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:900, fontSize:18 }}>B</div>
          <span style={{ fontWeight:800, fontSize:22, letterSpacing:-0.5 }}>BlueNest <span style={{ color:'#06b6d4' }}>One</span></span>
        </div>
        <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
          {portals.map(p => (
            <Link key={p.key} to={`/login/${p.key}`} style={{ padding:'10px 20px', borderRadius:10, border:'1px solid rgba(255,255,255,0.2)', fontSize:13, fontWeight:600, color:'#fff', background:'rgba(255,255,255,0.05)', transition:'all 0.2s', flex:1, textAlign:'center', minWidth:120 }}
              onMouseEnter={e => e.target.style.background='rgba(255,255,255,0.15)'}
              onMouseLeave={e => e.target.style.background='rgba(255,255,255,0.05)'}
            >
              {p.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <div style={{ textAlign:'center', padding:'clamp(40px, 10vw, 80px) 24px 60px' }}>
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(26,86,219,0.2)', border:'1px solid rgba(26,86,219,0.4)', borderRadius:999, padding:'6px 16px', fontSize:13, fontWeight:600, color:'#93c5fd', marginBottom:24 }}>
            🏦 India's Premier Unified Banking Platform
          </div>
          <h1 style={{ fontSize:'clamp(40px,6vw,80px)', fontWeight:900, lineHeight:1.1, marginBottom:20, letterSpacing:-2 }}>
            BlueNest <span style={{ background:'linear-gradient(135deg,#1a56db,#06b6d4)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>One</span>
          </h1>
          <p style={{ fontSize:20, color:'rgba(255,255,255,0.65)', maxWidth:560, margin:'0 auto 48px', lineHeight:1.7 }}>
            A unified financial ecosystem for customers, banks, and administrators — seamlessly connected.
          </p>
        </motion.div>

        {/* Portal Cards */}
        <div style={{ display:'flex', gap:24, justifyContent:'center', flexWrap:'wrap', marginBottom:60 }}>
          {portals.map((p, i) => (
            <motion.div key={p.key} initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2+i*0.1 }}
              onClick={() => navigate(`/login/${p.key}`)}
              style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:24, padding:32, width:280, cursor:'pointer', textAlign:'left', transition:'all 0.3s' }}
              whileHover={{ y:-8, scale:1.02 }}
            >
              <div style={{ width:52, height:52, borderRadius:16, background:p.bg, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:20 }}>
                <p.icon size={24} color="#fff" />
              </div>
              <h3 style={{ fontSize:18, fontWeight:700, marginBottom:8 }}>{p.label}</h3>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.55)', lineHeight:1.6, marginBottom:20 }}>{p.desc}</p>
              <div style={{ display:'flex', alignItems:'center', gap:6, color:'#60a5fa', fontSize:13, fontWeight:600 }}>
                Login <FiArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6 }} style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center' }}>
          {features.map(f => (
            <div key={f} style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:999, padding:'8px 16px', fontSize:13 }}>
              <FiCheck size={14} color="#10b981" /> {f}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <div style={{ textAlign:'center', padding:'24px', borderTop:'1px solid rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.3)', fontSize:13 }}>
        © 2026 BlueNest One — Unified Financial Management Platform
      </div>
    </div>
  );
}
