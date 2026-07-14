import { useAuth } from '../../context/AuthContext';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Expenses() {
  const { t, language } = useAuth();

  const categories = [
    { name: language === 'ta' ? 'உணவு & உணவு' : 'Food & Dining', amount: 12450, budget: 15000, color: '#ef4444', icon: '🍔' },
    { name: language === 'ta' ? 'ஷாப்பிங்' : 'Shopping', amount: 8900, budget: 10000, color: '#8b5cf6', icon: '🛒' },
    { name: language === 'ta' ? 'போக்குவரத்து' : 'Transport', amount: 4200, budget: 5000, color: '#f59e0b', icon: '🚗' },
    { name: language === 'ta' ? 'பொழுதுபோக்கு' : 'Entertainment', amount: 2800, budget: 3000, color: '#06b6d4', icon: '🎬' },
    { name: language === 'ta' ? 'சுகாதாரம்' : 'Healthcare', amount: 1500, budget: 5000, color: '#10b981', icon: '💊' },
    { name: language === 'ta' ? 'பயன்பாடுகள்' : 'Utilities', amount: 5200, budget: 6000, color: '#1a56db', icon: '⚡' }
  ];

  const data = {
    labels: ['Apr', 'May', 'Jun', 'Jul'],
    datasets: [{ label: t('expenses') || 'Expenses', data: [52000, 61000, 57000, 67000], backgroundColor: 'rgba(26,86,219,0.7)', borderRadius: 8 }]
  };

  const opts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 11 } } },
      y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8', font: { size: 11 } } }
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t('expense_tracker') || 'Expense Tracker'}</h1>
        <p className="page-subtitle">{t('monitor_and_control_spending') || 'Monitor and control your spending'}</p>
      </div>
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>{t('monthly_expenses') || 'Monthly Expenses'}</h3>
          <div style={{ height: 200 }}><Bar data={data} options={opts} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>{t('this_month') || 'This Month'}: ₹35,050 / ₹44,000</h3>
          <div className="progress-bar" style={{ marginBottom: 20, height: 10 }}>
            <div className="progress-fill" style={{ width: '79%', background: 'linear-gradient(90deg,#10b981,#f59e0b)' }} />
          </div>
          {categories.map(c => (
            <div key={c.name} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                  <span>{c.icon}</span>
                  <span style={{ fontWeight: 600, color: 'var(--text)' }}>{c.name}</span>
                </div>
                <span style={{ fontSize: 12, color: 'var(--text3)' }}>₹{c.amount.toLocaleString()} / ₹{c.budget.toLocaleString()}</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${(c.amount / c.budget) * 100}%`, background: c.color }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
