import { motion } from 'framer-motion';
import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend, Filler } from 'chart.js';
import banks from '../../data/banks.json';
import { useAuth } from '../../context/AuthContext';
import { FiUsers, FiDollarSign, FiAlertTriangle, FiTrendingUp } from 'react-icons/fi';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend, Filler);

export default function BankDashboard() {
  const { user } = useAuth();
  const bank = banks.find(b=>b.id===user?.bankId) || banks[0];

  const collData = { labels:['Feb','Mar','Apr','May','Jun','Jul'], datasets:[{ label:'EMI Collections (₹L)', data:[28,32,30,35,33,38], borderColor:'#7c3aed', backgroundColor:'rgba(124,58,237,0.08)', fill:true, tension:0.4 }] };
  const opts = { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{x:{grid:{display:false},ticks:{color:'#94a3b8',font:{size:11}}},y:{grid:{color:'rgba(148,163,184,0.1)'},ticks:{color:'#94a3b8',font:{size:11}}}} };

  const kpis = [
    { label:'Total Customers', value:bank.totalCustomers.toLocaleString(), icon:FiUsers, color:'#7c3aed', bg:'#ede9fe' },
    { label:'Active Loans', value:bank.totalLoans, icon:FiDollarSign, color:'#1a56db', bg:'#e8f0fe' },
    { label:'Active EMIs', value:bank.activeEMIs, icon:FiTrendingUp, color:'#10b981', bg:'#dcfce7' },
    { label:'NPA %', value:`${bank.npaPercent}%`, icon:FiAlertTriangle, color:'#ef4444', bg:'#fee2e2' },
  ];

  return (
    <div>
      <div className="page-header"><h1 className="page-title">{bank.name}</h1><p className="page-subtitle">{bank.branch}, {bank.city} • Risk Rating: <strong>{bank.riskRating}</strong></p></div>
      <div className="grid-4" style={{ marginBottom:24 }}>
        {kpis.map((k,i)=>(
          <motion.div key={k.label} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} className="kpi-card">
            <div className="kpi-icon" style={{ background:k.bg, color:k.color }}><k.icon size={20}/></div>
            <div><div className="kpi-value">{k.value}</div><div className="kpi-label">{k.label}</div></div>
          </motion.div>
        ))}
      </div>
      <div className="grid-2">
        <div className="card"><h3 style={{ fontWeight:700,marginBottom:16,color:'var(--text)' }}>EMI Collection Trend</h3><div style={{ height:200 }}><Line data={collData} options={opts}/></div></div>
        <div className="card">
          <h3 style={{ fontWeight:700,marginBottom:16,color:'var(--text)' }}>Quick Stats</h3>
          {[['Total Disbursed',`₹${(bank.totalDisbursed/10000000).toFixed(1)} Cr`],['Avg Loan Size',`₹${(bank.totalDisbursed/bank.totalLoans/100000).toFixed(1)}L`],['Collection Rate',`${(100-bank.npaPercent).toFixed(1)}%`],['Contact',bank.contactEmail],['Phone',bank.phone]].map(([l,v])=>(
            <div key={l} style={{ display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid var(--border)' }}>
              <span style={{ fontSize:13,color:'var(--text3)' }}>{l}</span>
              <span style={{ fontSize:13,fontWeight:600,color:'var(--text)' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
