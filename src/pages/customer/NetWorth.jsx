import { motion } from 'framer-motion';

export default function NetWorth() {
  const assets = [
    { name:'Bank Balance', value:125430, color:'#1a56db', icon:'🏦' },
    { name:'Investments', value:312000, color:'#10b981', icon:'📈' },
    { name:'Insurance', value:100000, color:'#8b5cf6', icon:'🛡️' },
    { name:'Gold', value:45000, color:'#f59e0b', icon:'🥇' },
    { name:'Real Estate', value:4500000, color:'#06b6d4', icon:'🏠' },
  ];
  const liabilities = [
    { name:'Home Loan', value:2200000, color:'#ef4444' },
    { name:'Car Loan', value:680000, color:'#f97316' },
    { name:'Credit Card Dues', value:193320, color:'#ec4899' },
  ];
  const totalAssets = assets.reduce((s,a)=>s+a.value,0);
  const totalLiab = liabilities.reduce((s,l)=>s+l.value,0);
  const netWorth = totalAssets - totalLiab;

  return (
    <div>
      <div className="page-header"><h1 className="page-title">Net Worth Dashboard</h1><p className="page-subtitle">Complete financial picture of your wealth</p></div>
      <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} style={{ borderRadius:24,padding:32,marginBottom:24,background:'linear-gradient(135deg,#0f172a,#1e3a5f)',color:'#fff',textAlign:'center' }}>
        <div style={{ fontSize:14,opacity:0.7,marginBottom:8 }}>Total Net Worth</div>
        <div style={{ fontSize:'clamp(36px, 8vw, 56px)',fontWeight:900 }}>₹{(netWorth/100000).toFixed(1)}L</div>
        <div style={{ fontSize:14,opacity:0.7,marginTop:8 }}>+₹2.3L from last month</div>
      </motion.div>
      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontWeight:700,marginBottom:16,color:'#10b981' }}>Assets — ₹{(totalAssets/100000).toFixed(1)}L</h3>
          {assets.map(a=>(
            <div key={a.name} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderBottom:'1px solid var(--border)' }}>
              <div style={{ display:'flex',alignItems:'center',gap:10 }}><span style={{ fontSize:18 }}>{a.icon}</span><span style={{ fontWeight:600,fontSize:13,color:'var(--text)' }}>{a.name}</span></div>
              <span style={{ fontWeight:700,color:a.color }}>₹{(a.value/1000).toFixed(0)}K</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 style={{ fontWeight:700,marginBottom:16,color:'#ef4444' }}>Liabilities — ₹{(totalLiab/100000).toFixed(1)}L</h3>
          {liabilities.map(l=>(
            <div key={l.name} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'10px 0',borderBottom:'1px solid var(--border)' }}>
              <span style={{ fontWeight:600,fontSize:13,color:'var(--text)' }}>{l.name}</span>
              <span style={{ fontWeight:700,color:l.color }}>₹{(l.value/1000).toFixed(0)}K</span>
            </div>
          ))}
          <div style={{ marginTop:20,padding:'16px',background:'var(--surface2)',borderRadius:14 }}>
            <div style={{ fontSize:13,color:'var(--text3)',marginBottom:4 }}>Debt-to-Asset Ratio</div>
            <div style={{ fontWeight:800,fontSize:22,color:'var(--text)' }}>{((totalLiab/totalAssets)*100).toFixed(1)}%</div>
            <div className="progress-bar" style={{ marginTop:8 }}><div className="progress-fill" style={{ width:`${(totalLiab/totalAssets)*100}%`,background:'#ef4444' }}/></div>
          </div>
        </div>
      </div>
    </div>
  );
}
