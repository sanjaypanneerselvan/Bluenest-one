import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMessageSquare } from 'react-icons/fi';

const faqs = [
  { q: 'How to close a loan early?', a: 'You can prepay your loan anytime after 6 EMIs with a 2% foreclosure charge. Visit the Loans section and click "Foreclose".' },
  { q: 'How is credit score calculated?', a: 'Your score is based on payment history (35%), credit utilization (30%), credit age (15%), credit mix (10%), and new inquiries (10%).' },
  { q: 'What is the minimum due on credit card?', a: 'Minimum due is 5% of total outstanding or ₹500 whichever is higher. Pay full to avoid interest.' },
  { q: 'How to increase credit limit?', a: 'After 6 months of good payment history, you can request a limit increase from the Cards section.' },
  { q: 'How to download statements?', a: 'Go to Reports section, select date range, and download PDF or Excel statements.' },
];

const suggestions = ['Check my credit score', 'When is my next EMI due?', 'How to improve my score?', 'Show my spending summary', 'What are my active loans?'];

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { role:'bot', text:'Hello! I\'m your BlueNest AI Financial Assistant. How can I help you today? 💙' }
  ]);
  const [input, setInput] = useState('');

  const getResponse = (q) => {
    const lower = q.toLowerCase();
    if (lower.includes('credit score')) return 'Your current credit score is 782 (Excellent 🌟). It improved by 12 points last month due to timely EMI payments. Keep it up!';
    if (lower.includes('emi') || lower.includes('loan')) return 'You have 3 active EMIs totaling ₹41,300/month. Your next EMI of ₹22,500 is due on Aug 1st for your Home Loan (HDFC).';
    if (lower.includes('spend') || lower.includes('expense')) return 'This month you\'ve spent ₹67,000. Breakdown: EMI 52%, Food 20%, Shopping 18%, Bills 10%. You\'re within budget! 👍';
    if (lower.includes('balance')) return 'Your account balance is ₹1,25,430. Savings: ₹45,000. Total assets: ₹1,70,430.';
    if (lower.includes('invest')) return 'Based on your income and risk profile, I recommend: 40% Mutual Funds, 30% FD, 20% Index Funds, 10% Gold. Want details?';
    if (lower.includes('loan') && lower.includes('close')) return 'You can foreclose your Car Loan after paying 8 EMIs. Current outstanding: ₹7.2L. Foreclosure fee: ₹14,400 (2%). Save ₹38,000 in interest!';
    return 'I can help you with credit scores, EMIs, spending analysis, investments, and more. Ask me anything about your finances! 💡';
  };

  const send = () => {
    if (!input.trim()) return;
    const newMsgs = [...messages, { role:'user', text:input }];
    setMessages(newMsgs);
    setInput('');
    setTimeout(() => {
      setMessages(m => [...m, { role:'bot', text:getResponse(input) }]);
    }, 600);
  };

  const quick = (q) => {
    setMessages(m => [...m, { role:'user', text:q }]);
    setTimeout(() => setMessages(m => [...m, { role:'bot', text:getResponse(q) }]), 600);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">AI Financial Assistant</h1>
        <p className="page-subtitle">Smart financial advice powered by AI</p>
      </div>

      <div className="grid-2">
        {/* Chat */}
        <div className="card" style={{ padding:0, overflow:'hidden', display:'flex', flexDirection:'column', height:520 }}>
          <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)', background:'linear-gradient(135deg,#1a56db,#06b6d4)', color:'#fff' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:36, height:36, borderRadius:12, background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center' }}>🤖</div>
              <div><div style={{ fontWeight:700, fontSize:14 }}>BlueNest AI</div><div style={{ fontSize:11, opacity:0.8 }}>●&nbsp;Online</div></div>
            </div>
          </div>
          <div style={{ flex:1, overflowY:'auto', padding:16, display:'flex', flexDirection:'column', gap:12 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display:'flex', justifyContent: m.role==='user'?'flex-end':'flex-start' }}>
                <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} className={`ai-bubble ${m.role}`}>
                  {m.text}
                </motion.div>
              </div>
            ))}
          </div>
          <div style={{ padding:12, borderTop:'1px solid var(--border)', display:'flex', gap:8 }}>
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Ask me anything..."
              className="input-field" style={{ flex:1 }}/>
            <button onClick={send} className="btn-primary" style={{ padding:'10px 16px' }}><FiSend size={16}/></button>
          </div>
        </div>

        {/* FAQs + Quick */}
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div className="card">
            <h3 style={{ fontWeight:700, marginBottom:14, color:'var(--text)' }}>Quick Questions</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {suggestions.map(s => (
                <button key={s} onClick={()=>quick(s)}
                  style={{ background:'var(--primary-light)', border:'none', borderRadius:10, padding:'10px 14px', textAlign:'left', fontSize:13, color:'var(--primary)', fontWeight:600, cursor:'pointer' }}>
                  💬 {s}
                </button>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 style={{ fontWeight:700, marginBottom:14, color:'var(--text)' }}>FAQs</h3>
            {faqs.slice(0,3).map((f,i) => (
              <details key={i} style={{ marginBottom:10 }}>
                <summary style={{ fontWeight:600, fontSize:13, color:'var(--text)', cursor:'pointer', padding:'6px 0' }}>{f.q}</summary>
                <p style={{ fontSize:12, color:'var(--text2)', padding:'8px 0', lineHeight:1.6 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
