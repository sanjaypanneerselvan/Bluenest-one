import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiSearch, FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

export default function AdminCustomers() {
  const { customers } = useAuth();
  const [search, setSearch] = useState('');

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Customer Management</h1>
        <p className="page-subtitle">CRUD operations for all platform customers</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div className="search-bar">
          <FiSearch size={15} color="#94a3b8" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." />
        </div>
        <button onClick={() => alert('Opening Add Customer Modal...')} className="btn-primary">
          <FiPlus size={14} />Add Customer
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Account</th>
                <th>Balance</th>
                <th>Credit Score</th>
                <th>Tier</th>
                <th>KYC</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="avatar" style={{ width: 34, height: 34, fontSize: 12 }}>
                        {c.avatar || c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text3)' }}>{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text3)' }}>{c.accountNumber}</td>
                  <td style={{ fontWeight: 600, color: '#34d399' }}>₹{c.balance.toLocaleString()}</td>
                  <td>
                    <span style={{ fontWeight: 700, color: c.creditScore >= 750 ? '#34d399' : c.creditScore >= 650 ? '#fbbf24' : '#f87171' }}>
                      {c.creditScore}
                    </span>
                  </td>
                  <td><span className={`badge ${c.tier === 'platinum' ? 'badge-purple' : c.tier === 'gold' ? 'badge-warning' : c.tier === 'silver' ? 'badge-info' : 'badge-success'}`}>{c.tier}</span></td>
                  <td><span className={`badge ${c.kycStatus === 'verified' ? 'badge-success' : c.kycStatus === 'pending' ? 'badge-warning' : 'badge-danger'}`}>{c.kycStatus}</span></td>
                  <td><span className={`badge ${c.status === 'active' ? 'badge-success' : 'badge-danger'}`}>{c.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => alert(`Editing ${c.name}`)} style={{ background: 'var(--primary-light)', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer', color: 'var(--primary)' }}><FiEdit size={13} /></button>
                      <button onClick={() => window.confirm(`Delete ${c.name}?`)} style={{ background: '#fee2e2', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer', color: '#991b1b' }}><FiTrash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
