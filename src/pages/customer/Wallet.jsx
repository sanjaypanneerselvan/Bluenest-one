import { motion } from 'framer-motion';
import { FiArrowUpRight, FiArrowDownRight, FiSend, FiPlus } from 'react-icons/fi';

const walletTxns = [
  { id:1,desc:'Added via UPI',amount:5000,type:'credit',date:'Jul 05',icon:'⬆️' },
  { id:2,desc:'Swiggy Payment',amount:450,type:'debit',date:'Jul 04',icon:'🍔' },
  { id:3,desc:'Petrol',amount:1200,type:'debit',date:'Jul 03',icon:'⛽' },
  { id:4,desc:'Received from Rajan',amount:2000,type:'credit',date:'Jul 02',icon:'👤' },
  { id:5,desc:'Amazon Pay',amount:799,type:'debit',date:'Jul 01',icon:'🛒' },
];

export default function Wallet() {
  return (
    <div>
      <div className="page-header"><h1 className="page-title">Digital Wallet</h1><p className="page-subtitle">BlueNest Pay — Fast, Secure Payments</p></div>
      <div className="grid-2" style={{ marginBottom:24 }}>
        <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }}
          style={{ borderRadius:24, background:'linear-gradient(135deg,#1a56db,#06b6d4)', color:'#fff', padding:32, position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', width:150,height:150,borderRadius:'50%',background:'rgba(255,255,255,0.08)',right:-40,top:-40 }}/>
          <div style={{ fontSize:13, opacity:0.8, marginBottom:8 }}>💰 Wallet Balance</div>
          <div style={{ fontSize:44, fontWeight:900, marginBottom:8 }}>₹12,450</div>
          <div style={{ fontSize:13, opacity:0.7 }}>BlueNest Pay • Arjun Kumar</div>
          <div style={{ display:'flex', gap:12, marginTop:24 }}>
            {[{l:'Add Money',i:FiPlus},{l:'Send',i:FiSend},{l:'Withdraw',i:FiArrowDownRight}].map(b=>(
              <button key={b.l} onClick={() => alert(`${b.l} clicked!`)} style={{ flex:1, background:'rgba(255,255,255,0.15)', border:'none', borderRadius:12, padding:'10px 0', color:'#fff', fontWeight:600, fontSize:13, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:6, transition:'background 0.2s' }} onMouseOver={e=>e.currentTarget.style.background='rgba(255,255,255,0.25)'} onMouseOut={e=>e.currentTarget.style.background='rgba(255,255,255,0.15)'}>
                <b.i size={14}/>{b.l}
              </button>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.1 }} className="card">
          <h3 style={{ fontWeight:700,marginBottom:16,color:'var(--text)' }}>Wallet Stats</h3>
          {[{l:'Total Spent (July)',v:'₹2,449',c:'#ef4444'},{l:'Total Received',v:'₹7,000',c:'#10b981'},{l:'Cashback Earned',v:'₹124',c:'#f59e0b'},{l:'Linked Bank A/C',v:'SB100120001',c:'#1a56db'}].map(s=>(
            <div key={s.l} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderBottom:'1px solid var(--border)' }}>
              <span style={{ fontSize:13,color:'var(--text2)' }}>{s.l}</span>
              <span style={{ fontWeight:700,color:s.c }}>{s.v}</span>
            </div>
          ))}
        </motion.div>
      </div>
      <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }} className="card">
        <h3 style={{ fontWeight:700,marginBottom:16,color:'var(--text)' }}>Recent Transactions</h3>
        {walletTxns.map(t=>(
          <div key={t.id} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0',borderBottom:'1px solid var(--border)' }}>
            <div style={{ display:'flex',alignItems:'center',gap:12 }}>
              <div style={{ width:38,height:38,borderRadius:11,background:t.type==='credit'?'#dcfce7':'#fee2e2',display:'flex',alignItems:'center',justifyContent:'center',fontSize:18 }}>{t.icon}</div>
              <div><div style={{ fontWeight:600,fontSize:13,color:'var(--text)' }}>{t.desc}</div><div style={{ fontSize:11,color:'var(--text3)' }}>{t.date}</div></div>
            </div>
            <div style={{ fontWeight:700,color:t.type==='credit'?'#15803d':'#991b1b' }}>{t.type==='credit'?'+':'-'}₹{t.amount}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
