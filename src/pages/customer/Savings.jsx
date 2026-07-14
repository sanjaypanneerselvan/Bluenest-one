import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiPlus, FiX } from 'react-icons/fi';

export default function Savings() {
  const { savings, addSavingsGoal, t } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [saved, setSaved] = useState('');
  const [deadline, setDeadline] = useState('');
  const [icon, setIcon] = useState('💰');
  const [color, setColor] = useState('#1a56db');

  // Calculates KPIs dynamically
  const totalSavedValue = savings.reduce((sum, g) => sum + g.saved, 0);
  const totalTargetValue = savings.reduce((sum, g) => sum + g.target, 0);
  const activeCount = savings.length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !target || !saved || !deadline) return;

    addSavingsGoal({
      name,
      target: parseFloat(target),
      saved: parseFloat(saved),
      deadline,
      icon,
      color
    });

    setName('');
    setTarget('');
    setSaved('');
    setDeadline('');
    setLabelColors();
    setShowModal(false);
  };

  const setLabelColors = () => {
    // Reset defaults
    setIcon('💰');
    setColor('#1a56db');
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">{t('savings_goals')}</h1>
          <p className="page-subtitle">{t('savings_targets')}</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <FiPlus size={16} /> {t('add_goal')}
        </button>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { l: 'Total Saved', v: `₹${totalSavedValue.toLocaleString()}`, c: '#10b981' },
          { l: 'Total Target', v: `₹${totalTargetValue.toLocaleString()}`, c: '#1a56db' },
          { l: 'Active Goals', v: activeCount, c: '#8b5cf6' },
          { l: 'Overall Progress', v: `${Math.round((totalSavedValue / (totalTargetValue || 1)) * 100)}%`, c: '#f59e0b' }
        ].map((k, i) => (
          <motion.div key={k.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="kpi-card">
            <div className="kpi-icon" style={{ background: k.c + '20', color: k.c, fontSize: 18 }}>💰</div>
            <div>
              <div className="kpi-value" style={{ color: k.c, fontSize: 20 }}>{k.v}</div>
              <div className="kpi-label">{k.l}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid-2">
        {savings.map((g, i) => (
          <motion.div key={g.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: g.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
                {g.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>{g.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text3)' }}>Target: {g.deadline}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 10 }}>
              <span style={{ color: 'var(--text3)' }}>Saved: <strong style={{ color: g.color }}>₹{g.saved.toLocaleString()}</strong></span>
              <span style={{ color: 'var(--text3)' }}>Target: <strong style={{ color: 'var(--text)' }}>₹{g.target.toLocaleString()}</strong></span>
            </div>
            <div className="progress-bar" style={{ height: 10 }}>
              <motion.div className="progress-fill" style={{ background: g.color }} initial={{ width: 0 }} animate={{ width: `${(g.saved / g.target) * 100}%` }} transition={{ delay: 0.2, duration: 0.6 }} />
            </div>
            <div style={{ textAlign: 'right', fontSize: 12, color: 'var(--text3)', marginTop: 6 }}>
              {Math.round((g.saved / g.target) * 100)}% complete
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add savings goal Dialog Modal */}
      <AnimatePresence>
        {showModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }} />

            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              style={{ position: 'relative', width: '100%', maxWidth: 450, background: 'var(--surface)', borderRadius: 20, padding: 24, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)', border: '1px solid var(--border)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>{t('add_goal_title')}</h3>
                <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}><FiX size={20} /></button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('goal_name')}</label>
                  <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. New Car, Down Payment"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('target_amount')}</label>
                    <input type="number" required value={target} onChange={e => setTarget(e.target.value)} placeholder="50000"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('saved_amount')}</label>
                    <input type="number" required value={saved} onChange={e => setSaved(e.target.value)} placeholder="5000"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('deadline_date')}</label>
                  <input type="text" required value={deadline} onChange={e => setDeadline(e.target.value)} placeholder="e.g. Dec 2026"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('icon')}</label>
                    <select value={icon} onChange={e => setIcon(e.target.value)}
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }}>
                      <option value="💰">💰 Money Bag</option>
                      <option value="🛡️">🛡️ Shield</option>
                      <option value="✈️">✈️ Travel Plane</option>
                      <option value="💻">💻 Tech Laptop</option>
                      <option value="🚗">🚗 Car Vehicle</option>
                      <option value="🏡">🏡 House Home</option>
                      <option value="🎓">🎓 Education</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('color')}</label>
                    <select value={color} onChange={e => setColor(e.target.value)}
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }}>
                      <option value="#1a56db">Blue</option>
                      <option value="#10b981">Green</option>
                      <option value="#8b5cf6">Purple</option>
                      <option value="#f59e0b">Amber</option>
                      <option value="#ef4444">Red</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px 0', marginTop: 10, justifyContent: 'center', fontWeight: 600 }}>
                  {t('add_goal')}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
