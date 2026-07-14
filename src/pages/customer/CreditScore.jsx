import { motion } from 'framer-motion';
import { Doughnut, Line } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler } from 'chart.js';
import { useAuth } from '../../context/AuthContext';

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const scoreHistory = { 
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'], 
  datasets: [{ 
    label: 'Credit Score', 
    data: [720, 725, 718, 740, 755, 770, 782], 
    borderColor: '#1a56db', 
    backgroundColor: 'rgba(26,86,219,0.1)', 
    fill: true, 
    tension: 0.4, 
    pointRadius: 5, 
    pointBackgroundColor: '#1a56db' 
  }] 
};

const scoreOpts = { 
  responsive: true, 
  maintainAspectRatio: false, 
  plugins: { legend: { display: false } }, 
  scales: { 
    x: { grid: { display: false }, ticks: { font: { size: 11 }, color: '#94a3b8' } }, 
    y: { min: 680, max: 820, grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { font: { size: 11 }, color: '#94a3b8' } } 
  } 
};

export default function CreditScore() {
  const { user, customers, t, language } = useAuth();
  const cust = customers.find(c => c.id === user?.customerId) || customers[0] || { creditScore: 780 };
  const score = cust.creditScore;

  const getLevel = (scoreVal) => {
    if (scoreVal >= 750) return language === 'ta' ? 'மிகவும் நன்று' : 'Excellent';
    if (scoreVal >= 700) return language === 'ta' ? 'நன்று' : 'Good';
    if (scoreVal >= 650) return language === 'ta' ? 'பரவாயில்லை' : 'Fair';
    return language === 'ta' ? 'மோசம்' : 'Poor';
  };

  const level = getLevel(score);
  const color = score >= 750 ? '#10b981' : score >= 700 ? '#1a56db' : score >= 650 ? '#f59e0b' : '#ef4444';

  const ringData = { datasets: [{ data: [score, 900 - score], backgroundColor: [color, '#e2e8f0'], borderWidth: 0, circumference: 270, rotation: -135 }] };
  const ringOpts = { responsive: true, maintainAspectRatio: false, cutout: '78%', plugins: { legend: { display: false }, tooltip: { enabled: false } } };

  const factors = [
    { label: language === 'ta' ? 'கட்டண வரலாறு' : 'Payment History', value: 96, color: '#10b981', weight: 35 },
    { label: language === 'ta' ? 'கிரெடிட் பயன்பாடு' : 'Credit Utilization', value: 42, color: '#f59e0b', weight: 30 },
    { label: language === 'ta' ? 'கிரெடிட் வயது' : 'Credit Age', value: 78, color: '#1a56db', weight: 15 },
    { label: language === 'ta' ? 'கார்டு சேர்க்கை' : 'Credit Mix', value: 80, color: '#8b5cf6', weight: 10 },
    { label: language === 'ta' ? 'புதிய விசாரணைகள்' : 'New Inquiries', value: 90, color: '#06b6d4', weight: 10 }
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t('credit_score') || 'Credit Score'}</h1>
        <p className="page-subtitle">{language === 'ta' ? 'உங்கள் கிரெடிட் ஆரோக்கியத்தைக் கண்காணித்து மேம்படுத்துங்கள்' : 'Monitor and improve your credit health'}</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Score Ring */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card" style={{ textAlign: 'center' }}>
          <div style={{ position: 'relative', height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', width: 200, height: 200 }}><Doughnut data={ringData} options={ringOpts} /></div>
            <div style={{ position: 'relative', zIndex: 1, marginTop: 20 }}>
              <div style={{ fontSize: 52, fontWeight: 900, color }}>{score}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color, marginTop: 4 }}>{level}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>{language === 'ta' ? '900 இல்' : 'out of 900'}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, padding: '12px 0', borderTop: '1px solid var(--border)' }}>
            {[
              { label: language === 'ta' ? 'கடந்த மாதம்' : 'Last Month', v: '770' },
              { label: language === 'ta' ? 'கடந்த ஆண்டு' : 'Last Year', v: '725' },
              { label: language === 'ta' ? 'சிறந்த மதிப்பு' : 'Best Ever', v: '795' }
            ].map(x => (
              <div key={x.label}>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{x.label}</div>
                <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: 16 }}>{x.v}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* History */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>
            {language === 'ta' ? 'ஸ்கோர் வரலாறு' : 'Score History'}
          </h3>
          <div style={{ height: 180 }}><Line data={scoreHistory} options={scoreOpts} /></div>
          <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
            <span className="badge badge-success">
              {language === 'ta' ? 'இந்த ஆண்டு +62 புள்ளிகள்' : '+62 points this year'}
            </span>
            <span className="badge badge-info">
              {language === 'ta' ? 'மேம்படும் போக்கு' : 'Improving trend'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Factors */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
        <h3 style={{ fontWeight: 700, marginBottom: 20, color: 'var(--text)' }}>
          {language === 'ta' ? 'காரணி மதிப்புகள்' : 'Score Factors'}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {factors.map(f => (
            <div key={f.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{f.label}</span>
                  <span style={{ fontSize: 11, color: 'var(--text3)', marginLeft: 8 }}>
                    {language === 'ta' ? 'முக்கியத்துவம்' : 'Weight'}: {f.weight}%
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontWeight: 700, color: f.color, fontSize: 14 }}>{f.value}%</span>
                  <span className="badge" style={{ background: `${f.color}20`, color: f.color }}>
                    {f.value >= 80 ? (language === 'ta' ? 'மிக நன்று' : 'Excellent') : (language === 'ta' ? 'நன்று' : 'Good')}
                  </span>
                </div>
              </div>
              <div className="progress-bar">
                <motion.div className="progress-fill" style={{ background: f.color }} initial={{ width: 0 }} animate={{ width: `${f.value}%` }} transition={{ delay: 0.3, duration: 0.8 }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
