import { useState } from 'react';
import { motion } from 'framer-motion';
import transactions from '../../data/transactions.json';
import { useAuth } from '../../context/AuthContext';
import { FiArrowUpRight, FiArrowDownRight, FiSearch, FiFilter } from 'react-icons/fi';

const categories = ['all','income','emi','bill','shopping','food','fuel','transfer','travel'];

export default function CustomerTransactions() {
  const { user } = useAuth();
  const myTxns = transactions.filter(t => t.customerId === (user?.customerId || 'C001'));
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('all');

  const filtered = myTxns
    .filter(t => cat === 'all' || t.category === cat)
    .filter(t => t.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Transactions</h1>
        <p className="page-subtitle">Complete history of all your transactions</p>
      </div>

      <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:20, flexWrap:'wrap' }}>
        <div className="search-bar" style={{ maxWidth:320 }}>
          <FiSearch size={15} color="var(--text3)"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search transactions..."/>
        </div>
        <div className="tab-bar" style={{ flex:1, overflowX:'auto' }}>
          {categories.map(c => (
            <button key={c} className={`tab-btn ${cat===c?'active':''}`} onClick={()=>setCat(c)} style={{ textTransform:'capitalize', whiteSpace:'nowrap' }}>{c}</button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Description</th><th>Category</th><th>Date</th><th>Amount</th><th>Balance</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:34, height:34, borderRadius:10, background: t.type==='credit'?'#dcfce7':'#fee2e2', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        {t.type==='credit'?<FiArrowUpRight size={14} color="#15803d"/>:<FiArrowDownRight size={14} color="#991b1b"/>}
                      </div>
                      <span style={{ fontWeight:600, fontSize:13 }}>{t.description}</span>
                    </div>
                  </td>
                  <td><span className="badge badge-info" style={{ textTransform:'capitalize' }}>{t.category}</span></td>
                  <td style={{ color:'var(--text3)', fontSize:13 }}>{t.date}</td>
                  <td style={{ fontWeight:700, color: t.type==='credit'?'#15803d':'#991b1b' }}>
                    {t.type==='credit'?'+':'-'}₹{t.amount.toLocaleString()}
                  </td>
                  <td style={{ fontSize:13, color:'var(--text2)' }}>₹{t.balance.toLocaleString()}</td>
                  <td><span className={`badge ${t.status==='success'?'badge-success':'badge-warning'}`}>{t.status}</span></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign:'center', padding:40, color:'var(--text3)' }}>No transactions found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
