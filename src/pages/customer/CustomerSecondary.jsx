// Stub pages - all customer secondary pages
import { motion } from 'framer-motion';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend);

const Page = ({ title, subtitle, children }) => (
  <div>
    <div className="page-header"><h1 className="page-title">{title}</h1><p className="page-subtitle">{subtitle}</p></div>
    {children}
  </div>
);

import { useState } from 'react';

const ReportRow = ({ report }) => {
  const [downloading, setDownloading] = useState(false);
  const handleDownload = () => { setDownloading(true); setTimeout(() => setDownloading(false), 1500); };
  return (
    <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0',borderBottom:'1px solid var(--border)' }}>
      <span style={{ fontSize:13,fontWeight:600,color:'var(--text)' }}>{report}</span>
      <div style={{ display:'flex',gap:8 }}>
        <button className="btn-outline" onClick={handleDownload} disabled={downloading} style={{ padding:'5px 12px',fontSize:12 }}>
          {downloading ? '⏳...' : '📄 PDF'}
        </button>
        <button className="btn-outline" onClick={handleDownload} disabled={downloading} style={{ padding:'5px 12px',fontSize:12 }}>
          {downloading ? '⏳...' : '📊 Excel'}
        </button>
      </div>
    </div>
  );
};

export const Reports = () => {
  const data = { labels:['Jan','Feb','Mar','Apr','May','Jun','Jul'], datasets:[{ label:'Income',data:[95000,95000,100000,95000,105000,100000,110000],backgroundColor:'rgba(16,185,129,0.7)',borderRadius:6 },{ label:'Expense',data:[55000,62000,58000,67000,58000,60000,67000],backgroundColor:'rgba(26,86,219,0.7)',borderRadius:6 }] };
  const opts = { responsive:true, maintainAspectRatio:false, plugins:{legend:{labels:{color:'#94a3b8',font:{size:11}}}}, scales:{x:{grid:{display:false},ticks:{color:'#94a3b8',font:{size:11}}},y:{grid:{color:'rgba(148,163,184,0.1)'},ticks:{color:'#94a3b8',font:{size:11}}}} };
  return (
    <Page title="Reports & Statements" subtitle="Download your financial reports">
      <div className="grid-2" style={{ marginBottom:24 }}>
        <div className="card"><h3 style={{ fontWeight:700,marginBottom:16,color:'var(--text)' }}>Income vs Expense</h3><div style={{ height:220 }}><Bar data={data} options={opts}/></div></div>
        <div className="card">
          <h3 style={{ fontWeight:700,marginBottom:16,color:'var(--text)' }}>Available Reports</h3>
          {['Account Statement','EMI Schedule','Credit Card Bill','Tax Certificate (Form 16A)','Investment Summary','Annual Summary Report'].map(r=>(
            <ReportRow key={r} report={r} />
          ))}
        </div>
      </div>
    </Page>
  );
};

export const Notifications = () => {
  const notes = [
    { id:1,title:'EMI Due Tomorrow',msg:'Your Home Loan EMI of ₹22,500 is due on Aug 1st.',time:'2h ago',type:'warning',read:false },
    { id:2,title:'Credit Score Updated',msg:'Your score improved by 12 points to 782. Keep it up!',time:'1d ago',type:'success',read:false },
    { id:3,title:'New Offer Available',msg:'10% cashback on Amazon purchases this month.',time:'2d ago',type:'info',read:true },
    { id:4,title:'Statement Ready',msg:'Your June credit card statement is ready.',time:'5d ago',type:'info',read:true },
    { id:5,title:'Security Alert',msg:'New login detected from Chrome, Chennai.',time:'1w ago',type:'danger',read:true },
  ];
  return (
    <Page title="Notifications" subtitle="Your latest alerts and updates">
      <div className="card">
        {notes.map(n=>(
          <div key={n.id} style={{ display:'flex',gap:14,padding:'16px 0',borderBottom:'1px solid var(--border)',opacity:n.read?0.6:1 }}>
            <div style={{ width:40,height:40,borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0,background:n.type==='warning'?'#fef3c7':n.type==='success'?'#dcfce7':n.type==='danger'?'#fee2e2':'#dbeafe' }}>
              {n.type==='warning'?'⚠️':n.type==='success'?'✅':n.type==='danger'?'🔒':'ℹ️'}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start' }}>
                <span style={{ fontWeight:700,fontSize:13,color:'var(--text)' }}>{n.title}</span>
                <span style={{ fontSize:11,color:'var(--text3)' }}>{n.time}</span>
              </div>
              <p style={{ fontSize:13,color:'var(--text2)',marginTop:4,lineHeight:1.5 }}>{n.msg}</p>
            </div>
            {!n.read && <div style={{ width:8,height:8,borderRadius:'50%',background:'#1a56db',flexShrink:0,marginTop:4 }}/>}
          </div>
        ))}
      </div>
    </Page>
  );
};

export const Profile = () => {
  const fields = [['Full Name','Arjun Kumar'],['Email','arjun@bluenest.in'],['Phone','9876543210'],['Date of Birth','15 March 1990'],['PAN','ABCPK1234D'],['Aadhaar','2345 6789 0123'],['Address','12 Anna Salai, Chennai, TN 600002']];
  return (
    <Page title="Profile & Security" subtitle="Manage your personal information and security settings">
      <div className="grid-2">
        <div className="card">
          <div style={{ textAlign:'center',marginBottom:24 }}>
            <div style={{ width:80,height:80,borderRadius:24,background:'linear-gradient(135deg,#1a56db,#06b6d4)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,fontSize:28,color:'#fff',margin:'0 auto 12px' }}>AK</div>
            <div style={{ fontWeight:800,fontSize:18,color:'var(--text)' }}>Arjun Kumar</div>
            <span className="badge badge-success" style={{ marginTop:6 }}>✅ KYC Verified</span>
          </div>
          {fields.map(([l,v])=>(
            <div key={l} style={{ display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid var(--border)' }}>
              <span style={{ fontSize:13,color:'var(--text3)' }}>{l}</span>
              <span style={{ fontSize:13,fontWeight:600,color:'var(--text)' }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ display:'flex',flexDirection:'column',gap:16 }}>
          <div className="card">
            <h3 style={{ fontWeight:700,marginBottom:14,color:'var(--text)' }}>Security Settings</h3>
            {['Change Password','Enable 2-Factor Auth','Login Activity','Linked Devices','Privacy Settings'].map(s=>(
              <div key={s} style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0',borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:13,fontWeight:600,color:'var(--text)' }}>{s}</span>
                <button className="btn-outline" style={{ padding:'5px 12px',fontSize:12 }}>Manage</button>
              </div>
            ))}
          </div>
          <div className="card">
            <h3 style={{ fontWeight:700,marginBottom:14,color:'var(--text)' }}>KYC Status</h3>
            {[['PAN Verification','✅ Verified'],['Aadhaar Verification','✅ Verified'],['Selfie','✅ Approved'],['Bank Account Link','✅ Linked']].map(([l,v])=>(
              <div key={l} style={{ display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:13,color:'var(--text2)' }}>{l}</span>
                <span style={{ fontSize:13,fontWeight:600,color:'#10b981' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
};
