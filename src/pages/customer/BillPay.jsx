import { useState } from 'react';
import { motion } from 'framer-motion';

const bills = [
  { id:'B1', name:'Electricity', provider:'TNEB', amount:1850, dueDate:'2026-07-20', icon:'⚡', color:'#f59e0b' },
  { id:'B2', name:'Water', provider:'Chennai Metro Water', amount:450, dueDate:'2026-07-25', icon:'💧', color:'#06b6d4' },
  { id:'B3', name:'Internet', provider:'Jio Fiber', amount:899, dueDate:'2026-07-18', icon:'🌐', color:'#8b5cf6' },
  { id:'B4', name:'Mobile', provider:'Airtel', amount:599, dueDate:'2026-07-22', icon:'📱', color:'#10b981' },
  { id:'B5', name:'DTH', provider:'Tata Play', amount:299, dueDate:'2026-07-30', icon:'📺', color:'#ef4444' },
  { id:'B6', name:'Gas', provider:'Indane LPG', amount:920, dueDate:'2026-07-28', icon:'🔥', color:'#f97316' },
];

export default function BillPay() {
  const [paying, setPaying] = useState(null);
  const [paid, setPaid] = useState([]);

  const pay = (id) => {
    setPaying(id);
    setTimeout(() => { setPaid(p=>[...p,id]); setPaying(null); }, 1200);
  };

  return (
    <div>
      <div className="page-header"><h1 className="page-title">Bill Payments</h1><p className="page-subtitle">Pay all your utility bills in one place</p></div>
      <div className="grid-3">
        {bills.map((b,i)=>(
          <motion.div key={b.id} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.08 }} className="card">
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
              <div style={{ width:48, height:48, borderRadius:14, background:`${b.color}20`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>{b.icon}</div>
              <div>
                <div style={{ fontWeight:700, color:'var(--text)' }}>{b.name}</div>
                <div style={{ fontSize:12, color:'var(--text3)' }}>{b.provider}</div>
              </div>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
              <div>
                <div style={{ fontSize:11, color:'var(--text3)' }}>Amount Due</div>
                <div style={{ fontWeight:800, fontSize:20, color:'var(--text)' }}>₹{b.amount}</div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize:11, color:'var(--text3)' }}>Due Date</div>
                <div style={{ fontWeight:600, fontSize:13, color:'var(--warning)' }}>{b.dueDate}</div>
              </div>
            </div>
            {paid.includes(b.id) ? (
              <div style={{ background:'#dcfce7', borderRadius:10, padding:'10px', textAlign:'center', color:'#15803d', fontWeight:700, fontSize:13 }}>✅ Paid Successfully</div>
            ) : (
              <button onClick={()=>pay(b.id)} disabled={paying===b.id}
                className="btn-primary" style={{ width:'100%', justifyContent:'center', opacity:paying===b.id?0.7:1 }}>
                {paying===b.id?'Processing...':'Pay Now'}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
