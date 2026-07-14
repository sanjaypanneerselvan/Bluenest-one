import { motion } from 'framer-motion';
import { FiGift, FiStar, FiTrendingUp } from 'react-icons/fi';

const offers = [
  { id:1, title:'10% Cashback on Amazon', desc:'Use BlueNest Visa for Amazon purchases', expiry:'Jul 31', color:'#f59e0b', icon:'🛒', pts:500 },
  { id:2, title:'Free Movie Tickets', desc:'Spend ₹5000 at PVR with BlueNest Platinum', expiry:'Jul 25', color:'#8b5cf6', icon:'🎬', pts:750 },
  { id:3, title:'5% Fuel Surcharge Waiver', desc:'All petrol stations this month', expiry:'Jul 31', color:'#10b981', icon:'⛽', pts:0 },
  { id:4, title:'Airport Lounge Access', desc:'Free access on BlueNest Signature card', expiry:'Dec 31', color:'#1a56db', icon:'✈️', pts:1000 },
  { id:5, title:'₹200 off on Swiggy', desc:'Min order ₹500, use code BLUE200', expiry:'Jul 20', color:'#ef4444', icon:'🍔', pts:0 },
  { id:6, title:'3x Reward Points', desc:'All weekend spends on lifestyle category', expiry:'Jul 31', color:'#06b6d4', icon:'⭐', pts:300 },
];

export default function Rewards() {
  return (
    <div>
      <div className="page-header"><h1 className="page-title">Rewards & Offers</h1><p className="page-subtitle">Exclusive offers and cashback for you</p></div>
      <div className="grid-3" style={{ marginBottom:24 }}>
        {[{l:'Total Points',v:'12,450',icon:'⭐',c:'#f59e0b'},{l:'Cashback Earned',v:'₹3,245',icon:'💰',c:'#10b981'},{l:'Active Offers',v:'6',icon:'🎁',c:'#1a56db'}].map((k,i)=>(
          <motion.div key={k.l} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} className="kpi-card">
            <div className="kpi-icon" style={{ background:k.c+'20', fontSize:22 }}>{k.icon}</div>
            <div><div className="kpi-value">{k.v}</div><div className="kpi-label">{k.l}</div></div>
          </motion.div>
        ))}
      </div>
      <div className="grid-3">
        {offers.map((o,i)=>(
          <motion.div key={o.id} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.08 }} className="card" style={{ borderTop:`3px solid ${o.color}` }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:12 }}>
              <div style={{ fontSize:32 }}>{o.icon}</div>
              {o.pts>0 && <span className="badge badge-warning">{o.pts} pts</span>}
            </div>
            <h3 style={{ fontWeight:700, fontSize:15, color:'var(--text)', marginBottom:6 }}>{o.title}</h3>
            <p style={{ fontSize:12, color:'var(--text3)', marginBottom:16, lineHeight:1.6 }}>{o.desc}</p>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={{ fontSize:11, color:'var(--text3)' }}>Expires {o.expiry}</span>
              <button className="btn-outline" onClick={()=>alert(`Redeemed: ${o.title}`)} style={{ padding:'6px 14px', fontSize:12 }}>Redeem</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
