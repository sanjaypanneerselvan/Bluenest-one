import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiArrowUpRight, FiArrowDownRight, FiSearch } from 'react-icons/fi';

const categories = ['all', 'income', 'emi', 'bill', 'shopping', 'food', 'fuel', 'transfer', 'travel'];

export default function CustomerTransactions() {
  const { user, transactions, t } = useAuth();
  const myTxns = transactions.filter(t => t.customerId === (user?.customerId || 'C001'));
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('all');

  const filtered = myTxns
    .filter(t => cat === 'all' || t.category === cat)
    .filter(t => t.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t('transactions')}</h1>
        <p className="page-subtitle">Complete history of all your transactions</p>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
        <div className="search-bar" style={{ maxWidth: 320 }}>
          <FiSearch size={15} color="var(--text3)" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search transactions..." />
        </div>
        <div className="tab-bar" style={{ flex: 1, overflowX: 'auto' }}>
          {categories.map(c => (
            <button key={c} className={`tab-btn ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)} style={{ textTransform: 'capitalize', whiteSpace: 'nowrap' }}>
              {t(c) === c ? c : t(c)}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('description')}</th>
                <th>{t('category')}</th>
                <th>{t('date')}</th>
                <th>{t('amount')}</th>
                <th>{t('account_balance')}</th>
                <th>{t('status')}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(txn => (
                <tr key={txn.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 10, background: txn.type === 'credit' ? '#dcfce7' : '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {txn.type === 'credit' ? <FiArrowUpRight size={14} color="#15803d" /> : <FiArrowDownRight size={14} color="#991b1b" />}
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{txn.description}</span>
                    </div>
                  </td>
                  <td><span className="badge badge-info" style={{ textTransform: 'capitalize' }}>{txn.category}</span></td>
                  <td style={{ color: 'var(--text3)', fontSize: 13 }}>{txn.date}</td>
                  <td style={{ fontWeight: 700, color: txn.type === 'credit' ? '#15803d' : '#991b1b' }}>
                    {txn.type === 'credit' ? '+' : '-'}₹{txn.amount.toLocaleString()}
                  </td>
                  <td style={{ fontSize: 13, color: 'var(--text2)' }}>₹{txn.balance.toLocaleString()}</td>
                  <td><span className={`badge ${txn.status === 'success' ? 'badge-success' : 'badge-warning'}`}>{txn.status}</span></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text3)' }}>No transactions found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
