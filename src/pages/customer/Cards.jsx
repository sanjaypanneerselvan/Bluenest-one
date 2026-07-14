import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiPlus, FiEye, FiEyeOff, FiX } from 'react-icons/fi';

export default function CustomerCards() {
  const { user, cards, addCard, t, language } = useAuth();
  const myCards = cards.filter(c => c.customerId === (user?.customerId || 'C001'));
  const [hidden, setHidden] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [bank, setBank] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardType, setCardType] = useState('Visa');
  const [limit, setLimit] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bank || !cardName || !cardNumber || !limit) return;
    
    const cleanNum = cardNumber.replace(/\s+/g, '');
    const last4 = cleanNum.slice(-4) || '1111';
    const formattedNum = `**** **** **** ${last4}`;
    
    const colors = ['#1a56db', '#7c3aed', '#059669', '#ea580c', '#db2777'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    addCard({
      bank,
      cardName,
      cardNumber: formattedNum,
      cardType,
      limit: parseFloat(limit),
      color: randomColor
    });

    setBank('');
    setCardName('');
    setCardNumber('');
    setLimit('');
    setShowModal(false);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="page-header">
        <h1 className="page-title">{t('credit_cards') || 'Credit Cards'}</h1>
        <p className="page-subtitle">
          {language === 'ta' ? 'உங்களின் அனைத்து கிரெடிட் கார்டுகளையும் நிர்வகிக்கவும்' : 'Manage all your credit cards in one place'}
        </p>
      </div>

      <div className="grid-auto" style={{ marginBottom: 28 }}>
        {myCards.map((card, i) => (
          <motion.div key={card.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <div className="credit-card-visual" style={{ background: `linear-gradient(135deg, ${card.color || '#1a56db'}, ${(card.color || '#1a56db')}99)`, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, position: 'relative', zIndex: 1 }}>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 4, letterSpacing: 0.5 }}>{card.bank.toUpperCase()}</div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{card.cardName}</div>
                </div>
                <div style={{ fontSize: 22, fontWeight: 900, opacity: 0.8 }}>
                  {card.cardType === 'Visa' ? 'VISA' : card.cardType === 'Mastercard' ? '⬡⬡' : card.cardType}
                </div>
              </div>
              <div style={{ fontFamily: 'monospace', fontSize: 16, letterSpacing: 3, marginBottom: 20, position: 'relative', zIndex: 1 }}>
                {hidden ? card.cardNumber : card.cardNumber.replace(/\*/g, '8')}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: 11, opacity: 0.7 }}>
                  {language === 'ta' ? 'கார்டு வைத்திருப்பவர்' : 'CARD HOLDER'}<br />
                  <span style={{ fontWeight: 700, fontSize: 13, opacity: 1 }}>{user?.name}</span>
                </div>
                <button onClick={() => setHidden(!hidden)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 8, padding: '6px 10px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12 }}>
                  {hidden ? <FiEye size={13} /> : <FiEyeOff size={13} />} 
                  {hidden 
                    ? (language === 'ta' ? 'காண்பி' : 'Show') 
                    : (language === 'ta' ? 'மறை' : 'Hide')}
                </button>
              </div>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t('credit_limit')}</div>
                  <div style={{ fontWeight: 700, color: 'var(--text)' }}>₹{card.limit.toLocaleString()}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{language === 'ta' ? 'பயன்படுத்தப்பட்டது' : 'Used'}</div>
                  <div style={{ fontWeight: 700, color: 'var(--danger)' }}>₹{card.used.toLocaleString()}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{language === 'ta' ? 'குறைந்தபட்ச தவணை' : 'Min Due'}</div>
                  <div style={{ fontWeight: 700, color: 'var(--warning)' }}>₹{card.minDue || Math.round(card.used * 0.05).toLocaleString()}</div>
                </div>
              </div>
              <div className="progress-bar" style={{ marginBottom: 12 }}>
                <div className="progress-fill" style={{ width: `${Math.min((card.used / card.limit) * 100, 100)}%`, background: (card.used / card.limit) > 0.8 ? '#ef4444' : 'linear-gradient(90deg,#1a56db,#06b6d4)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text3)' }}>
                <span>{t('due_date')}: <strong style={{ color: 'var(--text)' }}>{card.dueDate}</strong></span>
                <span>
                  {language === 'ta' ? 'விருதுகள்' : 'Rewards'}: <strong style={{ color: 'var(--primary)' }}>{(card.rewards || 0).toLocaleString()} pts</strong>
                </span>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Add Card CTA */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          onClick={() => setShowModal(true)}
          style={{ border: '2px dashed var(--border)', borderRadius: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, cursor: 'pointer', minHeight: 220, background: 'var(--surface)' }}
          whileHover={{ borderColor: 'var(--primary)', scale: 1.01 }}>
          <FiPlus size={32} color="var(--text3)" style={{ marginBottom: 12 }} />
          <div style={{ fontWeight: 600, color: 'var(--text2)', fontSize: 14 }}>{t('add_new_card')}</div>
          <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 4 }}>
            {language === 'ta' ? 'உங்கள் கிரெடிட் கார்டை இணைக்கவும்' : 'Link your credit card'}
          </div>
        </motion.div>
      </div>

      {/* Modal Dialog */}
      <AnimatePresence>
        {showModal && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }} />

            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              style={{ position: 'relative', width: '100%', maxWidth: 450, background: 'var(--surface)', borderRadius: 20, padding: 24, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>{t('add_card_title')}</h3>
                <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer' }}><FiX size={20} /></button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('bank_name')}</label>
                  <input type="text" required value={bank} onChange={e => setBank(e.target.value)} placeholder="e.g. HDFC Bank, SBI"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                </div>

                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('card_name')}</label>
                  <input type="text" required value={cardName} onChange={e => setCardName(e.target.value)} placeholder="e.g. Millennia, Regalia"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                </div>

                <div>
                  <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('card_number')}</label>
                  <input type="text" required maxLength="16" value={cardNumber} onChange={e => setCardNumber(e.target.value)} placeholder="16-digit number"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('card_type')}</label>
                    <select value={cardType} onChange={e => setCardType(e.target.value)}
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }}>
                      <option value="Visa">Visa</option>
                      <option value="Mastercard">Mastercard</option>
                      <option value="RuPay">RuPay</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{t('credit_limit')}</label>
                    <input type="number" required value={limit} onChange={e => setLimit(e.target.value)} placeholder="50000"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontSize: 13 }} />
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px 0', marginTop: 10, justifyContent: 'center', fontWeight: 600 }}>
                  {t('add_button')}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
