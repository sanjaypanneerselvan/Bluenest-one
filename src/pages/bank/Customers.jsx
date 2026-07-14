import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiSearch } from 'react-icons/fi';

export default function BankCustomers() {
  const { customers, cards, emis } = useAuth();
  const [search, setSearch] = useState('');

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Customer Management</h1>
        <p className="page-subtitle">View and manage all bank customers</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <div className="search-bar">
          <FiSearch size={15} color="var(--text3)" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." />
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Account No</th>
                <th>Balance</th>
                <th>Credit Score</th>
                <th>Active Loans</th>
                <th>Cards</th>
                <th>KYC</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => {
                const countCards = cards.filter(card => card.customerId === c.id).length;
                const countActiveLoans = emis.filter(e => e.customerId === c.id && e.status === 'active').length;

                return (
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
                    <td style={{ fontWeight: 600, fontSize: 12, color: 'var(--text3)' }}>{c.accountNumber}</td>
                    <td style={{ fontWeight: 600, color: '#10b981' }}>₹{c.balance.toLocaleString()}</td>
                    <td>
                      <span style={{ fontWeight: 700, color: c.creditScore >= 750 ? '#10b981' : c.creditScore >= 650 ? '#f59e0b' : '#ef4444' }}>
                        {c.creditScore}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{countActiveLoans}</td>
                    <td style={{ fontWeight: 600 }}>{countCards}</td>
                    <td>
                      <span className={`badge ${c.kycStatus === 'verified' ? 'badge-success' : c.kycStatus === 'pending' ? 'badge-warning' : 'badge-danger'}`}>
                        {c.kycStatus}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${c.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                        {c.status}
                      </span>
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
