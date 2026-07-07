import { useState } from 'react';
import { motion } from 'framer-motion';
import creditCards from '../../data/creditCards.json';
import { useAuth } from '../../context/AuthContext';
import { FiPlus, FiEye, FiEyeOff, FiArrowUpRight } from 'react-icons/fi';

export default function CustomerCards() {
  const { user } = useAuth();
  const myCards = creditCards.filter(c => c.customerId === (user?.customerId || 'C001'));
  const [hidden, setHidden] = useState(true);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Credit Cards</h1>
        <p className="page-subtitle">Manage your credit cards, bills and rewards</p>
      </div>

      <div className="grid-auto" style={{ marginBottom:28 }}>
        {myCards.map((card, i) => (
          <motion.div key={card.id} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }}>
            <div className="credit-card-visual" style={{ background:`linear-gradient(135deg,${card.color},${card.color}99)`, marginBottom:12 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:24, position:'relative', zIndex:1 }}>
                <div>
                  <div style={{ fontSize:11, opacity:0.7, marginBottom:4 }}>{card.bank}</div>
                  <div style={{ fontSize:15, fontWeight:700 }}>{card.cardName}</div>
                </div>
                <div style={{ fontSize:22, fontWeight:900, opacity:0.8 }}>
                  {card.cardType === 'Visa' ? 'VISA' : card.cardType === 'Mastercard' ? '⬡⬡' : card.cardType}
                </div>
              </div>
              <div style={{ fontFamily:'monospace', fontSize:16, letterSpacing:3, marginBottom:20, position:'relative', zIndex:1 }}>
                {hidden ? card.cardNumber : card.cardNumber.replace(/\*/g,'8')}
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', position:'relative', zIndex:1 }}>
                <div style={{ fontSize:11, opacity:0.7 }}>Card Holder<br/><span style={{ fontWeight:700, fontSize:13, opacity:1 }}>{user?.name || 'Arjun Kumar'}</span></div>
                <button onClick={()=>setHidden(!hidden)} style={{ background:'rgba(255,255,255,0.2)', border:'none', borderRadius:8, padding:'6px 10px', color:'#fff', cursor:'pointer', display:'flex', alignItems:'center', gap:4, fontSize:12 }}>
                  {hidden?<FiEye size={13}/>:<FiEyeOff size={13}/>} {hidden?'Show':'Hide'}
                </button>
              </div>
            </div>

            <div className="card" style={{ padding:16 }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:12 }}>
                <div><div style={{ fontSize:11, color:'var(--text3)' }}>Credit Limit</div><div style={{ fontWeight:700, color:'var(--text)' }}>₹{card.limit.toLocaleString()}</div></div>
                <div style={{ textAlign:'right' }}><div style={{ fontSize:11, color:'var(--text3)' }}>Used</div><div style={{ fontWeight:700, color:'var(--danger)' }}>₹{card.used.toLocaleString()}</div></div>
                <div style={{ textAlign:'right' }}><div style={{ fontSize:11, color:'var(--text3)' }}>Min Due</div><div style={{ fontWeight:700, color:'var(--warning)' }}>₹{card.minDue.toLocaleString()}</div></div>
              </div>
              <div className="progress-bar" style={{ marginBottom:12 }}>
                <div className="progress-fill" style={{ width:`${Math.min((card.used/card.limit)*100,100)}%`, background: (card.used/card.limit)>0.8?'#ef4444':'linear-gradient(90deg,#1a56db,#06b6d4)' }}/>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'var(--text3)' }}>
                <span>Bill Due: <strong style={{ color:'var(--text)' }}>{card.dueDate}</strong></span>
                <span>Rewards: <strong style={{ color:'var(--primary)' }}>{card.rewards.toLocaleString()} pts</strong></span>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Add Card CTA */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.4 }}
          style={{ border:'2px dashed var(--border)', borderRadius:20, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:40, cursor:'pointer', minHeight:200 }}>
          <FiPlus size={32} color="var(--text3)" style={{ marginBottom:12 }}/>
          <div style={{ fontWeight:600, color:'var(--text2)', fontSize:14 }}>Add New Card</div>
          <div style={{ fontSize:12, color:'var(--text3)', marginTop:4 }}>Link your credit card</div>
        </motion.div>
      </div>
    </div>
  );
}
