import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FiCalendar, FiDollarSign, FiPercent, FiTrendingUp } from 'react-icons/fi';

export default function CustomerEMI() {
  const { user, emis, emiHistory, t } = useAuth();
  const myEMIs = emis.filter(e => e.customerId === (user?.customerId || 'C001'));
  const [filter, setFilter] = useState('all');

  const activeEMIsCount = myEMIs.filter(e => e.status === 'active').length;
  const totalMonthly = myEMIs.reduce((sum, e) => sum + e.emiAmount, 0);
  const totalOutstanding = myEMIs.reduce((sum, e) => sum + e.principal, 0);

  const filteredActive = filter === 'all' 
    ? myEMIs 
    : filter === 'history' 
      ? [] 
      : myEMIs.filter(e => e.status === filter);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t('emi_manager')}</h1>
        <p className="page-subtitle">Track and manage all your loan EMIs in one place</p>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {[
          { label: t('total_monthly_emi'), value: `₹${totalMonthly.toLocaleString()}`, color: '#1a56db', bg: '#e8f0fe', icon: FiDollarSign },
          { label: t('total_outstanding'), value: `₹${(totalOutstanding / 100000).toFixed(1)}L`, color: '#ef4444', bg: '#fee2e2', icon: FiCalendar },
          { label: t('active_loans'), value: activeEMIsCount, color: '#10b981', bg: '#dcfce7', icon: FiPercent },
        ].map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="kpi-card">
            <div className="kpi-icon" style={{ background: k.bg, color: k.color }}><k.icon size={20} /></div>
            <div><div className="kpi-value">{k.value}</div><div className="kpi-label">{k.label}</div></div>
          </motion.div>
        ))}
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <h3 style={{ fontWeight: 700, color: 'var(--text)' }}>
            {filter === 'history' ? t('history') : t('all_emis')}
          </h3>
          <div className="tab-bar">
            {['all', 'active', 'overdue', 'history'].map(f => (
              <button key={f} className={`tab-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)} style={{ textTransform: 'capitalize' }}>
                {t(f) === f ? f : t(f)}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          {filter === 'history' ? (
            <table>
              <thead>
                <tr>
                  <th>{t('loans')}</th>
                  <th>Bank</th>
                  <th>{t('amount')} Paid</th>
                  <th>Paid Date</th>
                  <th>Ref Number</th>
                  <th>{t('status')}</th>
                </tr>
              </thead>
              <tbody>
                {emiHistory.map(hist => (
                  <tr key={hist.id}>
                    <td style={{ fontWeight: 600 }}>{hist.type}</td>
                    <td>{hist.bank}</td>
                    <td style={{ fontWeight: 700, color: '#15803d' }}>₹{hist.amount.toLocaleString()}</td>
                    <td>{hist.date}</td>
                    <td style={{ color: 'var(--text3)' }}>{hist.reference}</td>
                    <td><span className="badge badge-success">{hist.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>{t('loans')}</th>
                  <th>Bank</th>
                  <th>{t('amount')}</th>
                  <th>Progress</th>
                  <th>{t('next_due')}</th>
                  <th>{t('status')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredActive.map(e => (
                  <tr key={e.id}>
                    <td style={{ fontWeight: 600 }}>{e.type}</td>
                    <td>{e.bank}</td>
                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{e.emiAmount.toLocaleString()}</td>
                    <td style={{ width: 160 }}>
                      <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>{e.paidEMIs}/{e.totalEMIs} paid</div>
                      <div className="progress-bar"><div className="progress-fill" style={{ width: `${(e.paidEMIs / e.totalEMIs) * 100}%` }} /></div>
                    </td>
                    <td>{e.nextDueDate}</td>
                    <td><span className={`badge ${e.status === 'active' ? 'badge-success' : e.status === 'overdue' ? 'badge-danger' : 'badge-warning'}`}>{e.status}</span></td>
                  </tr>
                ))}
                {filteredActive.length === 0 && (
                  <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text2)' }}>No EMIs found</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
