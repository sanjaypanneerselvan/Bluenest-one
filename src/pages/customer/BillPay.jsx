import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiX, FiAlertCircle } from 'react-icons/fi';

const bills = [
  { id: 'B1', name: 'Electricity', provider: 'TNEB', amount: 1850, dueDate: '2026-07-20', icon: '⚡', color: '#f59e0b' },
  { id: 'B2', name: 'Water', provider: 'Chennai Metro Water', amount: 450, dueDate: '2026-07-25', icon: '💧', color: '#06b6d4' },
  { id: 'B3', name: 'Internet', provider: 'Jio Fiber', amount: 899, dueDate: '2026-07-18', icon: '🌐', color: '#8b5cf6' },
  { id: 'B4', name: 'Mobile', provider: 'Airtel', amount: 599, dueDate: '2026-07-22', icon: '📱', color: '#10b981' },
  { id: 'B5', name: 'DTH', provider: 'Tata Play', amount: 299, dueDate: '2026-07-30', icon: '📺', color: '#ef4444' },
  { id: 'B6', name: 'Gas', provider: 'Indane LPG', amount: 920, dueDate: '2026-07-28', icon: '🔥', color: '#f97316' },
];

export default function BillPay() {
  const { user, cards, walletBalance, customers, makeBillPayment, t } = useAuth();
  
  const cust = customers.find(c => c.id === (user?.customerId || 'C001')) || customers[0];
  const myCards = cards.filter(c => c.customerId === (user?.customerId || 'C001'));

  const [payingBill, setPayingBill] = useState(null); 
  const [selectedSource, setSelectedSource] = useState('savings'); 
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [paidList, setPaidList] = useState([]);

  const handlePayClick = (bill) => {
    setPayingBill(bill);
    setErrorMessage('');
    setSelectedSource('savings');
  };

  const handleConfirmPayment = () => {
    if (!payingBill) return;
    setIsProcessing(true);
    setErrorMessage('');

    setTimeout(() => {
      const result = makeBillPayment(payingBill, selectedSource);
      setIsProcessing(false);

      if (result.success) {
        setPaidList(prev => [...prev, payingBill.id]);
        setPayingBill(null);
      } else {
        setErrorMessage(result.message || 'Payment Failed');
      }
    }, 1200);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="page-header">
        <h1 className="page-title">{t('bill_pay')}</h1>
        <p className="page-subtitle">{t('savings_targets')}</p>
      </div>

      <div className="grid-3">
        {bills.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: `${b.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{b.icon}</div>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--text)' }}>{b.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text3)' }}>{b.provider}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t('amount_due')}</div>
                <div style={{ fontWeight: 800, fontSize: 20, color: 'var(--text)' }}>₹{b.amount}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t('due_date')}</div>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--warning)' }}>{b.dueDate}</div>
              </div>
            </div>
            {paidList.includes(b.id) ? (
              <div style={{ background: '#dcfce7', borderRadius: 10, padding: '10px', textAlign: 'center', color: '#15803d', fontWeight: 700, fontSize: 13 }}>
                ✅ {t('paid_successfully')}
              </div>
            ) : (
              <button onClick={() => handlePayClick(b)} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                {t('pay_now')}
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Payment Selection Modal */}
      <AnimatePresence>
        {payingBill && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => { if (!isProcessing) setPayingBill(null); }}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }} />

            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              style={{ position: 'relative', width: '100%', maxWidth: 450, background: 'var(--surface)', borderRadius: 20, padding: 24, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)', border: '1px solid var(--border)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)' }}>{t('choose_payment')}</h3>
                {!isProcessing && (
                  <button onClick={() => setPayingBill(null)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}>
                    <FiX size={20} />
                  </button>
                )}
              </div>

              <div style={{ background: 'var(--surface2)', borderRadius: 14, padding: 16, marginBottom: 20 }}>
                <div style={{ fontSize: 12, color: 'var(--text3)' }}>{payingBill.name} Bill ({payingBill.provider})</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text)', marginTop: 4 }}>₹{payingBill.amount.toLocaleString()}</div>
              </div>

              {errorMessage && (
                <div style={{ background: '#fee2e2', color: '#991b1b', padding: 12, borderRadius: 10, fontSize: 13, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FiAlertCircle size={16} />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 10 }}>
                  {t('select_payment_src')}
                </label>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 180, overflowY: 'auto' }}>
                  {/* Account Balance */}
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', cursor: 'pointer' }}>
                    <input type="radio" name="payment_source" value="savings" checked={selectedSource === 'savings'} onChange={() => setSelectedSource('savings')} disabled={isProcessing} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                        {t('primary_ac_label', { balance: cust.balance.toLocaleString() })}
                      </div>
                    </div>
                  </label>

                  {/* Wallet Balance */}
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', cursor: 'pointer' }}>
                    <input type="radio" name="payment_source" value="wallet" checked={selectedSource === 'wallet'} onChange={() => setSelectedSource('wallet')} disabled={isProcessing} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                        {t('wallet_bal_label', { balance: walletBalance.toLocaleString() })}
                      </div>
                    </div>
                  </label>

                  {/* Linked Credit Cards */}
                  {myCards.map(card => (
                    <label key={card.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', cursor: 'pointer' }}>
                      <input type="radio" name="payment_source" value={card.id} checked={selectedSource === card.id} onChange={() => setSelectedSource(card.id)} disabled={isProcessing} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                          {t('card_label', { bank: card.bank, name: card.cardName, last4: card.cardNumber.slice(-4) })}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text3)' }}>
                          Limit: ₹{card.limit.toLocaleString()} | Used: ₹{card.used.toLocaleString()}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <button onClick={() => setPayingBill(null)} disabled={isProcessing} className="btn-outline" style={{ justifyContent: 'center', padding: '10px 0' }}>
                  {t('cancel')}
                </button>
                <button onClick={handleConfirmPayment} disabled={isProcessing} className="btn-primary" style={{ justifyContent: 'center', padding: '10px 0' }}>
                  {isProcessing ? t('processing') : t('confirm_payment')}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
