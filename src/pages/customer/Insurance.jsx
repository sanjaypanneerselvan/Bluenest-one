import { motion } from 'framer-motion';

const policies = [
  { id:1, name:'Life Insurance', provider:'LIC', premium:12000, coverage:'₹1 Crore', dueDate:'2026-10-15', status:'active', icon:'🛡️', color:'#10b981' },
  { id:2, name:'Health Insurance', provider:'Star Health', premium:18000, coverage:'₹5 Lakh Family', dueDate:'2026-12-20', status:'active', icon:'🏥', color:'#1a56db' },
  { id:3, name:'Car Insurance', provider:'ICICI Lombard', premium:8500, coverage:'Comprehensive', dueDate:'2026-09-08', status:'active', icon:'🚗', color:'#8b5cf6' },
  { id:4, name:'Home Insurance', provider:'HDFC Ergo', premium:4500, coverage:'₹50 Lakh', dueDate:'2027-01-15', status:'active', icon:'🏠', color:'#f59e0b' },
];

export default function Insurance() {
  return (
    <div>
      <div className="page-header"><h1 className="page-title">Insurance Tracker</h1><p className="page-subtitle">All your insurance policies in one place</p></div>
      <div className="grid-2" style={{ marginBottom:24 }}>
        {[{l:'Total Policies',v:'4',c:'#1a56db'},{l:'Annual Premium',v:'₹43,000',c:'#f59e0b'},{l:'Total Coverage',v:'₹1.56 Cr',c:'#10b981'},{l:'Next Renewal',v:'Sep 8',c:'#8b5cf6'}].map((k,i)=>(
          <motion.div key={k.l} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} className="kpi-card">
            <div className="kpi-icon" style={{ background:k.c+'20', color:k.c, fontSize:20 }}>📋</div>
            <div><div className="kpi-value" style={{ color:k.c }}>{k.v}</div><div className="kpi-label">{k.l}</div></div>
          </motion.div>
        ))}
      </div>
      <div className="grid-2">
        {policies.map((p,i)=>(
          <motion.div key={p.id} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} className="card" style={{ borderLeft:`4px solid ${p.color}` }}>
            <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14 }}>
              <div style={{ display:'flex',alignItems:'center',gap:12 }}>
                <div style={{ width:44,height:44,borderRadius:13,background:p.color+'20',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20 }}>{p.icon}</div>
                <div><div style={{ fontWeight:700,color:'var(--text)' }}>{p.name}</div><div style={{ fontSize:12,color:'var(--text3)' }}>{p.provider}</div></div>
              </div>
              <span className="badge badge-success">{p.status}</span>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:10 }}>
              <div style={{ background:'var(--surface2)',borderRadius:10,padding:'8px 12px' }}><div style={{ fontSize:11,color:'var(--text3)' }}>Annual Premium</div><div style={{ fontWeight:700,color:'var(--text)' }}>₹{p.premium.toLocaleString()}</div></div>
              <div style={{ background:'var(--surface2)',borderRadius:10,padding:'8px 12px' }}><div style={{ fontSize:11,color:'var(--text3)' }}>Coverage</div><div style={{ fontWeight:700,color:p.color,fontSize:12 }}>{p.coverage}</div></div>
            </div>
            <div style={{ fontSize:12,color:'var(--text3)',marginTop:12 }}>Next Renewal: <strong style={{ color:'var(--warning)' }}>{p.dueDate}</strong></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
