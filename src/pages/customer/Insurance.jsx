import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiPlus, FiX } from 'react-icons/fi';

export default function Insurance() {
  const { insurance, addInsurancePolicy, t } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [provider, setProvider] = useState('');
  const [premium, setPremium] = useState('');
  const [coverage, setCoverage] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [icon, setIcon] = useState('🛡️');
  const [color, setColor] = useState('#10b981');

  // Calculates KPIs dynamically
  const policyCount = insurance.length;
  const totalPremium = insurance.reduce((sum, p) => sum + p.premium, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !provider || !premium || !coverage || !dueDate) return;

    addInsurancePolicy({
      name,
      provider,
      premium: parseFloat(premium),
      coverage,
      dueDate,
      icon,
      color
    });

    setName('');
    setProvider('');
    setPremium('');
    setCoverage('');
    setDueDate('');
    setIcon('🛡️');
    setColor('#10b981');
    setShowModal(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">{t('insurance')}</h1>
          <p className="page-subtitle">{t('insurance_policies')}</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <FiPlus size={16} /> {t('add_policy')}
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { l: 'Total Policies', v: policyCount, c: '#1a56db' },
          { l: 'Annual Premium', v: `₹${totalPremium.toLocaleString()}`, c: '#f59e0b' },
          { l: 'Active Statuses', v: `${policyCount} Active`, c: '#10b981' }
        ].map((k, i) => (
          <motion.div key={k.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="kpi-card">
            <div className="kpi-icon" style={{ background: k.c + '20', color: k.c, fontSize: 18 }}>📋</div>
            <div>
              <div className="kpi-value" style={{ color: k.c, fontSize: 20 }}>{k.v}</div>
              <div className="kpi-label">{k.l}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid-2">
        {insurance.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card" style={{ borderLeft: `4px solid ${p.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: p.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                  {p.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text)' }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{p.provider}</div>
                </div>
              </div>
              <span className="badge badge-success">{p.status}</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '8px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>Annual Premium</div>
                <div style={{ fontWeight: 700, color: 'var(--text)' }}>₹{p.premium.toLocaleString()}</div>
              </div>
              <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '8px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>Coverage</div>
                <div style={{ fontWeight: 700, color: p.color, fontSize: 12 }}>{p.coverage}</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 12 }}>
              Next Renewal: <strong style={{ color: 'var(--warning)' }}>{p.dueDate}</strong>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add policy Dialog Modal */}
      <AnimatePresence>
        {showModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }} />

            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              style={{ position: 'relative', width: '100%', maxWidth: 450, background: 'var(--surface)', borderRadius: 20, padding: 24, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)', border: '1px solid var(--border)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>{t('add_policy_title')}</h3>
                <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}><FiX size={20} /></button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('add_policy_title')}</label>
                  <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Life Insurance, Term Plan"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                </div>

                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('provider')}</label>
                  <input type="text" required value={provider} onChange={e => setProvider(e.target.value)} placeholder="e.g. LIC, Star Health"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('annual_premium')}</label>
                    <input type="number" required value={premium} onChange={e => setPremium(e.target.value)} placeholder="15000"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('coverage')}</label>
                    <input type="text" required value={coverage} onChange={e => setCoverage(e.target.value)} placeholder="e.g. ₹50 Lakh, 1 Crore"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('due_date_label')}</label>
                  <input type="date" required value={dueDate} onChange={e => setDueDate(e.target.value)}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('icon')}</label>
                    <select value={icon} onChange={e => setIcon(e.target.value)}
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }}>
                      <option value="🛡️">🛡️ Shield</option>
                      <option value="🏥">🏥 Hospital</option>
                      <option value="🚗">🚗 Car Vehicle</option>
                      <option value="🏠">🏠 House Home</option>
                      <option value="👵">👵 Retired Life</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('color')}</label>
                    <select value={color} onChange={e => setColor(e.target.value)}
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }}>
                      <option value="#10b981">Green</option>
                      <option value="#1a56db">Blue</option>
                      <option value="#8b5cf6">Purple</option>
                      <option value="#f59e0b">Amber</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px 0', marginTop: 10, justifyContent: 'center', fontWeight: 600 }}>
                  {t('add_policy')}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
