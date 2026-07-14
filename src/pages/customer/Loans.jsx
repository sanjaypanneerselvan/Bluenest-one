import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

export default function CustomerLoans() {
  const { user, emis, t } = useAuth();
  const myEMIs = emis.filter(e => e.customerId === (user?.customerId || 'C001'));
  const loans = myEMIs.map(e => ({
    ...e,
    outstanding: e.principal - (e.principal / e.totalEMIs * e.paidEMIs)
  }));

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t('loans') || 'Loans'}</h1>
        <p className="page-subtitle">All your loans and repayment details</p>
      </div>
      <div className="grid-auto" style={{ marginBottom: 24 }}>
        {loans.map((l, i) => (
          <motion.div key={l.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text)' }}>{l.type}</div>
                <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{l.bank}</div>
              </div>
              <span className={`badge ${l.status === 'active' ? 'badge-success' : l.status === 'overdue' ? 'badge-danger' : 'badge-warning'}`}>{l.status || 'Active'}</span>
            </div>
            <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
              <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '10px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>Principal</div>
                <div style={{ fontWeight: 700, color: 'var(--text)' }}>₹{(l.principal / 100000).toFixed(1)}L</div>
              </div>
              <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '10px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>EMI/Month</div>
                <div style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{l.emiAmount.toLocaleString()}</div>
              </div>
              <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '10px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>Interest</div>
                <div style={{ fontWeight: 700, color: 'var(--warning)' }}>{l.interest}% p.a.</div>
              </div>
              <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '10px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>Outstanding</div>
                <div style={{ fontWeight: 700, color: 'var(--danger)' }}>₹{(l.outstanding / 100000).toFixed(1)}L</div>
              </div>
            </div>
            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text3)', marginBottom: 6 }}>
                <span>Repayment Progress</span>
                <span>{l.paidEMIs}/{l.totalEMIs} EMIs</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${(l.paidEMIs / l.totalEMIs) * 100}%` }} /></div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text3)' }}>Next Due: <strong style={{ color: 'var(--text)' }}>{l.nextDueDate}</strong></div>
          </motion.div>
        ))}
        {loans.length === 0 && (
          <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text3)' }}>
            No active loans found.
          </div>
        )}
      </div>
    </div>
  );
}
