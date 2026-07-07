import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiPhone, FiLock, FiArrowLeft, FiCheck } from 'react-icons/fi';

const steps = ['Basic Info','Contact','Password','KYC'];

export default function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name:'', email:'', phone:'', password:'', confirm:'' });
  const upd = (k,v) => setForm(f=>({...f,[k]:v}));

  const next = () => {
    if (step < steps.length - 1) setStep(s => s+1);
    else navigate('/otp-verify');
  };

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#0a0f1e,#1a2563)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} style={{ width:'100%', maxWidth:480 }}>
        <Link to="/login/customer" style={{ display:'inline-flex', alignItems:'center', gap:8, color:'rgba(255,255,255,0.6)', fontSize:14, marginBottom:32 }}>
          <FiArrowLeft size={16} /> Back to Login
        </Link>

        {/* Progress */}
        <div style={{ display:'flex', gap:8, marginBottom:32 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ flex:1 }}>
              <div style={{ height:4, borderRadius:999, background: i <= step ? '#1a56db' : 'rgba(255,255,255,0.1)', transition:'background 0.3s' }} />
              <p style={{ fontSize:11, color: i===step ? '#60a5fa' : 'rgba(255,255,255,0.3)', marginTop:6, fontWeight:600 }}>{s}</p>
            </div>
          ))}
        </div>

        <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:24, padding:40 }}>
          <h2 style={{ fontSize:22, fontWeight:800, color:'#fff', marginBottom:6 }}>
            {step===0?'Create Account':step===1?'Contact Details':step===2?'Set Password':'KYC Verification'}
          </h2>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.45)', marginBottom:28 }}>Step {step+1} of {steps.length}</p>

          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {step===0 && (
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.7)', display:'block', marginBottom:8 }}>Full Name</label>
                <div style={{ position:'relative' }}>
                  <FiUser style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.4)' }} />
                  <input value={form.name} onChange={e=>upd('name',e.target.value)} placeholder="Arjun Kumar"
                    style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1.5px solid rgba(255,255,255,0.1)', borderRadius:12, padding:'12px 12px 12px 42px', fontSize:14, color:'#fff' }} />
                </div>
              </div>
            )}
            {step===1 && (<>
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.7)', display:'block', marginBottom:8 }}>Email</label>
                <div style={{ position:'relative' }}>
                  <FiMail style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.4)' }} />
                  <input type="email" value={form.email} onChange={e=>upd('email',e.target.value)} placeholder="you@email.com"
                    style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1.5px solid rgba(255,255,255,0.1)', borderRadius:12, padding:'12px 12px 12px 42px', fontSize:14, color:'#fff' }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.7)', display:'block', marginBottom:8 }}>Phone Number</label>
                <div style={{ position:'relative' }}>
                  <FiPhone style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.4)' }} />
                  <input value={form.phone} onChange={e=>upd('phone',e.target.value)} placeholder="9876543210"
                    style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1.5px solid rgba(255,255,255,0.1)', borderRadius:12, padding:'12px 12px 12px 42px', fontSize:14, color:'#fff' }} />
                </div>
              </div>
            </>)}
            {step===2 && (<>
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.7)', display:'block', marginBottom:8 }}>Password</label>
                <div style={{ position:'relative' }}>
                  <FiLock style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.4)' }} />
                  <input type="password" value={form.password} onChange={e=>upd('password',e.target.value)} placeholder="Min 8 characters"
                    style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1.5px solid rgba(255,255,255,0.1)', borderRadius:12, padding:'12px 12px 12px 42px', fontSize:14, color:'#fff' }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.7)', display:'block', marginBottom:8 }}>Confirm Password</label>
                <div style={{ position:'relative' }}>
                  <FiLock style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.4)' }} />
                  <input type="password" value={form.confirm} onChange={e=>upd('confirm',e.target.value)} placeholder="Re-enter password"
                    style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1.5px solid rgba(255,255,255,0.1)', borderRadius:12, padding:'12px 12px 12px 42px', fontSize:14, color:'#fff' }} />
                </div>
              </div>
            </>)}
            {step===3 && (
              <div style={{ textAlign:'center', padding:'20px 0' }}>
                <div style={{ width:64, height:64, borderRadius:20, background:'linear-gradient(135deg,#1a56db,#06b6d4)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                  <FiCheck size={28} color="#fff" />
                </div>
                <p style={{ color:'rgba(255,255,255,0.7)', fontSize:14, lineHeight:1.7 }}>
                  Click Continue to complete PAN & Aadhaar KYC verification. You'll be guided through the secure verification process.
                </p>
              </div>
            )}
          </div>

          <button onClick={next}
            style={{ width:'100%', marginTop:28, background:'linear-gradient(135deg,#1a56db,#06b6d4)', color:'#fff', border:'none', borderRadius:12, padding:14, fontSize:15, fontWeight:700, cursor:'pointer' }}>
            {step === steps.length - 1 ? 'Continue to KYC →' : 'Continue →'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
