import { useState } from 'react';
import { motion } from 'framer-motion';
import emis from '../../data/emis.json';
import { useAuth } from '../../context/AuthContext';

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function Calendar() {
  const { user } = useAuth();
  const myEMIs = emis.filter(e=>e.customerId===(user?.customerId||'C001'));
  const [month] = useState(7); // August (0-indexed: 7)
  const [year] = useState(2026);

  const daysInMonth = new Date(year, month+1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const getDueAmount = (day) => {
    const dateStr = `${year}-0${month+1}-${String(day).padStart(2,'0')}`;
    const due = myEMIs.filter(e=>e.nextDueDate===dateStr);
    return due;
  };

  const cells = [];
  for(let i=0;i<firstDay;i++) cells.push(null);
  for(let d=1;d<=daysInMonth;d++) cells.push(d);

  return (
    <div>
      <div className="page-header"><h1 className="page-title">Smart Payment Calendar</h1><p className="page-subtitle">Never miss an EMI or bill payment</p></div>
      <div className="grid-2">
        <div className="card">
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20 }}>
            <h3 style={{ fontWeight:700,color:'var(--text)',fontSize:17 }}>{MONTHS[month]} {year}</h3>
            <div style={{ display:'flex',gap:8 }}>
              <button className="btn-outline" style={{ padding:'6px 12px',fontSize:13 }}>◀</button>
              <button className="btn-outline" style={{ padding:'6px 12px',fontSize:13 }}>▶</button>
            </div>
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:4,marginBottom:8 }}>
            {DAYS.map(d=><div key={d} style={{ textAlign:'center',fontSize:11,fontWeight:700,color:'var(--text3)',padding:'4px 0' }}>{d}</div>)}
          </div>
          <div style={{ display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:4 }}>
            {cells.map((d,i)=>{
              if(!d) return <div key={i}/>;
              const due = getDueAmount(d);
              const isToday = d===7 && month===6;
              return (
                <div key={i} style={{ aspect:'1/1',borderRadius:10,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',background: due.length?'#fee2e2':isToday?'var(--primary)':'var(--surface2)', cursor:'pointer',position:'relative',padding:4 }}>
                  <span style={{ fontSize:13,fontWeight: due.length||isToday?700:500, color: due.length?'#991b1b':isToday?'#fff':'var(--text)' }}>{d}</span>
                  {due.length>0 && <div style={{ width:6,height:6,borderRadius:'50%',background:'#ef4444',marginTop:2 }}/>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontWeight:700,color:'var(--text)',marginBottom:16 }}>Upcoming Dues</h3>
          {myEMIs.map(e=>(
            <div key={e.id} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0',borderBottom:'1px solid var(--border)' }}>
              <div style={{ display:'flex',alignItems:'center',gap:10 }}>
                <div style={{ width:38,height:38,borderRadius:11,background:'#fee2e2',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16 }}>📅</div>
                <div><div style={{ fontWeight:600,fontSize:13,color:'var(--text)' }}>{e.type}</div><div style={{ fontSize:11,color:'var(--text3)' }}>{e.bank} • {e.nextDueDate}</div></div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontWeight:700,color:'var(--primary)' }}>₹{e.emiAmount.toLocaleString()}</div>
                <span className={`badge ${e.status==='active'?'badge-success':'badge-danger'}`} style={{ fontSize:10 }}>{e.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
