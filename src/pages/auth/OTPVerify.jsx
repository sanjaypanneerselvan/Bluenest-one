import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function OTPVerify() {
  const [otp, setOtp] = useState(['','','','','','']);
  const [verified, setVerified] = useState(false);
  const refs = useRef([]);
  const navigate = useNavigate();

  const handleKey = (i, val) => {
    if (isNaN(val)) return;
    const n = [...otp]; n[i] = val;
    setOtp(n);
    if (val && i < 5) refs.current[i+1]?.focus();
  };

  const verify = () => {
    setVerified(true);
    setTimeout(() => navigate('/kyc'), 1500);
  };

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#0a0f1e,#1a2563)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} style={{ width:'100%', maxWidth:400 }}>
        <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:24, padding:40, textAlign:'center' }}>
          <div style={{ fontSize:48, marginBottom:16 }}>📱</div>
          <h2 style={{ fontSize:22, fontWeight:800, color:'#fff', marginBottom:8 }}>OTP Verification</h2>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.45)', marginBottom:32 }}>Enter the 6-digit code sent to your phone</p>

          <div style={{ display:'flex', gap:10, justifyContent:'center', marginBottom:32 }}>
            {otp.map((d, i) => (
              <input key={i} ref={el => refs.current[i] = el} value={d} maxLength={1}
                onChange={e => handleKey(i, e.target.value)}
                onKeyDown={e => { if (e.key==='Backspace' && !otp[i] && i>0) refs.current[i-1]?.focus(); }}
                style={{ width:48, height:52, textAlign:'center', fontSize:22, fontWeight:700, background:'rgba(255,255,255,0.08)', border:'2px solid rgba(255,255,255,0.15)', borderRadius:12, color:'#fff', outline:'none' }}
              />
            ))}
          </div>

          {verified ? (
            <div style={{ color:'#4ade80', fontWeight:700, fontSize:16 }}>✅ Verified! Redirecting...</div>
          ) : (
            <>
              <button onClick={verify}
                style={{ width:'100%', background:'linear-gradient(135deg,#1a56db,#06b6d4)', color:'#fff', border:'none', borderRadius:12, padding:14, fontWeight:700, fontSize:15, cursor:'pointer', marginBottom:16 }}>
                Verify OTP
              </button>
              <button onClick={verify} style={{ background:'none', color:'rgba(255,255,255,0.45)', fontSize:13, cursor:'pointer' }}>
                Use demo OTP: 123456
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
