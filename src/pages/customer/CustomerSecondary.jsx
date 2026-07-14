import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { useAuth } from '../../context/AuthContext';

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

const ReportRow = ({ report }) => {
  const [downloading, setDownloading] = useState(false);
  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 1500);
  };
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{report}</span>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn-outline" onClick={handleDownload} disabled={downloading} style={{ padding: '5px 12px', fontSize: 12 }}>
          {downloading ? '⏳...' : '📄 PDF'}
        </button>
        <button className="btn-outline" onClick={handleDownload} disabled={downloading} style={{ padding: '5px 12px', fontSize: 12 }}>
          {downloading ? '⏳...' : '📊 Excel'}
        </button>
      </div>
    </div>
  );
};

export const Reports = () => {
  const { t, language } = useAuth();
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      { label: language === 'ta' ? 'வருமானம்' : 'Income', data: [95000, 95000, 100000, 95000, 105000, 100000, 110000], backgroundColor: 'rgba(16,185,129,0.7)', borderRadius: 6 },
      { label: language === 'ta' ? 'செலவு' : 'Expense', data: [55000, 62000, 58000, 67000, 58000, 60000, 67000], backgroundColor: 'rgba(26,86,219,0.7)', borderRadius: 6 }
    ]
  };
  
  const opts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#94a3b8', font: { size: 11 } } } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 11 } } },
      y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8', font: { size: 11 } } }
    }
  };

  const reportsList = language === 'ta' ? [
    'கணக்கு அறிக்கை (Account Statement)',
    'இஎம்ஐ அட்டவணை (EMI Schedule)',
    'கிரெடிட் கார்டு பில் (Credit Card Bill)',
    'வரி சான்றிதழ் (Form 16A)',
    'முதலீட்டு சுருக்கம் (Investment Summary)',
    'ஆண்டு சுருக்க அறிக்கை (Annual Summary Report)'
  ] : [
    'Account Statement',
    'EMI Schedule',
    'Credit Card Bill',
    'Tax Certificate (Form 16A)',
    'Investment Summary',
    'Annual Summary Report'
  ];

  return (
    <Page title={t('reports_and_statements') || 'Reports & Statements'} subtitle={t('download_reports') || 'Download your financial reports'}>
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>
            {t('income_vs_spending') || 'Income vs Expense'}
          </h3>
          <div style={{ height: 220 }}><Bar data={data} options={opts} /></div>
        </div>
        <div className="card">
          <h3 style={{ fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>
            {t('available_reports') || 'Available Reports'}
          </h3>
          {reportsList.map(r => (
            <ReportRow key={r} report={r} />
          ))}
        </div>
      </div>
    </Page>
  );
};

export const Notifications = () => {
  const { t, language } = useAuth();
  const notes = language === 'ta' ? [
    { id: 1, title: 'நாளைக்குள் செலுத்த வேண்டிய இஎம்ஐ', msg: 'உங்கள் வீட்டு கடன் இஎம்ஐ ₹22,500 ஆகஸ்ட் 1 ஆம் தேதி செலுத்த வேண்டும்.', time: '2 மணி நேரம் முன்', type: 'warning', read: false },
    { id: 2, title: 'கிரெடிட் ஸ்கோர் புதுப்பிக்கப்பட்டது', msg: 'உங்கள் ஸ்கோர் 12 புள்ளிகள் உயர்ந்து 782 ஆக உள்ளது. நன்று!', time: '1 நாள் முன்', type: 'success', read: false },
    { id: 3, title: 'புதிய சலுகை', msg: 'அமேசான் வாங்குதல்களுக்கு இந்த மாதம் 10% கேஷ்பேக்.', time: '2 நாட்கள் முன்', type: 'info', read: true },
    { id: 4, title: 'அறிக்கை தயார்', msg: 'உங்களின் ஜூன் மாத கிரெடிட் கார்டு அறிக்கை தயாராக உள்ளது.', time: '5 நாட்கள் முன்', type: 'info', read: true },
    { id: 5, title: 'பாதுகாப்பு எச்சரிக்கை', msg: 'புதிய உள்நுழைவு கண்டறியப்பட்டது (Chrome, சென்னை).', time: '1 வாரம் முன்', type: 'danger', read: true }
  ] : [
    { id: 1, title: 'EMI Due Tomorrow', msg: 'Your Home Loan EMI of ₹22,500 is due on Aug 1st.', time: '2h ago', type: 'warning', read: false },
    { id: 2, title: 'Credit Score Updated', msg: 'Your score improved by 12 points to 782. Keep it up!', time: '1d ago', type: 'success', read: false },
    { id: 3, title: 'New Offer Available', msg: '10% cashback on Amazon purchases this month.', time: '2d ago', type: 'info', read: true },
    { id: 4, title: 'Statement Ready', msg: 'Your June credit card statement is ready.', time: '5d ago', type: 'info', read: true },
    { id: 5, title: 'Security Alert', msg: 'New login detected from Chrome, Chennai.', time: '1w ago', type: 'danger', read: true }
  ];

  return (
    <Page title={t('notifications') || 'Notifications'} subtitle={t('latest_alerts') || 'Your latest alerts and updates'}>
      <div className="card">
        {notes.map(n => (
          <div key={n.id} style={{ display: 'flex', gap: 14, padding: '16px 0', borderBottom: '1px solid var(--border)', opacity: n.read ? 0.6 : 1 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, background: n.type === 'warning' ? '#fef3c7' : n.type === 'success' ? '#dcfce7' : n.type === 'danger' ? '#fee2e2' : '#dbeafe' }}>
              {n.type === 'warning' ? '⚠️' : n.type === 'success' ? '✅' : n.type === 'danger' ? '🔒' : 'ℹ️'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>{n.title}</span>
                <span style={{ fontSize: 11, color: 'var(--text3)' }}>{n.time}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 4, lineHeight: 1.5 }}>{n.msg}</p>
            </div>
            {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#1a56db', flexShrink: 0, marginTop: 4 }} />}
          </div>
        ))}
      </div>
    </Page>
  );
};

export const Profile = () => {
  const { t, language, user } = useAuth();
  
  const fields = language === 'ta' ? [
    ['முழு பெயர்', user?.name || 'அர்ஜுன் குமார்'],
    ['மின்னஞ்சல்', user?.email || 'arjun@bluenest.in'],
    ['தொலைபேசி', '9876543210'],
    ['பிறந்த தேதி', '15 மார்ச் 1990'],
    ['பான் கார்டு', 'ABCPK1234D'],
    ['ஆதார் எண்', '2345 6789 0123'],
    ['முகவரி', '12 அண்ணா சாலை, சென்னை, தமிழ்நாடு 600002']
  ] : [
    ['Full Name', user?.name || 'Arjun Kumar'],
    ['Email', user?.email || 'arjun@bluenest.in'],
    ['Phone', '9876543210'],
    ['Date of Birth', '15 March 1990'],
    ['PAN', 'ABCPK1234D'],
    ['Aadhaar', '2345 6789 0123'],
    ['Address', '12 Anna Salai, Chennai, TN 600002']
  ];

  const securityItems = language === 'ta' ? [
    'கடவுச்சொல்லை மாற்று', 'இரு காரணி அங்கீகாரத்தை இயக்கு', 'உள்நுழைவு செயல்பாடு', 'இணைக்கப்பட்ட சாதனங்கள்', 'தனியுரிமை அமைப்புகள்'
  ] : [
    'Change Password', 'Enable 2-Factor Auth', 'Login Activity', 'Linked Devices', 'Privacy Settings'
  ];

  const kycItems = language === 'ta' ? [
    ['பான் சரிபார்ப்பு', '✅ சரிபார்க்கப்பட்டது'],
    ['ஆதார் சரிபார்ப்பு', '✅ சரிபார்க்கப்பட்டது'],
    ['செல்ஃபி புகைப்படம்', '✅ அங்கீகரிக்கப்பட்டது'],
    ['வங்கி கணக்கு இணைப்பு', '✅ இணைக்கப்பட்டது']
  ] : [
    ['PAN Verification', '✅ Verified'],
    ['Aadhaar Verification', '✅ Verified'],
    ['Selfie', '✅ Approved'],
    ['Bank Account Link', '✅ Linked']
  ];

  return (
    <Page title={t('profile_and_security') || 'Profile & Security'} subtitle={t('manage_personal_info') || 'Manage your personal information and security settings'}>
      <div className="grid-2">
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ width: 80, height: 80, borderRadius: 24, background: 'linear-gradient(135deg,#1a56db,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 28, color: '#fff', margin: '0 auto 12px' }}>
              {(user?.name || 'Arjun Kumar').split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--text)' }}>{user?.name || 'Arjun Kumar'}</div>
            <span className="badge badge-success" style={{ marginTop: 6 }}>{language === 'ta' ? '✅ KYC சரிபார்க்கப்பட்டது' : '✅ KYC Verified'}</span>
          </div>
          {fields.map(([l, v]) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, color: 'var(--text3)' }}>{l}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 14, color: 'var(--text)' }}>{t('security_settings') || 'Security Settings'}</h3>
            {securityItems.map(s => (
              <div key={s} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{s}</span>
                <button className="btn-outline" style={{ padding: '5px 12px', fontSize: 12 }}>{language === 'ta' ? 'நிர்வாகி' : 'Manage'}</button>
              </div>
            ))}
          </div>
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 14, color: 'var(--text)' }}>{t('kyc_status') || 'KYC Status'}</h3>
            {kycItems.map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 13, color: 'var(--text2)' }}>{l}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#10b981' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
};
