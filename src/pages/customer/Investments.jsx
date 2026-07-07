import { motion } from 'framer-motion';

const investments = [
  { id:1, name:'HDFC Bluechip Fund', type:'Mutual Fund', invested:50000, current:61500, returns:23.0, risk:'Moderate', icon:'📈' },
  { id:2, name:'SBI Fixed Deposit', type:'Fixed Deposit', invested:100000, current:107500, returns:7.5, risk:'Low', icon:'🏦' },
  { id:3, name:'Nifty 50 Index Fund', type:'Index Fund', invested:30000, current:37200, returns:24.0, risk:'Moderate', icon:'📊' },
  { id:4, name:'Sovereign Gold Bond', type:'Gold', invested:25000, current:29800, returns:19.2, risk:'Low', icon:'🥇' },
  { id:5, name:'PPF Account', type:'PPF', invested:150000, current:176000, returns:17.3, risk:'Low', icon:'🔐' },
];

export default function Investments() {
  const totalInvested = investments.reduce((s,i)=>s+i.invested,0);
  const totalCurrent = investments.reduce((s,i)=>s+i.current,0);
  const totalGain = totalCurrent - totalInvested;

  return (
    <div>
      <div className="page-header"><h1 className="page-title">Investment Portfolio</h1><p className="page-subtitle">Track your investments and returns</p></div>
      <div className="grid-3" style={{ marginBottom:24 }}>
        {[{l:'Total Invested',v:`₹${(totalInvested/1000).toFixed(0)}K`,c:'#1a56db'},{l:'Current Value',v:`₹${(totalCurrent/1000).toFixed(0)}K`,c:'#10b981'},{l:'Total Gains',v:`+₹${(totalGain/1000).toFixed(1)}K`,c:'#f59e0b'}].map((k,i)=>(
          <motion.div key={k.l} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} className="kpi-card">
            <div className="kpi-icon" style={{ background:k.c+'20', color:k.c, fontSize:20 }}>💹</div>
            <div><div className="kpi-value" style={{ color:k.c }}>{k.v}</div><div className="kpi-label">{k.l}</div></div>
          </motion.div>
        ))}
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Investment</th><th>Type</th><th>Invested</th><th>Current Value</th><th>Returns</th><th>Risk</th></tr></thead>
            <tbody>
              {investments.map(inv=>(
                <tr key={inv.id}>
                  <td><div style={{ display:'flex',alignItems:'center',gap:10 }}><span style={{ fontSize:20 }}>{inv.icon}</span><span style={{ fontWeight:600 }}>{inv.name}</span></div></td>
                  <td><span className="badge badge-info">{inv.type}</span></td>
                  <td style={{ fontWeight:600 }}>₹{inv.invested.toLocaleString()}</td>
                  <td style={{ fontWeight:700,color:'#10b981' }}>₹{inv.current.toLocaleString()}</td>
                  <td style={{ fontWeight:700,color:'#10b981' }}>+{inv.returns}%</td>
                  <td><span className={`badge ${inv.risk==='Low'?'badge-success':'badge-warning'}`}>{inv.risk}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
