import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import banks from '../../data/banks.json';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const Page = ({ title, subtitle, children }) => (
  <div>
    <div className="page-header">
      <h1 className="page-title">{title}</h1>
      <p className="page-subtitle">{subtitle}</p>
    </div>
    {children}
  </div>
);

const opts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
    y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8' } }
  }
};

const ActionButton = ({ label, loadingLabel, successLabel, className = "btn-outline", style = {} }) => {
  const [state, setState] = useState('idle');
  const handleClick = () => {
    setState('loading');
    setTimeout(() => {
      setState('success');
      setTimeout(() => setState('idle'), 2000);
    }, 1000);
  };
  return (
    <button className={className} onClick={handleClick} disabled={state !== 'idle'} style={{ ...style, opacity: state === 'loading' ? 0.7 : 1 }}>
      {state === 'idle' ? label : state === 'loading' ? loadingLabel : `✅ ${successLabel}`}
    </button>
  );
};

export const Banks = () => (
  <Page title="Bank Management" subtitle="CRUD for all partner banks">
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
      <ActionButton className="btn-primary" label={<><FiPlus size={14} />&nbsp;Add Bank</>} loadingLabel="Adding..." successLabel="Added!" />
    </div>
    <div className="card">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Bank</th>
              <th>IFSC</th>
              <th>Customers</th>
              <th>Loans</th>
              <th>NPA%</th>
              <th>Risk Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {banks.map(b => (
              <tr key={b.id}>
                <td>
                  <div style={{ fontWeight: 700 }}>{b.shortName}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{b.branch}</div>
                </td>
                <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{b.ifsc}</td>
                <td style={{ fontWeight: 600 }}>{b.totalCustomers.toLocaleString()}</td>
                <td style={{ fontWeight: 600 }}>{b.totalLoans}</td>
                <td style={{ color: b.npaPercent > 3 ? '#f87171' : '#fbbf24', fontWeight: 700 }}>{b.npaPercent}%</td>
                <td><span className={`badge ${b.riskRating.startsWith('A+') ? 'badge-success' : b.riskRating.startsWith('A') ? 'badge-info' : 'badge-warning'}`}>{b.riskRating}</span></td>
                <td><span className="badge badge-success">{b.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button style={{ background: 'var(--primary-light)', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer', color: 'var(--primary)' }}><FiEdit size={13} /></button>
                    <button style={{ background: '#fee2e2', border: 'none', borderRadius: 8, padding: 6, cursor: 'pointer', color: '#991b1b' }}><FiTrash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </Page>
);

export const Cards = () => {
  const { cards } = useAuth();
  return (
    <Page title="Card Management" subtitle="All credit cards across the platform">
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Card Number</th>
                <th>Card Name</th>
                <th>Limit</th>
                <th>Used</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {cards.map(c => (
                <tr key={c.id}>
                  <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{c.cardNumber}</td>
                  <td style={{ fontWeight: 600 }}>{c.cardName}</td>
                  <td>₹{(c.limit / 1000).toFixed(0)}K</td>
                  <td style={{ fontWeight: 700, color: '#f87171' }}>₹{c.used.toLocaleString()}</td>
                  <td><span className="badge badge-success">{c.status || 'Active'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Page>
  );
};

export const Payments = () => {
  const { transactions } = useAuth();
  return (
    <Page title="Payment Monitoring" subtitle="Real-time transaction monitoring">
      <div className="grid-3" style={{ marginBottom: 20 }}>
        {[
          { l: "Platform Volume", v: `₹${transactions.reduce((acc, t) => acc + t.amount, 0).toLocaleString()}`, c: '#34d399' },
          { l: 'Transactions Conducted', v: transactions.length, c: '#60a5fa' },
          { l: 'Failed Txns', v: '0 (Perfect)', c: '#f87171' }
        ].map(k => (
          <div key={k.l} className="kpi-card">
            <div className="kpi-icon" style={{ background: k.c + '20', color: k.c, fontSize: 18 }}>💳</div>
            <div>
              <div className="kpi-value" style={{ color: k.c }}>{k.v}</div>
              <div className="kpi-label">{k.l}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Ref No</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--text3)' }}>{t.id}</td>
                  <td style={{ fontWeight: 600, fontSize: 13 }}>{t.description}</td>
                  <td style={{ fontWeight: 700, color: t.type === 'credit' ? '#34d399' : '#f87171' }}>
                    {t.type === 'credit' ? '+' : '-'}₹{t.amount.toLocaleString()}
                  </td>
                  <td><span className={`badge ${t.type === 'credit' ? 'badge-success' : 'badge-info'}`}>{t.type}</span></td>
                  <td style={{ fontSize: 12, color: 'var(--text3)' }}>{t.date}</td>
                  <td><span className={`badge ${t.status === 'success' ? 'badge-success' : 'badge-warning'}`}>{t.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Page>
  );
};

export const Fraud = () => {
  const alerts = [
    { id: 'F001', type: 'Unusual Location', customer: 'C009', time: '10:42 AM', risk: 'High', desc: 'Transaction from new location: Mumbai (usual: Chennai)' },
    { id: 'F002', type: 'Rapid Transactions', customer: 'C003', time: '11:15 AM', risk: 'Critical', desc: '8 transactions in 30 minutes' },
    { id: 'F003', type: 'Large Cash Withdrawal', customer: 'C001', time: '02:30 PM', risk: 'Medium', desc: 'Unusual large cash withdrawal' },
    { id: 'F004', type: 'Card Skimming Alert', customer: 'C005', time: 'Yesterday', risk: 'High', desc: 'Card used at flagged merchant terminal' }
  ];
  return (
    <Page title="Fraud Detection" subtitle="AI-powered fraud alerts and anomaly detection">
      <div className="grid-2" style={{ marginBottom: 20 }}>
        {[
          { l: 'Active Alerts', v: '4', c: '#f87171' },
          { l: 'Blocked Today', v: '2', c: '#fbbf24' },
          { l: 'False Positive Rate', v: '3.2%', c: '#34d399' },
          { l: 'Saved Amount', v: '₹1.2L', c: '#60a5fa' }
        ].map(k => (
          <div key={k.l} className="kpi-card">
            <div className="kpi-icon" style={{ background: k.c + '20', color: k.c, fontSize: 18 }}>🔐</div>
            <div>
              <div className="kpi-value" style={{ color: k.c }}>{k.v}</div>
              <div className="kpi-label">{k.l}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        {alerts.map(a => (
          <motion.div key={a.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: 16, padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: a.risk === 'Critical' ? '#450a0a' : a.risk === 'High' ? '#fee2e2' : '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
              {a.risk === 'Critical' ? '🚨' : a.risk === 'High' ? '⚠️' : 'ℹ️'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>{a.type}</span>
                  <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--text3)' }}>• {a.customer} • {a.time}</span>
                </div>
                <span className={`badge ${a.risk === 'Critical' || a.risk === 'High' ? 'badge-danger' : 'badge-warning'}`}>{a.risk}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 4 }}>{a.desc}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <ActionButton label="Block Card" loadingLabel="..." successLabel="Blocked" className="" style={{ background: '#fee2e2', border: 'none', borderRadius: 8, padding: '5px 12px', fontSize: 12, color: '#991b1b', fontWeight: 600, cursor: 'pointer' }} />
                <ActionButton label="Mark Safe" loadingLabel="..." successLabel="Safe" className="" style={{ background: '#dcfce7', border: 'none', borderRadius: 8, padding: '5px 12px', fontSize: 12, color: '#15803d', fontWeight: 600, cursor: 'pointer' }} />
                <ActionButton label="Investigate" loadingLabel="..." successLabel="Sent!" className="btn-outline" style={{ padding: '5px 12px', fontSize: 12 }} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Page>
  );
};

export const Audit = () => {
  const logs = [
    { id: 'AL001', action: 'Customer KYC Updated', user: 'admin@bluenest.in', target: 'C001', time: 'Jul 7, 10:42 AM', ip: '10.0.1.1' },
    { id: 'AL002', action: 'Loan Approved', user: 'bank@hdfc.bluenest.in', target: 'LA002', time: 'Jul 7, 11:15 AM', ip: '10.0.2.1' },
    { id: 'AL003', action: 'Fraud Alert Raised', user: 'System AI', target: 'C009', time: 'Jul 7, 12:00 PM', ip: 'System' },
    { id: 'AL004', action: 'User Login', user: 'arjun@bluenest.in', target: 'Session', time: 'Jul 7, 09:00 AM', ip: '106.51.2.15' },
    { id: 'AL005', action: 'Card Limit Changed', user: 'admin@bluenest.in', target: 'CC001', time: 'Jul 6, 03:00 PM', ip: '10.0.1.1' }
  ];
  return (
    <Page title="Audit Logs" subtitle="Complete audit trail of all platform actions">
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Log ID</th>
                <th>Action</th>
                <th>User</th>
                <th>Target</th>
                <th>Timestamp</th>
                <th>IP Address</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(l => (
                <tr key={l.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--text3)' }}>{l.id}</td>
                  <td style={{ fontWeight: 600 }}>{l.action}</td>
                  <td style={{ fontSize: 12, color: 'var(--text3)' }}>{l.user}</td>
                  <td><span className="badge badge-info">{l.target}</span></td>
                  <td style={{ fontSize: 12, color: 'var(--text3)' }}>{l.time}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{l.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Page>
  );
};

export const Roles = () => (
  <Page title="Role Management" subtitle="Manage user roles and permissions">
    <div className="grid-3">
      {[
        { name: 'Super Admin', desc: 'Full platform access', perms: ['All Modules', 'CRUD All', 'System Config', 'Fraud Control'], color: '#60a5fa', users: 1 },
        { name: 'Bank Admin', desc: 'Bank portal access', perms: ['Customer View', 'Loan Approve', 'EMI Manage', 'Analytics'], color: '#a78bfa', users: 10 },
        { name: 'Customer', desc: 'Self-service portal', perms: ['Own Profile', 'Own Transactions', 'Bill Pay', 'Reports'], color: '#34d399', users: 100 }
      ].map(r => (
        <div key={r.name} className="card" style={{ borderTop: `4px solid ${r.color}` }}>
          <div style={{ fontWeight: 800, fontSize: 17, color: 'var(--text)', marginBottom: 4 }}>{r.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16 }}>{r.desc} • {r.users} user(s)</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
            {r.perms.map(p => <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}><span style={{ color: '#34d399' }}>✓</span>{p}</div>)}
          </div>
          <ActionButton label="Edit Permissions" loadingLabel="Saving..." successLabel="Saved!" className="btn-outline" style={{ width: '100%', justifyContent: 'center' }} />
        </div>
      ))}
    </div>
  </Page>
);

export const CMS = () => (
  <Page title="Content Management" subtitle="Manage banners, FAQs, blogs and announcements">
    <div className="grid-2">
      <div className="card">
        <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Active Banners</h3>
        {[
          { t: 'Summer Savings Offer', s: 'Get 8% extra on FD', active: true },
          { t: 'New Credit Card Launch', s: 'BlueNest Titanium with 5X rewards', active: true },
          { t: 'Loan Holiday Offer', s: '1 EMI waiver on new home loans', active: false }
        ].map(b => (
          <div key={b.t} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{b.t}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>{b.s}</div>
            </div>
            <span className={`badge ${b.active ? 'badge-success' : 'badge-danger'}`}>{b.active ? 'Live' : 'Draft'}</span>
          </div>
        ))}
        <ActionButton label={<><FiPlus size={14} />&nbsp;Add Banner</>} loadingLabel="Adding..." successLabel="Added!" className="btn-primary" style={{ marginTop: 16 }} />
      </div>
      <div className="card">
        <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>FAQs</h3>
        {['How to close a loan?', 'What is the min credit score?', 'How to add a new bank account?', 'How to dispute a transaction?'].map(f => (
          <div key={f} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontSize: 13, color: 'var(--text)' }}>{f}</span>
            <ActionButton label="Edit" loadingLabel="..." successLabel="Saved" className="" style={{ background: 'var(--primary-light)', border: 'none', borderRadius: 8, padding: '5px 10px', fontSize: 12, color: 'var(--primary)', cursor: 'pointer' }} />
          </div>
        ))}
      </div>
    </div>
  </Page>
);

export const Settings = () => (
  <Page title="System Settings" subtitle="Configure platform settings and parameters">
    <div className="grid-2">
      <div className="card">
        <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>General Settings</h3>
        {[
          ['Platform Name', 'BlueNest One'],
          ['Currency', 'INR (₹)'],
          ['Timezone', 'IST (UTC+5:30)'],
          ['OTP Expiry', '5 minutes'],
          ['Session Timeout', '30 minutes'],
          ['Max Login Attempts', '5']
        ].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontSize: 13, color: 'var(--text2)' }}>{l}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{v}</span>
              <ActionButton label="Edit" loadingLabel="..." successLabel="Saved" className="" style={{ background: 'var(--primary-light)', border: 'none', borderRadius: 6, padding: '3px 8px', fontSize: 11, color: 'var(--primary)', cursor: 'pointer' }} />
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Security & Compliance</h3>
        {[
          ['2FA Enforcement', 'Enabled'],
          ['KYC Required', 'Yes'],
          ['PCI-DSS Compliance', 'v3.2.1'],
          ['Data Encryption', 'AES-256'],
          ['Audit Logging', 'Active'],
          ['Fraud AI Model', 'v2.4.1']
        ].map(([l, v]) => (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontSize: 13, color: 'var(--text2)' }}>{l}</span>
            <span className="badge badge-success">{v}</span>
          </div>
        ))}
      </div>
    </div>
  </Page>
);

export const Revenue = () => {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      { label: 'Revenue (₹L)', data: [8.2, 9.1, 8.8, 10.5, 11.2, 10.8, 12.4], backgroundColor: 'rgba(96, 165, 250, 0.7)', borderRadius: 8 },
      { label: 'Commission (₹L)', data: [1.6, 1.8, 1.8, 2.1, 2.2, 2.2, 2.5], backgroundColor: 'rgba(52, 211, 153, 0.7)', borderRadius: 8 }
    ]
  };
  return (
    <Page title="Revenue Analytics" subtitle="Platform revenue and commission tracking">
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { l: 'Total Revenue (YTD)', v: '₹71.0L', c: '#34d399' },
          { l: 'Avg Monthly', v: '₹10.1L', c: '#60a5fa' },
          { l: 'Commission Earned', v: '₹14.2L', c: '#fbbf24' },
          { l: 'Growth YoY', v: '+23.5%', c: '#a78bfa' }
        ].map(k => (
          <div key={k.l} className="kpi-card">
            <div className="kpi-icon" style={{ background: k.c + '20', color: k.c, fontSize: 18 }}>💰</div>
            <div>
              <div className="kpi-value" style={{ color: k.c }}>{k.v}</div>
              <div className="kpi-label">{k.l}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Monthly Revenue</h3>
        <div style={{ height: 250 }}><Bar data={data} options={opts} /></div>
      </div>
    </Page>
  );
};

export const System = () => (
  <Page title="System Status" subtitle="Real-time server health and performance metrics">
    <div className="grid-3" style={{ marginBottom: 24 }}>
      {[
        { l: 'API Server', v: 'Operational', c: '#34d399', ping: '12ms' },
        { l: 'Database', v: 'Operational', c: '#34d399', ping: '4ms' },
        { l: 'Payment Gateway', v: 'Operational', c: '#34d399', ping: '45ms' },
        { l: 'AI Engine', v: 'Operational', c: '#34d399', ping: '120ms' },
        { l: 'KYC Service', v: 'Degraded', c: '#fbbf24', ping: '890ms' },
        { l: 'Email Service', v: 'Operational', c: '#34d399', ping: '35ms' }
      ].map(s => (
        <div key={s.l} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--text)' }}>{s.l}</div>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>Latency: {s.ping}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: s.c, margin: '0 auto 6px' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: s.c }}>{s.v}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="card">
      <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Server Metrics</h3>
      {[
        ['CPU Usage', '34%', 'low'],
        ['Memory Usage', '62%', 'medium'],
        ['Disk Usage', '48%', 'low'],
        ['Active Connections', '1,247', 'normal'],
        ['Uptime', '99.97% (30 days)', 'excellent']
      ].map(([l, v, s]) => (
        <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontSize: 13, color: 'var(--text2)' }}>{l}</span>
          <span style={{ fontWeight: 700, color: s === 'low' || s === 'normal' || s === 'excellent' ? '#34d399' : s === 'medium' ? '#fbbf24' : '#f87171' }}>{v}</span>
        </div>
      ))}
    </div>
  </Page>
);
