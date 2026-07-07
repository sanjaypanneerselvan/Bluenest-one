import { useState } from 'react';
import { motion } from 'framer-motion';

export default function EMICalc() {
  const [principal, setPrincipal] = useState(1000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(240);

  const emi = (() => {
    const r = rate/(12*100);
    const n = tenure;
    return (principal * r * Math.pow(1+r,n)) / (Math.pow(1+r,n) - 1);
  })();
  const totalPayment = emi * tenure;
  const totalInterest = totalPayment - principal;

  return (
    <div>
      <div className="page-header"><h1 className="page-title">EMI Calculator</h1><p className="page-subtitle">Calculate your loan EMI instantly</p></div>
      <div className="grid-2">
        <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} className="card">
          <h3 style={{ fontWeight:700,marginBottom:24,color:'var(--text)' }}>Loan Details</h3>
          {[
            { label:'Loan Amount', value:principal, setter:setPrincipal, min:10000, max:10000000, step:10000, fmt:v=>`₹${(v/100000).toFixed(1)}L` },
            { label:'Interest Rate (% p.a.)', value:rate, setter:setRate, min:5, max:24, step:0.1, fmt:v=>`${v}%` },
            { label:'Loan Tenure (months)', value:tenure, setter:setTenure, min:12, max:360, step:12, fmt:v=>`${v} mo (${(v/12).toFixed(0)} yr)` },
          ].map(f=>(
            <div key={f.label} style={{ marginBottom:24 }}>
              <div style={{ display:'flex',justifyContent:'space-between',marginBottom:8 }}>
                <label style={{ fontSize:13,fontWeight:600,color:'var(--text2)' }}>{f.label}</label>
                <span style={{ fontSize:14,fontWeight:700,color:'var(--primary)' }}>{f.fmt(f.value)}</span>
              </div>
              <input type="range" min={f.min} max={f.max} step={f.step} value={f.value} onChange={e=>f.setter(+e.target.value)}
                style={{ width:'100%',accentColor:'#1a56db',height:6 }}/>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.1 }} className="card">
          <h3 style={{ fontWeight:700,marginBottom:24,color:'var(--text)' }}>EMI Breakdown</h3>
          <div style={{ textAlign:'center',marginBottom:28 }}>
            <div style={{ fontSize:14,color:'var(--text3)',marginBottom:8 }}>Monthly EMI</div>
            <div style={{ fontSize:48,fontWeight:900,background:'linear-gradient(135deg,#1a56db,#06b6d4)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent' }}>
              ₹{Math.round(emi).toLocaleString()}
            </div>
          </div>
          {[
            { l:'Principal Amount', v:`₹${principal.toLocaleString()}`, c:'#1a56db' },
            { l:'Total Interest', v:`₹${Math.round(totalInterest).toLocaleString()}`, c:'#ef4444' },
            { l:'Total Payment', v:`₹${Math.round(totalPayment).toLocaleString()}`, c:'#10b981' },
            { l:'Interest %', v:`${((totalInterest/totalPayment)*100).toFixed(1)}%`, c:'#f59e0b' },
          ].map(row=>(
            <div key={row.l} style={{ display:'flex',justifyContent:'space-between',padding:'12px 0',borderBottom:'1px solid var(--border)' }}>
              <span style={{ fontSize:14,color:'var(--text2)' }}>{row.l}</span>
              <span style={{ fontSize:15,fontWeight:700,color:row.c }}>{row.v}</span>
            </div>
          ))}
          <div style={{ marginTop:20 }}>
            <div style={{ height:16,borderRadius:999,overflow:'hidden',display:'flex' }}>
              <div style={{ width:`${(principal/totalPayment)*100}%`,background:'#1a56db',transition:'width 0.5s' }}/>
              <div style={{ flex:1,background:'#ef4444' }}/>
            </div>
            <div style={{ display:'flex',gap:16,marginTop:8,fontSize:12 }}>
              <div style={{ display:'flex',alignItems:'center',gap:4 }}><div style={{ width:10,height:10,borderRadius:3,background:'#1a56db' }}/><span style={{ color:'var(--text3)' }}>Principal</span></div>
              <div style={{ display:'flex',alignItems:'center',gap:4 }}><div style={{ width:10,height:10,borderRadius:3,background:'#ef4444' }}/><span style={{ color:'var(--text3)' }}>Interest</span></div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
