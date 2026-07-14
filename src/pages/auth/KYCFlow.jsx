import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiUpload } from 'react-icons/fi';

const steps = [
  { id:'pan', label:'PAN Verification', desc:'Enter your PAN card number', field:'PAN Number', placeholder:'ABCDE1234F' },
  { id:'aadhaar', label:'Aadhaar Verification', desc:'Enter your 12-digit Aadhaar', field:'Aadhaar Number', placeholder:'XXXX XXXX XXXX' },
  { id:'selfie', label:'Selfie Upload', desc:'Upload a clear photo of yourself', field:null, placeholder:null },
  { id:'complete', label:'KYC Complete!', desc:'Your identity has been verified', field:null, placeholder:null },
];

export default function KYCFlow() {
  const [step, setStep] = useState(0);
  const [val, setVal] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const cur = steps[step];

  const next = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    if (step < steps.length - 1) { setStep(s=>s+1); setVal(''); }
    else navigate('/login/customer');
  };

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#0a0f1e,#1a2563)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} style={{ width:'100%', maxWidth:440 }}>
        {/* Steps */}
        <div style={{ display:'flex', gap:6, marginBottom:32 }}>
          {steps.map((s, i) => (
            <div key={s.id} style={{ flex:1, height:4, borderRadius:999, background: i<=step?'#1a56db':'rgba(255,255,255,0.1)', transition:'background 0.3s' }} />
          ))}
        </div>

        <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:24, padding:40 }}>
          <motion.div key={step} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }}>
            {step < 3 ? (
              <>
                <div style={{ fontSize:36, marginBottom:16 }}>
                  {step===0?'🪪':step===1?'📋':'🤳'}
                </div>
                <h2 style={{ fontSize:22, fontWeight:800, color:'#fff', marginBottom:6 }}>{cur.label}</h2>
                <p style={{ fontSize:13, color:'rgba(255,255,255,0.45)', marginBottom:28 }}>{cur.desc}</p>

                {cur.field && (
                  <div style={{ marginBottom:20 }}>
                    <label style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.7)', display:'block', marginBottom:8 }}>{cur.field}</label>
                    <input value={val} onChange={e=>setVal(e.target.value)} placeholder={cur.placeholder}
                      style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1.5px solid rgba(255,255,255,0.1)', borderRadius:12, padding:'12px 16px', fontSize:14, color:'#fff' }} />
                    {val.length > 3 && (
                      <div style={{ marginTop:8, display:'flex', alignItems:'center', gap:6, color:'#4ade80', fontSize:12 }}>
                        <FiCheck size={14} /> Verified ✓
                      </div>
                    )}
                  </div>
                )}

                {step === 2 && (
                  <div style={{ border:'2px dashed rgba(255,255,255,0.2)', borderRadius:16, padding:32, textAlign:'center', marginBottom:20, cursor:'pointer' }}>
                    <FiUpload size={32} color="rgba(255,255,255,0.4)" style={{ margin:'0 auto 12px', display:'block' }} />
                    <p style={{ color:'rgba(255,255,255,0.45)', fontSize:14 }}>Click to upload or drag & drop</p>
                    <p style={{ color:'rgba(255,255,255,0.25)', fontSize:12, marginTop:4 }}>JPG, PNG up to 5MB</p>
                  </div>
                )}
              </>
            ) : (
              <div style={{ textAlign:'center', padding:'20px 0' }}>
                <motion.div initial={{ scale:0 }} animate={{ scale:1 }} transition={{ type:'spring', duration:0.6 }}
                  style={{ width:80, height:80, borderRadius:24, background:'linear-gradient(135deg,#10b981,#06b6d4)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 24px' }}>
                  <FiCheck size={36} color="#fff" />
                </motion.div>
                <h2 style={{ fontSize:24, fontWeight:800, color:'#fff', marginBottom:8 }}>KYC Verified!</h2>
                <p style={{ fontSize:14, color:'rgba(255,255,255,0.5)', marginBottom:28 }}>Your account is now fully verified and ready to use.</p>
              </div>
            )}

            <button onClick={next} disabled={loading}
              style={{ width:'100%', background:'linear-gradient(135deg,#1a56db,#06b6d4)', color:'#fff', border:'none', borderRadius:12, padding:14, fontWeight:700, fontSize:15, cursor:loading?'wait':'pointer', opacity:loading?0.7:1 }}>
              {loading ? 'Verifying...' : step===3 ? 'Go to Login →' : 'Verify & Continue →'}
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
