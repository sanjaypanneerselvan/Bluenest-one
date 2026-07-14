import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiArrowUpRight, FiArrowDownRight, FiSend, FiPlus, FiX, FiAlertCircle } from 'react-icons/fi';

const MONTHS_LIST = ['July', 'June', 'May', 'April'];

export default function Wallet() {
  const { user, walletBalance, walletTxns, updateWalletBalance, t } = useAuth();
  
  const [selectedMonth, setSelectedMonth] = useState('July');
  
  // Modal controllers
  const [activeModal, setActiveModal] = useState(null); // 'add' | 'send' | 'withdraw' | null
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [upiId, setUpiId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Filter transactions of selected month
  const filteredTxns = walletTxns.filter(txn => txn.month.toLowerCase() === selectedMonth.toLowerCase());

  // Calculates stats dynamically
  const monthlySpent = filteredTxns
    .filter(t => t.type === 'debit')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyReceived = filteredTxns
    .filter(t => t.type === 'credit')
    .reduce((sum, t) => sum + t.amount, 0);

  const handleOpenModal = (type) => {
    setActiveModal(type);
    setAmount('');
    setRecipient('');
    setUpiId('');
    setErrorMsg('');
  };

  const handleActionSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) {
      setErrorMsg('Please enter a valid amount');
      return;
    }

    if (activeModal === 'add') {
      updateWalletBalance(val, 'add');
      setActiveModal(null);
    } else if (activeModal === 'send') {
      if (!recipient || !upiId) {
        setErrorMsg('Please fill all fields');
        return;
      }
      if (walletBalance < val) {
        setErrorMsg('Insufficient wallet balance');
        return;
      }
      updateWalletBalance(val, 'send');
      setActiveModal(null);
    } else if (activeModal === 'withdraw') {
      if (walletBalance < val) {
        setErrorMsg('Insufficient wallet balance');
        return;
      }
      updateWalletBalance(val, 'withdraw');
      setActiveModal(null);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="page-header">
        <h1 className="page-title">{t('wallet')}</h1>
        <p className="page-subtitle">BlueNest Pay — Fast, Secure Payments</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--text2)' }}>{t('month')}:</label>
          <select value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13, fontWeight: 600 }}>
            {MONTHS_LIST.map(m => (
              <option key={m} value={m}>{m} 2026</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Wallet Balance Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ borderRadius: 24, background: 'linear-gradient(135deg,#1a56db,#06b6d4)', color: '#fff', padding: 32, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ position: 'absolute', width: 150, height: 150, borderRadius: '55%', background: 'rgba(255,255,255,0.08)', right: -40, top: -40 }} />
          <div>
            <div style={{ fontSize: 13, opacity: 0.8, marginBottom: 8 }}>💼 {t('wallet_balance')}</div>
            <div style={{ fontSize: 44, fontWeight: 900, marginBottom: 8 }}>₹{walletBalance.toLocaleString()}</div>
            <div style={{ fontSize: 13, opacity: 0.7 }}>BlueNest Pay • {user?.name}</div>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            {[
              { l: 'add_money', i: FiPlus, t: 'add' },
              { l: 'send', i: FiSend, t: 'send' },
              { l: 'withdraw', i: FiArrowDownRight, t: 'withdraw' }
            ].map(b => (
              <button key={b.l} onClick={() => handleOpenModal(b.t)}
                style={{ flex: 1, background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 12, padding: '10px 0', color: '#fff', fontWeight: 600, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, transition: 'background 0.2s' }}
                onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}>
                <b.i size={14} />{t(b.l)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Dynamic Monthly Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>
            {t('wallet_stats')} ({selectedMonth})
          </h3>
          {[
            { l: `Total Spent (${selectedMonth})`, v: `₹${monthlySpent.toLocaleString()}`, c: '#ef4444' },
            { l: `Total Received (${selectedMonth})`, v: `₹${monthlyReceived.toLocaleString()}`, c: '#10b981' },
            { l: 'Cashback Earned', v: `₹${Math.round(monthlySpent * 0.02).toLocaleString()}`, c: '#f59e0b' },
            { l: 'Linked Account', v: 'HDFC - 8294***02', c: '#1a56db' }
          ].map(s => (
            <div key={s.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, color: 'var(--text2)' }}>{s.l}</span>
              <span style={{ fontWeight: 700, color: s.c }}>{s.v}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Monthly Wallet Transactions list */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>
          {t('wallet_recent_txns')} ({selectedMonth})
        </h3>
        {filteredTxns.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: 'var(--text3)', fontSize: 13 }}>
            No wallet transactions in {selectedMonth}
          </div>
        ) : (
          filteredTxns.map(t => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: 11, background: t.type === 'credit' ? '#dcfce7' : '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                  {t.icon || '💸'}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{t.desc}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t.date}</div>
                </div>
              </div>
              <div style={{ fontWeight: 700, color: t.type === 'credit' ? '#15803d' : '#991b1b' }}>
                {t.type === 'credit' ? '+' : '-'}₹{t.amount.toLocaleString()}
              </div>
            </div>
          ))
        )}
      </motion.div>

      {/* Transaction Modals */}
      <AnimatePresence>
        {activeModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }} />

            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              style={{ position: 'relative', width: '100%', maxWidth: 420, background: 'var(--surface)', borderRadius: 20, padding: 24, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)', border: '1px solid var(--border)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', textTransform: 'capitalize' }}>
                  {t(activeModal === 'add' ? 'add_money' : activeModal === 'send' ? 'send' : 'withdraw')}
                </h3>
                <button onClick={() => setActiveModal(null)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}><FiX size={20} /></button>
              </div>

              {errorMsg && (
                <div style={{ background: '#fee2e2', color: '#991b1b', padding: 10, borderRadius: 8, fontSize: 12, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <FiAlertCircle size={15} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleActionSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {activeModal === 'send' && (
                  <>
                    <div>
                      <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('recipient')}</label>
                      <input type="text" required value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="e.g. Ramesh"
                        style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('upi_id')}</label>
                      <input type="text" required value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="ramesh@upi / 9876543210"
                        style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                    </div>
                  </>
                )}

                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('amount')}</label>
                  <input type="number" required value={amount} onChange={e => setAmount(e.target.value)} placeholder="₹" min="10"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 15, fontWeight: 700 }} />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px 0', marginTop: 10, justifyContent: 'center', fontWeight: 600 }}>
                  Confirm
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
