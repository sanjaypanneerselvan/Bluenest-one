import { useState } from 'react';
import { motion } from 'framer-motion';

const loans = [
  { id:'LA001',name:'Meena Devi',type:'Personal Loan',amount:500000,interest:12.5,tenure:36,applied:'2026-07-01',status:'pending',score:610 },
  { id:'LA002',name:'Karthik S',type:'Home Loan',amount:2500000,interest:8.5,tenure:240,applied:'2026-07-02',status:'pending',score:720 },
  { id:'LA003',name:'Anitha S',type:'Car Loan',amount:800000,interest:9.0,tenure:60,applied:'2026-07-03',status:'approved',score:715 },
  { id:'LA004',name:'Raj Kumar',type:'Business Loan',amount:1500000,interest:11.0,tenure:60,applied:'2026-07-04',status:'rejected',score:580 },
  { id:'LA005',name:'Siva Prasad',type:'Education Loan',amount:600000,interest:7.5,tenure:120,applied:'2026-07-05',status:'pending',score:698 },
];

export default function BankLoans() {
  const [statuses, setStatuses] = useState({});
  const getStatus = (id, def) => statuses[id] || def;
  const approve = (id) => setStatuses(s=>({...s,[id]:'approved'}));
  const reject = (id) => setStatuses(s=>({...s,[id]:'rejected'}));

  return (
    <div>
      <div className="page-header"><h1 className="page-title">Loan Approvals</h1><p className="page-subtitle">Review and approve loan applications</p></div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Applicant</th><th>Loan Type</th><th>Amount</th><th>Interest</th><th>Tenure</th><th>Credit Score</th><th>Applied</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {loans.map(l=>{
                const st = getStatus(l.id, l.status);
                return (
                  <tr key={l.id}>
                    <td style={{ fontWeight:600 }}>{l.name}</td>
                    <td>{l.type}</td>
                    <td style={{ fontWeight:700,color:'var(--primary)' }}>₹{(l.amount/100000).toFixed(1)}L</td>
                    <td>{l.interest}%</td>
                    <td>{l.tenure} mo</td>
                    <td><span style={{ fontWeight:700,color:l.score>=700?'#10b981':'#f59e0b' }}>{l.score}</span></td>
                    <td style={{ fontSize:12,color:'var(--text3)' }}>{l.applied}</td>
                    <td><span className={`badge ${st==='approved'?'badge-success':st==='pending'?'badge-warning':'badge-danger'}`}>{st}</span></td>
                    <td>
                      {st==='pending' && (
                        <div style={{ display:'flex',gap:6 }}>
                          <button onClick={()=>approve(l.id)} style={{ background:'#dcfce7',border:'none',borderRadius:8,padding:'6px 10px',fontSize:12,color:'#15803d',fontWeight:600,cursor:'pointer' }}>Approve</button>
                          <button onClick={()=>reject(l.id)} style={{ background:'#fee2e2',border:'none',borderRadius:8,padding:'6px 10px',fontSize:12,color:'#991b1b',fontWeight:600,cursor:'pointer' }}>Reject</button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
