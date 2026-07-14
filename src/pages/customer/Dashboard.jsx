import { motion } from 'framer-motion';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend, Filler } from 'chart.js';
import { FiTrendingUp, FiDollarSign, FiCreditCard, FiShield, FiAlertTriangle, FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend, Filler);

const chartOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { font: { size: 11 }, color: '#94a3b8' } },
    y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { font: { size: 11 }, color: '#94a3b8' } }
  }
};
const doughOpts = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '72%',
  plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 12 } } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: i => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } })
};

export default function CustomerDashboard() {
  const { user, customers, emis, cards, transactions, language, t } = useAuth();
  
  const cust = customers.find(c => c.id === user?.customerId) || customers[0] || {
    name: 'Customer',
    balance: 50000,
    creditScore: 780,
    savings: 25000,
    accountNumber: '10029302'
  };

  const myEMIs = emis.filter(e => e.customerId === cust.id);
  const myTxns = transactions.filter(t => t.customerId === cust.id);
  const myCards = cards.filter(c => c.customerId === cust.id);
  const totalEMI = myEMIs.reduce((s, e) => s + e.emiAmount, 0);

  const spendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Spending', data: [42000, 38000, 55000, 49000, 62000, 58000, 67000],
        borderColor: '#1a56db', backgroundColor: 'rgba(26,86,219,0.08)', fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#1a56db'
      },
      {
        label: 'Income', data: [95000, 95000, 100000, 95000, 105000, 100000, 110000],
        borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.06)', fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#10b981'
      }
    ]
  };

  const spendCatData = {
    labels: ['EMI', 'Food', 'Shopping', 'Bills', 'Fuel', 'Travel'],
    datasets: [{ data: [35, 20, 18, 12, 8, 7], backgroundColor: ['#1a56db', '#10b981', '#f59e0b', '#06b6d4', '#8b5cf6', '#ef4444'], borderWidth: 0 }]
  };

  const barData = {
    labels: ['Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      { label: 'Income', data: [95000, 105000, 100000, 110000], backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 8 },
      { label: 'Expense', data: [55000, 62000, 58000, 67000], backgroundColor: 'rgba(26,86,219,0.7)', borderRadius: 8 }
    ]
  };

  const kpis = [
    { label: t('account_balance') || 'Account Balance', value: `₹${cust.balance.toLocaleString()}`, icon: FiDollarSign, color: '#1a56db', bg: '#e8f0fe', change: '+5.2% this month', up: true },
    { label: t('total_monthly_emi') || 'Total EMI/Month', value: `₹${totalEMI.toLocaleString()}`, icon: FiCreditCard, color: '#ef4444', bg: '#fee2e2', change: `${myEMIs.length} active loans`, up: false },
    { label: t('credit_score') || 'Credit Score', value: cust.creditScore, icon: FiShield, color: '#10b981', bg: '#dcfce7', change: '+12 pts this month', up: true },
    { label: t('savings_balance') || 'Savings Balance', value: `₹${cust.savings.toLocaleString()}`, icon: FiTrendingUp, color: '#f59e0b', bg: '#fef3c7', change: '+8.3% this month', up: true }
  ];

  const upcomingEMIs = myEMIs.slice(0, 3);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text)' }}>
          {language === 'ta' ? `வணக்கம், ${cust.name.split(' ')[0]}! 👋` : `Welcome back, ${cust.name.split(' ')[0]}! 👋`}
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text2)', marginTop: 4 }}>
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} • Account: {cust.accountNumber}
        </p>
      </div>

      {/* KPIs */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {kpis.map((k, i) => (
          <motion.div key={k.label} custom={i} variants={fadeUp} initial="hidden" animate="visible" className="kpi-card">
            <div className="kpi-icon" style={{ background: k.bg, color: k.color }}><k.icon size={22} /></div>
            <div>
              <div className="kpi-value" style={{ fontSize: 18, color: 'var(--text)' }}>{k.value}</div>
              <div className="kpi-label">{k.label}</div>
              <div className={`kpi-change ${k.up ? 'up' : 'down'}`}>
                {k.up ? <FiArrowUpRight size={12} /> : <FiArrowDownRight size={12} />} {k.change}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <motion.div custom={4} variants={fadeUp} initial="hidden" animate="visible" className="card">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>{t('income_vs_spending')}</h3>
          <div style={{ height: 200 }}><Line data={spendData} options={chartOpts} /></div>
        </motion.div>
        <motion.div custom={5} variants={fadeUp} initial="hidden" animate="visible" className="card">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>{t('spending_by_category')}</h3>
          <div style={{ height: 200 }}><Doughnut data={spendCatData} options={doughOpts} /></div>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        {/* Upcoming EMIs */}
        <motion.div custom={6} variants={fadeUp} initial="hidden" animate="visible" className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{t('upcoming_emis')}</h3>
            <span className="badge badge-warning">
              <FiAlertTriangle size={11} /> {myEMIs.filter(e => e.status === 'overdue').length} {t('overdue')}
            </span>
          </div>
          {upcomingEMIs.map(e => (
            <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{e.type}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{e.bank} • Due {e.nextDueDate}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 14 }}>₹{e.emiAmount.toLocaleString()}</div>
                <span className={`badge ${e.status === 'active' ? 'badge-success' : e.status === 'overdue' ? 'badge-danger' : 'badge-warning'}`} style={{ fontSize: 10 }}>{t(e.status) || e.status}</span>
              </div>
            </div>
          ))}
          {upcomingEMIs.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text3)', padding: '20px 0', fontSize: 13 }}>No upcoming EMIs</div>
          )}
        </motion.div>

        {/* Recent Transactions */}
        <motion.div custom={7} variants={fadeUp} initial="hidden" animate="visible" className="card">
          <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 16 }}>{t('recent_transactions')}</h3>
          {myTxns.slice(0, 5).map(t => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, background: t.type === 'credit' ? '#dcfce7' : '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {t.type === 'credit' ? <FiArrowUpRight size={14} color="#15803d" /> : <FiArrowDownRight size={14} color="#991b1b" />}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 12, color: 'var(--text)' }}>{t.description.length > 20 ? t.description.slice(0, 20) + '...' : t.description}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{t.date}</div>
                </div>
              </div>
              <div style={{ fontWeight: 700, color: t.type === 'credit' ? '#15803d' : '#991b1b', fontSize: 13 }}>
                {t.type === 'credit' ? '+' : '-'}₹{t.amount.toLocaleString()}
              </div>
            </div>
          ))}
          {myTxns.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text3)', padding: '20px 0', fontSize: 13 }}>No recent transactions</div>
          )}
        </motion.div>

        {/* Credit Card Quick */}
        <motion.div custom={8} variants={fadeUp} initial="hidden" animate="visible" className="card">
          <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 16 }}>{t('my_cards')}</h3>
          {myCards.slice(0, 2).map(card => (
            <div key={card.id} style={{ borderRadius: 14, padding: 16, background: card.color, color: '#fff', marginBottom: 12, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', right: -20, top: -20 }} />
              <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 4 }}>{card.bank}</div>
              <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>{card.cardNumber}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
                <div><div style={{ fontSize: 10, opacity: 0.7 }}>Used</div><div style={{ fontWeight: 700, fontSize: 13 }}>₹{(card.used / 1000).toFixed(0)}K</div></div>
                <div><div style={{ fontSize: 10, opacity: 0.7 }}>Limit</div><div style={{ fontWeight: 700, fontSize: 13 }}>₹{(card.limit / 1000).toFixed(0)}K</div></div>
                <div><div style={{ fontSize: 10, opacity: 0.7 }}>Due</div><div style={{ fontWeight: 700, fontSize: 13 }}>{card.dueDate.slice(5)}</div></div>
              </div>
              <div className="progress-bar" style={{ marginTop: 10, background: 'rgba(255,255,255,0.2)' }}>
                <div className="progress-fill" style={{ width: `${(card.used / card.limit) * 100}%`, background: 'rgba(255,255,255,0.7)' }} />
              </div>
            </div>
          ))}
          {myCards.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text3)', padding: '20px 0', fontSize: 13 }}>No credit cards bound</div>
          )}
        </motion.div>
      </div>

      {/* Bar Chart */}
      <motion.div custom={9} variants={fadeUp} initial="hidden" animate="visible" className="card">
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>{t('monthly_income_vs_expense')}</h3>
        <div style={{ height: 180 }}><Bar data={barData} options={{ ...chartOpts, plugins: { legend: { display: true, labels: { font: { size: 11 }, color: 'var(--text2)' } } } }} /></div>
      </motion.div>
    </div>
  );
}
