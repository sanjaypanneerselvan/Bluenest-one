import { useState } from 'react';
import { motion } from 'framer-motion';

const goals = [
  { id:1,name:'Emergency Fund',target:300000,saved:185000,color:'#10b981',icon:'🛡️',deadline:'Dec 2026' },
  { id:2,name:'Europe Vacation',target:200000,saved:45000,color:'#8b5cf6',icon:'✈️',deadline:'Mar 2027' },
  { id:3,name:'New MacBook',target:150000,saved:92000,color:'#1a56db',icon:'💻',deadline:'Sep 2026' },
  { id:4,name:'Wedding Fund',target:1000000,saved:120000,color:'#f59e0b',icon:'💍',deadline:'Jun 2028' },
];

export default function Savings() {
  return (
    <div>
      <div className="page-header"><h1 className="page-title">Savings Goals</h1><p className="page-subtitle">Track your savings targets and milestones</p></div>
      <div className="grid-2" style={{ marginBottom:24 }}>
        {[{l:'Total Saved',v:'₹4,42,000',c:'#10b981'},{l:'Monthly SIP',v:'₹15,000',c:'#1a56db'},{l:'Goals Active',v:'4',c:'#8b5cf6'},{l:'Interest Earned',v:'₹12,450',c:'#f59e0b'}].map((k,i)=>(
          <motion.div key={k.l} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} className="kpi-card">
            <div className="kpi-icon" style={{ background:k.c+'20', color:k.c, fontSize:20 }}>💰</div>
            <div><div className="kpi-value" style={{ color:k.c }}>{k.v}</div><div className="kpi-label">{k.l}</div></div>
          </motion.div>
        ))}
      </div>
      <div className="grid-2">
        {goals.map((g,i)=>(
          <motion.div key={g.id} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} className="card">
            <div style={{ display:'flex',alignItems:'center',gap:12,marginBottom:16 }}>
              <div style={{ width:48,height:48,borderRadius:14,background:g.color+'20',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22 }}>{g.icon}</div>
              <div><div style={{ fontWeight:700,fontSize:15,color:'var(--text)' }}>{g.name}</div><div style={{ fontSize:12,color:'var(--text3)' }}>Target by {g.deadline}</div></div>
            </div>
            <div style={{ display:'flex',justifyContent:'space-between',fontSize:13,marginBottom:10 }}>
              <span style={{ color:'var(--text3)' }}>Saved: <strong style={{ color:g.color }}>₹{(g.saved/1000).toFixed(0)}K</strong></span>
              <span style={{ color:'var(--text3)' }}>Target: <strong style={{ color:'var(--text)' }}>₹{(g.target/1000).toFixed(0)}K</strong></span>
            </div>
            <div className="progress-bar" style={{ height:10 }}>
              <motion.div className="progress-fill" style={{ background:g.color }} initial={{ width:0 }} animate={{ width:`${(g.saved/g.target)*100}%` }} transition={{ delay:0.3,duration:0.8 }}/>
            </div>
            <div style={{ textAlign:'right',fontSize:12,color:'var(--text3)',marginTop:6 }}>{Math.round((g.saved/g.target)*100)}% complete</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
