import { useState } from 'react';
import { motion } from 'framer-motion';
import emis from '../../data/emis.json';
import { useAuth } from '../../context/AuthContext';
import { FiCalendar, FiDollarSign, FiPercent, FiAlertTriangle } from 'react-icons/fi';

export default function CustomerEMI() {
  const { user } = useAuth();
  const myEMIs = emis.filter(e => e.customerId === (user?.customerId || 'C001'));
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? myEMIs : myEMIs.filter(e => e.status === filter);
  const totalMonthly = myEMIs.reduce((s,e)=>s+e.emiAmount,0);
  const totalPrincipal = myEMIs.reduce((s,e)=>s+e.principal,0);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">EMI Manager</h1>
        <p className="page-subtitle">Track and manage all your loan EMIs in one place</p>
      </div>

      <div className="grid-3" style={{ marginBottom:24 }}>
        {[
          { label:'Total Monthly EMI', value:`₹${totalMonthly.toLocaleString()}`, color:'#1a56db', bg:'#e8f0fe', icon:FiDollarSign },
          { label:'Total Outstanding', value:`₹${(totalPrincipal/100000).toFixed(1)}L`, color:'#ef4444', bg:'#fee2e2', icon:FiCalendar },
          { label:'Active Loans', value:myEMIs.filter(e=>e.status==='active').length, color:'#10b981', bg:'#dcfce7', icon:FiPercent },
        ].map((k,i) => (
          <motion.div key={k.label} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} className="kpi-card">
            <div className="kpi-icon" style={{ background:k.bg, color:k.color }}><k.icon size={20}/></div>
            <div><div className="kpi-value">{k.value}</div><div className="kpi-label">{k.label}</div></div>
          </motion.div>
        ))}
      </div>

      <div className="card">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
          <h3 style={{ fontWeight:700, color:'var(--text)' }}>All EMIs</h3>
          <div className="tab-bar">
            {['all','active','overdue'].map(f => (
              <button key={f} className={`tab-btn ${filter===f?'active':''}`} onClick={()=>setFilter(f)}>
                {f.charAt(0).toUpperCase()+f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Loan Type</th><th>Bank</th><th>EMI Amount</th><th>Progress</th><th>Next Due</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id}>
                  <td style={{ fontWeight:600 }}>{e.type}</td>
                  <td>{e.bank}</td>
                  <td style={{ fontWeight:700, color:'var(--primary)' }}>₹{e.emiAmount.toLocaleString()}</td>
                  <td style={{ width:160 }}>
                    <div style={{ fontSize:12, color:'var(--text3)', marginBottom:4 }}>{e.paidEMIs}/{e.totalEMIs} paid</div>
                    <div className="progress-bar"><div className="progress-fill" style={{ width:`${(e.paidEMIs/e.totalEMIs)*100}%` }}/></div>
                  </td>
                  <td>{e.nextDueDate}</td>
                  <td><span className={`badge ${e.status==='active'?'badge-success':e.status==='overdue'?'badge-danger':'badge-warning'}`}>{e.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
