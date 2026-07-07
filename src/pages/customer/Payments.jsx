import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiSmartphone, FiGrid } from 'react-icons/fi';

export default function Payments() {
  const [tab, setTab] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [amount, setAmount] = useState('');
  const [done, setDone] = useState(false);

  const pay = () => { setDone(true); setTimeout(()=>setDone(false),3000); };

  return (
    <div>
      <div className="page-header"><h1 className="page-title">Payments</h1><p className="page-subtitle">UPI, QR & Digital Payment Solutions</p></div>
      <div className="tab-bar" style={{ marginBottom:24 }}>
        {[['upi','UPI Pay'],['qr','QR Code'],['contacts','Pay Contacts']].map(([k,l])=>(
          <button key={k} className={`tab-btn ${tab===k?'active':''}`} onClick={()=>setTab(k)}>{l}</button>
        ))}
      </div>
      <div className="grid-2">
        {tab==='upi' && (
          <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} className="card">
            <h3 style={{ fontWeight:700,marginBottom:20,color:'var(--text)' }}>UPI Payment</h3>
            {done ? (
              <div style={{ textAlign:'center',padding:'40px 0' }}>
                <div style={{ fontSize:56,marginBottom:12 }}>✅</div>
                <div style={{ fontWeight:800,fontSize:20,color:'#10b981' }}>Payment Successful!</div>
                <div style={{ color:'var(--text3)',marginTop:4 }}>₹{amount} sent successfully</div>
              </div>
            ) : (
              <>
                <input value={upiId} onChange={e=>setUpiId(e.target.value)} placeholder="Enter UPI ID (e.g. name@upi)" className="input-field" style={{ marginBottom:16 }}/>
                <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Enter Amount (₹)" className="input-field" style={{ marginBottom:16 }}/>
                <input placeholder="Note (optional)" className="input-field" style={{ marginBottom:24 }}/>
                <button onClick={pay} className="btn-primary" style={{ width:'100%',justifyContent:'center' }}><FiSend size={16}/>Pay Now</button>
              </>
            )}
          </motion.div>
        )}
        {tab==='qr' && (
          <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} className="card" style={{ textAlign:'center' }}>
            <h3 style={{ fontWeight:700,marginBottom:20,color:'var(--text)' }}>Your QR Code</h3>
            <div style={{ width:200,height:200,margin:'0 auto 20px',background:'var(--surface2)',borderRadius:16,display:'flex',alignItems:'center',justifyContent:'center',border:'2px solid var(--border)' }}>
              <div style={{ width:160,height:160,background:
                `repeating-linear-gradient(0deg,#1a56db 0px,#1a56db 8px,transparent 8px,transparent 16px),
                 repeating-linear-gradient(90deg,#1a56db 0px,#1a56db 8px,transparent 8px,transparent 16px)`,
                borderRadius:8,opacity:0.6 }}/>
            </div>
            <p style={{ fontWeight:700,color:'var(--text)',marginBottom:4 }}>arjun.kumar@bluenest</p>
            <p style={{ fontSize:12,color:'var(--text3)' }}>Scan to pay Arjun Kumar</p>
            <button className="btn-primary" style={{ marginTop:20,justifyContent:'center' }}>📥 Download QR</button>
          </motion.div>
        )}
        {tab==='contacts' && (
          <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} className="card">
            <h3 style={{ fontWeight:700,marginBottom:16,color:'var(--text)' }}>Recent Contacts</h3>
            {[{n:'Priya Sharma',u:'priya@upi',a:'AK'},{n:'Vikram Rajan',u:'vikram@upi',a:'VR'},{n:'Suresh Babu',u:'suresh@upi',a:'SB'},{n:'Meena Devi',u:'meena@upi',a:'MD'}].map(c=>(
              <div key={c.u} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0',borderBottom:'1px solid var(--border)' }}>
                <div style={{ display:'flex',alignItems:'center',gap:10 }}>
                  <div className="avatar">{c.a}</div>
                  <div><div style={{ fontWeight:600,fontSize:13,color:'var(--text)' }}>{c.n}</div><div style={{ fontSize:11,color:'var(--text3)' }}>{c.u}</div></div>
                </div>
                <button className="btn-primary" style={{ padding:'6px 14px',fontSize:12 }}>Pay</button>
              </div>
            ))}
          </motion.div>
        )}

        <div className="card">
          <h3 style={{ fontWeight:700,marginBottom:16,color:'var(--text)' }}>Quick Pay</h3>
          <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
            {[{l:'₹100',v:100},{l:'₹200',v:200},{l:'₹500',v:500},{l:'₹1000',v:1000},{l:'₹2000',v:2000},{l:'₹5000',v:5000}].map(q=>(
              <button key={q.l} onClick={()=>setAmount(q.v)} style={{ padding:'12px',background:'var(--primary-light)',border:'1.5px solid var(--border)',borderRadius:12,fontWeight:700,fontSize:14,color:'var(--primary)',cursor:'pointer' }}>{q.l}</button>
            ))}
          </div>
          <div style={{ marginTop:20,padding:16,background:'var(--surface2)',borderRadius:14 }}>
            <div style={{ fontSize:12,color:'var(--text3)' }}>Your UPI ID</div>
            <div style={{ fontWeight:700,color:'var(--text)',marginTop:4 }}>arjun.kumar@bluenest</div>
          </div>
        </div>
      </div>
    </div>
  );
}
