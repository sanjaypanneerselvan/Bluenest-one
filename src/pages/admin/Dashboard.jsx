import { motion } from 'framer-motion';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler } from 'chart.js';
import { useAuth } from '../../context/AuthContext';
import banks from '../../data/banks.json';
import { FiUsers, FiDatabase, FiDollarSign, FiAlertOctagon, FiTrendingUp, FiCreditCard } from 'react-icons/fi';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler);

const opts = (leg = false) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: leg, labels: { color: '#94a3b8', font: { size: 11 } } } },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', font: { size: 11 } } }
  }
});

export default function AdminDashboard() {
  const { customers, emis, cards } = useAuth();

  const kpis = [
    { label: 'Total Customers', value: customers.length, icon: FiUsers, color: '#60a5fa', bg: 'rgba(96,165,250,0.15)' },
    { label: 'Partner Banks', value: banks.length, icon: FiDatabase, color: '#a78bfa', bg: 'rgba(167,139,250,0.15)' },
    { label: 'Active EMIs', value: emis.length, icon: FiDollarSign, color: '#34d399', bg: 'rgba(52,211,153,0.15)' },
    { label: 'Fraud Alerts', value: 3, icon: FiAlertOctagon, color: '#f87171', bg: 'rgba(248,113,113,0.15)' },
    { label: 'Monthly Revenue', value: '₹12.4L', icon: FiTrendingUp, color: '#fbbf24', bg: 'rgba(251,191,36,0.15)' },
    { label: 'Total Cards Issued', value: cards.length, icon: FiCreditCard, color: '#22d3ee', bg: 'rgba(34,211,238,0.15)' }
  ];

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{ label: 'Revenue (₹L)', data: [8.2, 9.1, 8.8, 10.5, 11.2, 10.8, 12.4], borderColor: '#60a5fa', backgroundColor: 'rgba(96,165,250,0.1)', fill: true, tension: 0.4 }]
  };

  const barData = {
    labels: banks.slice(0, 5).map(b => b.shortName),
    datasets: [{ label: 'Active EMIs', data: banks.slice(0, 5).map(b => b.activeEMIs), backgroundColor: 'rgba(96,165,250,0.7)', borderRadius: 8 }]
  };

  const doData = {
    labels: ['Active', 'Pending KYC', 'Suspended'],
    datasets: [{
      data: [
        customers.filter(c => c.status === 'active').length,
        customers.filter(c => c.kycStatus === 'pending').length,
        customers.filter(c => c.status === 'suspended').length
      ],
      backgroundColor: ['#34d399', '#fbbf24', '#f87171'],
      borderWidth: 0
    }]
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title" style={{ fontSize: 28 }}>Global Dashboard</h1>
        <p className="page-subtitle">BlueNest One — Platform Overview</p>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="kpi-card">
            <div className="kpi-icon" style={{ background: k.bg, color: k.color }}><k.icon size={20} /></div>
            <div>
              <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
              <div className="kpi-label">{k.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Platform Revenue</h3>
          <div style={{ height: 200 }}><Line data={lineData} options={opts()} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>EMIs by Bank</h3>
          <div style={{ height: 200 }}><Bar data={barData} options={opts()} /></div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Customer Status</h3>
          <div style={{ height: 200 }}>
            <Doughnut data={doData} options={{ responsive: true, maintainAspectRatio: false, cutout: '68%', plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 11 } } } } }} />
          </div>
        </div>
        
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Top Performing Banks</h3>
          {banks.slice(0, 5).map((b, i) => (
            <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: 'var(--text3)', fontWeight: 700, width: 20 }}>#{i + 1}</span>
                <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{b.shortName}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 12, color: 'var(--text3)' }}>{b.activeEMIs} EMIs</span>
                <span className={`badge ${b.riskRating.startsWith('A') ? 'badge-success' : 'badge-warning'}`}>{b.riskRating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
