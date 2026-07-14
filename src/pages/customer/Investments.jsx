import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

export default function Investments() {
  const { t, language } = useAuth();

  const investments = [
    { id: 1, name: 'HDFC Bluechip Fund', type: language === 'ta' ? 'மியூச்சுவல் ஃபண்ட்' : 'Mutual Fund', invested: 50000, current: 61500, returns: 23.0, risk: language === 'ta' ? 'மிதமான' : 'Moderate', icon: '📈' },
    { id: 2, name: 'SBI Fixed Deposit', type: language === 'ta' ? 'நிலையான வைப்பு' : 'Fixed Deposit', invested: 100000, current: 107500, returns: 7.5, risk: language === 'ta' ? 'குறைந்த' : 'Low', icon: '🏦' },
    { id: 3, name: 'Nifty 50 Index Fund', type: language === 'ta' ? 'குறியீட்டு நிதி' : 'Index Fund', invested: 30000, current: 37200, returns: 24.0, risk: language === 'ta' ? 'மிதமான' : 'Moderate', icon: '📊' },
    { id: 4, name: 'Sovereign Gold Bond', type: language === 'ta' ? 'தங்கம்' : 'Gold', invested: 25000, current: 29800, returns: 19.2, risk: language === 'ta' ? 'குறைந்த' : 'Low', icon: '🥇' },
    { id: 5, name: 'PPF Account', type: language === 'ta' ? 'பிபிஎஃப்' : 'PPF', invested: 150000, current: 176000, returns: 17.3, risk: language === 'ta' ? 'குறைந்த' : 'Low', icon: '🔐' }
  ];

  const totalInvested = investments.reduce((s, i) => s + i.invested, 0);
  const totalCurrent = investments.reduce((s, i) => s + i.current, 0);
  const totalGain = totalCurrent - totalInvested;

  const kpis = [
    { label: t('total_invested') || 'Total Invested', value: `₹${(totalInvested / 1000).toFixed(0)}K`, color: '#1a56db' },
    { label: t('current_value') || 'Current Value', value: `₹${(totalCurrent / 1000).toFixed(0)}K`, color: '#10b981' },
    { label: t('total_gains') || 'Total Gains', value: `+₹${(totalGain / 1000).toFixed(1)}K`, color: '#f59e0b' }
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t('investment_portfolio') || 'Investment Portfolio'}</h1>
        <p className="page-subtitle">{t('track_your_investments') || 'Track your investments and returns'}</p>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        {kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="kpi-card">
            <div className="kpi-icon" style={{ background: k.color + '20', color: k.color, fontSize: 20 }}>💹</div>
            <div>
              <div className="kpi-value" style={{ color: k.color, fontSize: 18 }}>{k.value}</div>
              <div className="kpi-label">{k.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('investments') || 'Investment'}</th>
                <th>{t('category') || 'Type'}</th>
                <th>{t('total_invested') || 'Invested'}</th>
                <th>{t('current_value') || 'Current Value'}</th>
                <th>{t('returns') || 'Returns'}</th>
                <th>{t('risk') || 'Risk'}</th>
              </tr>
            </thead>
            <tbody>
              {investments.map(inv => (
                <tr key={inv.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 20 }}>{inv.icon}</span>
                      <span style={{ fontWeight: 600 }}>{inv.name}</span>
                    </div>
                  </td>
                  <td><span className="badge badge-info">{inv.type}</span></td>
                  <td style={{ fontWeight: 600 }}>₹{inv.invested.toLocaleString()}</td>
                  <td style={{ fontWeight: 700, color: '#10b981' }}>₹{inv.current.toLocaleString()}</td>
                  <td style={{ fontWeight: 700, color: '#10b981' }}>+{inv.returns}%</td>
                  <td>
                    <span className={`badge ${inv.risk === 'Low' || inv.risk === 'குறைந்த' ? 'badge-success' : 'badge-warning'}`}>
                      {inv.risk}
                    </span>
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
