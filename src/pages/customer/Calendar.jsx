import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_TA = ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'];

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_TA = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'];

export default function Calendar() {
  const { user, emis, insurance, t, language } = useAuth();
  const myEMIs = emis.filter(e => e.customerId === (user?.customerId || 'C001'));
  const myInsurance = insurance;

  const [month, setMonth] = useState(6); // Default: July (0-indexed)
  const [year, setYear] = useState(2026);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(y => y - 1);
    } else {
      setMonth(m => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(y => y + 1);
    } else {
      setMonth(m => m + 1);
    }
  };

  const getDueItems = (day) => {
    const formattedMonth = String(month + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const dateStr = `${year}-${formattedMonth}-${formattedDay}`;

    const dueEMIs = myEMIs.filter(e => e.nextDueDate === dateStr).map(e => ({
      title: `${e.type} (${e.bank})`,
      amount: e.emiAmount,
      type: 'emi'
    }));

    const dueInsurance = myInsurance.filter(p => p.dueDate === dateStr).map(p => ({
      title: `${p.name} Premium (${p.provider})`,
      amount: p.premium,
      type: 'insurance'
    }));

    return [...dueEMIs, ...dueInsurance];
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const currentMonthDues = [];
  myEMIs.forEach(e => {
    const d = new Date(e.nextDueDate);
    if (d.getMonth() === month && d.getFullYear() === year) {
      currentMonthDues.push({
        title: e.type,
        subtitle: `${e.bank} • Due on ${e.nextDueDate}`,
        amount: e.emiAmount,
        type: 'emi',
        status: e.status
      });
    }
  });

  myInsurance.forEach(p => {
    const d = new Date(p.dueDate);
    if (d.getMonth() === month && d.getFullYear() === year) {
      currentMonthDues.push({
        title: p.name,
        subtitle: `${p.provider} • Renewal on ${p.dueDate}`,
        amount: p.premium,
        type: 'insurance',
        status: p.status
      });
    }
  });

  const monthsList = language === 'ta' ? MONTHS_TA : MONTHS_EN;
  const daysList = language === 'ta' ? DAYS_TA : DAYS_EN;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t('calendar') || 'Calendar'}</h1>
        <p className="page-subtitle">
          {language === 'ta'
            ? 'தவணை காலங்களை அல்லது பில் கட்டணங்களை தவறவிடாதீர்கள்'
            : 'Never miss an EMI or bill payment'}
        </p>
      </div>

      <div className="grid-2">
        {/* Calendar Grid */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontWeight: 700, color: 'var(--text)', fontSize: 17 }}>
              {monthsList[month]} {year}
            </h3>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={prevMonth} className="btn-outline" style={{ width: 34, height: 34, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiChevronLeft size={16} />
              </button>
              <button onClick={nextMonth} className="btn-outline" style={{ width: 34, height: 34, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiChevronRight size={16} />
              </button>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 8 }}>
            {daysList.map(d => (
              <div key={d} style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: 'var(--text3)', padding: '4px 0' }}>
                {d}
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 6 }}>
            {cells.map((d, i) => {
              if (!d) return <div key={i} />;
              const dueItems = getDueItems(d);
              const isToday = d === 7 && month === 6 && year === 2026;
              const hasDue = dueItems.length > 0;

              return (
                <div key={i} style={{ aspectRatio: '1/1', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: hasDue ? '#fee2e2' : isToday ? 'var(--primary)' : 'var(--surface2)', cursor: 'pointer', position: 'relative', padding: 4, transition: 'transform 0.15s' }}
                  title={dueItems.map(item => `${item.title}: ₹${item.amount}`).join('\n')}>
                  <span style={{ fontSize: 13, fontWeight: hasDue || isToday ? 700 : 500, color: hasDue ? '#991b1b' : isToday ? '#fff' : 'var(--text)' }}>
                    {d}
                  </span>
                  {hasDue && (
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', marginTop: 2 }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Calendar Side Panel */}
        <div className="card">
          <h3 style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 16 }}>
            {language === 'ta' ? `${monthsList[month]} ${year} தவனைகள்` : `Dues for ${monthsList[month]} ${year}`}
          </h3>
          {currentMonthDues.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--text3)', fontSize: 13 }}>
              {language === 'ta' ? 'இந்த மாதத்தில் செலுத்த திட்டமிட்ட தவணைகள் இல்லை.' : 'No payments scheduled for this month.'}
            </div>
          ) : (
            currentMonthDues.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: item.type === 'emi' ? '#fee2e2' : '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                    {item.type === 'emi' ? '📅' : '🛡️'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{item.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)' }}>{item.subtitle}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{item.amount.toLocaleString()}</div>
                  <span className={`badge ${item.status === 'active' ? 'badge-success' : 'badge-warning'}`} style={{ fontSize: 10 }}>
                    {t(item.status) || item.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
