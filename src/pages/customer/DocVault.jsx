import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiDownload, FiEye, FiTrash2 } from 'react-icons/fi';

const initialDocs = [
  { id:1,name:'PAN Card',type:'Identity',size:'245 KB',date:'2021-06-10',icon:'🪪',status:'verified' },
  { id:2,name:'Aadhaar Card',type:'Identity',size:'312 KB',date:'2021-06-10',icon:'📋',status:'verified' },
  { id:3,name:'Home Loan Agreement',type:'Loan',size:'1.2 MB',date:'2023-02-01',icon:'📄',status:'active' },
  { id:4,name:'Car Loan Agreement',type:'Loan',size:'890 KB',date:'2025-12-05',icon:'📄',status:'active' },
  { id:5,name:'Credit Card Statement - June',type:'Statement',size:'156 KB',date:'2026-07-01',icon:'📊',status:'available' },
  { id:6,name:'Insurance Policy - LIC',type:'Insurance',size:'2.1 MB',date:'2022-10-15',icon:'🛡️',status:'active' },
  { id:7,name:'ITR - FY 2025-26',type:'Tax',size:'445 KB',date:'2026-07-15',icon:'🗂️',status:'filed' },
  { id:8,name:'Salary Slip - June 2026',type:'Income',size:'98 KB',date:'2026-07-01',icon:'💼',status:'available' },
];

export default function DocVault() {
  const [docs, setDocs] = useState(initialDocs);
  const [filter, setFilter] = useState('All');
  const [uploading, setUploading] = useState(false);

  const filteredDocs = filter === 'All' ? docs : docs.filter(d => d.type === filter);

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setDocs([{ id:Date.now(),name:'New Uploaded Document',type:'Identity',size:'100 KB',date:new Date().toISOString().split('T')[0],icon:'📄',status:'available' }, ...docs]);
      setUploading(false);
    }, 1500);
  };

  const handleDelete = (id) => {
    if(window.confirm('Delete this document?')) {
      setDocs(docs.filter(d => d.id !== id));
    }
  };

  return (
    <div>
      <div className="page-header"><h1 className="page-title">Document Vault</h1><p className="page-subtitle">Secure storage for all your important documents</p></div>
      <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20, flexWrap:'wrap', gap:10 }}>
        <div style={{ display:'flex',gap:8, flexWrap:'wrap' }}>
          {['All','Identity','Loan','Statement','Tax'].map(t=>(
            <button key={t} onClick={() => setFilter(t)} className="tab-btn" style={{ background:t===filter?'var(--primary)':'transparent',color:t===filter?'#fff':'var(--text2)' }}>{t}</button>
          ))}
        </div>
        <button className="btn-primary" onClick={handleUpload} disabled={uploading}>
          {uploading ? '⏳ Uploading...' : <><FiUpload size={14}/>Upload Document</>}
        </button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Document</th><th>Type</th><th>Size</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filteredDocs.map(d=>(
                <tr key={d.id}>
                  <td><div style={{ display:'flex',alignItems:'center',gap:10 }}><span style={{ fontSize:20 }}>{d.icon}</span><span style={{ fontWeight:600 }}>{d.name}</span></div></td>
                  <td><span className="badge badge-info">{d.type}</span></td>
                  <td style={{ color:'var(--text3)',fontSize:13 }}>{d.size}</td>
                  <td style={{ color:'var(--text3)',fontSize:13 }}>{d.date}</td>
                  <td><span className={`badge ${d.status==='verified'||d.status==='active'?'badge-success':d.status==='filed'?'badge-purple':'badge-info'}`}>{d.status}</span></td>
                  <td>
                    <div style={{ display:'flex',gap:8 }}>
                      <button onClick={()=>alert(`Viewing ${d.name}`)} style={{ background:'var(--primary-light)',border:'none',borderRadius:8,padding:'6px',cursor:'pointer',color:'var(--primary)' }}><FiEye size={14}/></button>
                      <button onClick={()=>alert(`Downloading ${d.name}`)} style={{ background:'#dcfce7',border:'none',borderRadius:8,padding:'6px',cursor:'pointer',color:'#15803d' }}><FiDownload size={14}/></button>
                      <button onClick={()=>handleDelete(d.id)} style={{ background:'#fee2e2',border:'none',borderRadius:8,padding:'6px',cursor:'pointer',color:'#991b1b' }}><FiTrash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredDocs.length === 0 && (
                <tr><td colSpan="6" style={{ textAlign:'center', padding:'40px 0', color:'var(--text3)' }}>No documents found in this category.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
