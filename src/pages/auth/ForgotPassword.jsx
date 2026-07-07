import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiMail } from 'react-icons/fi';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();
  const send = (e) => { e.preventDefault(); setSent(true); setTimeout(() => navigate('/otp-verify'), 2000); };
  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#0a0f1e,#1a2563)', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} style={{ width:'100%', maxWidth:420 }}>
        <Link to="/login/customer" style={{ display:'inline-flex', alignItems:'center', gap:8, color:'rgba(255,255,255,0.6)', fontSize:14, marginBottom:32 }}>
          <FiArrowLeft size={16} /> Back
        </Link>
        <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:24, padding:40 }}>
          <h2 style={{ fontSize:22, fontWeight:800, color:'#fff', marginBottom:8 }}>Reset Password</h2>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.45)', marginBottom:28 }}>Enter your email to receive OTP</p>
          {!sent ? (
            <form onSubmit={send}>
              <div style={{ position:'relative', marginBottom:20 }}>
                <FiMail style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.4)' }} />
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="your@email.com"
                  style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1.5px solid rgba(255,255,255,0.1)', borderRadius:12, padding:'12px 12px 12px 42px', fontSize:14, color:'#fff' }} />
              </div>
              <button type="submit" style={{ width:'100%', background:'linear-gradient(135deg,#1a56db,#06b6d4)', color:'#fff', border:'none', borderRadius:12, padding:14, fontWeight:700, fontSize:15, cursor:'pointer' }}>
                Send OTP
              </button>
            </form>
          ) : (
            <div style={{ textAlign:'center', padding:'20px 0' }}>
              <div style={{ fontSize:40, marginBottom:12 }}>✅</div>
              <p style={{ color:'#4ade80', fontWeight:600 }}>OTP Sent! Redirecting...</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
