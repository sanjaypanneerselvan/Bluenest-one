import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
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

export const EMI = () => {
  const { emis } = useAuth();
  return (
    <Page title="EMI Collections" subtitle="Track all EMI collections and overdue accounts">
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Loan Type</th>
                <th>EMI Amount</th>
                <th>Paid</th>
                <th>Remaining</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {emis.map(e => (
                <tr key={e.id}>
                  <td style={{ fontWeight: 600 }}>{e.customerName || 'Test Customer'}</td>
                  <td>{e.type}</td>
                  <td style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{e.emiAmount.toLocaleString()}</td>
                  <td>{e.paidEMIs}</td>
                  <td>{e.totalEMIs - e.paidEMIs}</td>
                  <td>{e.nextDueDate}</td>
                  <td>
                    <span className={`badge ${e.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                      {e.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Page>
  );
};

export const Cards = () => {
  const { cards } = useAuth();
  return (
    <Page title="Credit Card Management" subtitle="All credit cards issued by the bank">
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Card Number</th>
                <th>Card Name</th>
                <th>Limit</th>
                <th>Used</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {cards.map(c => (
                <tr key={c.id}>
                  <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{c.cardNumber}</td>
                  <td style={{ fontWeight: 600 }}>{c.cardName}</td>
                  <td>₹{(c.limit / 1000).toFixed(0)}K</td>
                  <td style={{ fontWeight: 700, color: 'var(--danger)' }}>₹{(c.used / 1000).toFixed(0)}K</td>
                  <td>{c.dueDate}</td>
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

export const Analytics = () => {
  const data = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      { label: 'Disbursement (₹Cr)', data: [8.5, 10.2, 9.8, 12.1], backgroundColor: 'rgba(124,58,237,0.7)', borderRadius: 8 },
      { label: 'Collections (₹Cr)', data: [7.2, 9.1, 8.9, 11.2], backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 8 }
    ]
  };
  return (
    <Page title="Analytics" subtitle="Bank performance metrics and trends">
      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Quarterly Performance</h3>
          <div style={{ height: 220 }}><Bar data={data} options={opts} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Key Metrics</h3>
          {[
            ['Total Portfolio', '₹38 Crore'],
            ['Avg Disbursement', '₹4.28L'],
            ['Collection Rate', '98.2%'],
            ['NPA Rate', '1.8%'],
            ['New Customers (Jul)', '45'],
            ['Loan Growth (YoY)', '12.3%']
          ].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, color: 'var(--text3)' }}>{l}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
};

const ActionButton = ({ label, loadingLabel, successLabel }) => {
  const [state, setState] = useState('idle');
  const handleClick = () => {
    setState('loading');
    setTimeout(() => {
      setState('success');
      setTimeout(() => setState('idle'), 2000);
    }, 1000);
  };
  return (
    <button className="btn-outline" onClick={handleClick} disabled={state !== 'idle'} style={{ padding: '5px 12px', fontSize: 12, width: 85, opacity: state === 'loading' ? 0.7 : 1 }}>
      {state === 'idle' ? label : state === 'loading' ? loadingLabel : `✅ ${successLabel}`}
    </button>
  );
};

export const Risk = () => (
  <Page title="Risk Dashboard" subtitle="Monitor portfolio risk and early warning signals">
    <div className="grid-3" style={{ marginBottom: 20 }}>
      {[
        { l: 'High Risk Accounts', v: '12', c: '#ef4444' },
        { l: 'Watch List', v: '28', c: '#f59e0b' },
        { l: 'NPA Accounts', v: '8', c: '#ef4444' },
        { l: 'Overdue >30 days', v: '15', c: '#f97316' },
        { l: 'Overdue >60 days', v: '6', c: '#ef4444' },
        { l: 'Healthy Portfolio', v: '98.2%', c: '#10b981' }
      ].map(k => (
        <div key={k.l} className="kpi-card">
          <div className="kpi-icon" style={{ background: k.c + '20', color: k.c, fontSize: 18 }}>⚠️</div>
          <div>
            <div className="kpi-value" style={{ color: k.c }}>{k.v}</div>
            <div className="kpi-label">{k.l}</div>
          </div>
        </div>
      ))}
    </div>
    <div className="card">
      <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Overdue Accounts</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Loan Type</th>
              <th>Overdue Amount</th>
              <th>Days Overdue</th>
              <th>Risk Level</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {[
              { n: 'Rajesh Pandian', t: 'Gold Loan', a: '₹6,400', d: 9, r: 'Medium' },
              { n: 'Test User', t: 'Personal', a: '₹18,400', d: 35, r: 'High' },
              { n: 'Sample User', t: 'Car Loan', a: '₹31,200', d: 62, r: 'Critical' }
            ].map(r => (
              <tr key={r.n}>
                <td style={{ fontWeight: 600 }}>{r.n}</td>
                <td>{r.t}</td>
                <td style={{ fontWeight: 700, color: '#ef4444' }}>{r.a}</td>
                <td style={{ fontWeight: 600 }}>{r.d} days</td>
                <td><span className={`badge ${r.r === 'High' || r.r === 'Critical' ? 'badge-danger' : 'badge-warning'}`}>{r.r}</span></td>
                <td><ActionButton label="Send Notice" loadingLabel="Sending..." successLabel="Sent!" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </Page>
);

export const Support = () => {
  const tickets = [
    { id: 'TK001', customer: 'Arjun Kumar', subject: 'EMI double deducted', priority: 'High', status: 'open', date: 'Jul 5' },
    { id: 'TK002', customer: 'Priya Sharma', subject: 'Credit limit increase', priority: 'Medium', status: 'in-progress', date: 'Jul 4' },
    { id: 'TK003', customer: 'Vikram Rajan', subject: 'Statement not received', priority: 'Low', status: 'resolved', date: 'Jul 3' },
    { id: 'TK004', customer: 'Meena Devi', subject: 'KYC update required', priority: 'Medium', status: 'open', date: 'Jul 2' }
  ];
  return (
    <Page title="Support Tickets" subtitle="Customer support and complaint management">
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Customer</th>
                <th>Subject</th>
                <th>Priority</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(t => (
                <tr key={t.id}>
                  <td style={{ fontFamily: 'monospace', color: 'var(--primary)', fontWeight: 600 }}>{t.id}</td>
                  <td style={{ fontWeight: 600 }}>{t.customer}</td>
                  <td>{t.subject}</td>
                  <td>
                    <span className={`badge ${t.priority === 'High' ? 'badge-danger' : t.priority === 'Medium' ? 'badge-warning' : 'badge-info'}`}>
                      {t.priority}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text3)', fontSize: 13 }}>{t.date}</td>
                  <td>
                    <span className={`badge ${t.status === 'resolved' ? 'badge-success' : t.status === 'in-progress' ? 'badge-warning' : 'badge-danger'}`}>
                      {t.status}
                    </span>
                  </td>
                  <td><ActionButton label="View" loadingLabel="Loading..." successLabel="Viewed" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Page>
  );
};

export const Notifications = () => (
  <Page title="Notifications" subtitle="Bank alerts and system notifications">
    <div className="card">
      {[
        { t: 'Large Transaction Alert', m: 'Customer C003 made a transaction of ₹38,000', time: '10 min ago', type: 'warning' },
        { t: 'New Loan Application', m: '5 new loan applications pending review', time: '1h ago', type: 'info' },
        { t: 'NPA Alert', m: 'Account LA013 is overdue by 9 days', time: '2h ago', type: 'danger' },
        { t: 'System Maintenance', m: 'Scheduled maintenance on Jul 10, 2-4 AM', time: '1d ago', type: 'info' }
      ].map((n, i) => (
        <div key={i} style={{ display: 'flex', gap: 14, padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, background: n.type === 'warning' ? '#fef3c7' : n.type === 'danger' ? '#fee2e2' : '#dbeafe' }}>
            {n.type === 'warning' ? '⚠️' : n.type === 'danger' ? '🚨' : 'ℹ️'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>{n.t}</span>
              <span style={{ fontSize: 11, color: 'var(--text3)' }}>{n.time}</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 4 }}>{n.m}</p>
          </div>
        </div>
      ))}
    </div>
  </Page>
);
