import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function AIAssistant() {
  const { t, language } = useAuth();
  
  const faqs = [
    {
      q: language === 'ta' ? 'கடனை முன்கூட்டியே அடைப்பது எப்படி?' : 'How to close a loan early?',
      a: language === 'ta' ? '6 இஎம்ஐ தவணைகளுக்குப் பிறகு நீங்கள் எப்போது வேண்டுமானாலும் 2% முன்கூட்டிய கட்டணத்துடன் கடனை செலுத்தலாம்.' : 'You can prepay your loan anytime after 6 EMIs with a 2% foreclosure charge. Visit the Loans section and click "Foreclose".'
    },
    {
      q: language === 'ta' ? 'கிரெடிட் ஸ்கோர் எவ்வாறு கணக்கிடப்படுகிறது?' : 'How is credit score calculated?',
      a: language === 'ta' ? 'உங்கள் கிரெடிட் ஸ்கோர் கட்டண வரலாறு (35%), கிரெடிட் பயன்பாடு (30%), கிரெடிட் வயது (15%) ஆகியவற்றை அடிப்படையாகக் கொண்டது.' : 'Your score is based on payment history (35%), credit utilization (30%), credit age (15%), credit mix (10%), and new inquiries (10%).'
    },
    {
      q: language === 'ta' ? 'கார்டில் செலுத்த வேண்டிய குறைந்தபட்ச தொகை என்ன?' : 'What is the minimum due on credit card?',
      a: language === 'ta' ? 'குறைந்தபட்ச தொகை மொத்த நிலுவையில் 5% அல்லது ₹500 ஆகும். வட்டியைத் தவிர்க்க முழு தொகையையும் செலுத்துங்கள்.' : 'Minimum due is 5% of total outstanding or ₹500 whichever is higher. Pay full to avoid interest.'
    }
  ];

  const suggestions = language === 'ta' ? [
    'எனது கிரெடிட் ஸ்கோரை சரிபார்க்கவும்',
    'எனது அடுத்த இஎம்ஐ எப்போது செலுத்த வேண்டும்?',
    'எனது ஸ்கோரை எவ்வாறு மேம்படுத்துவது?',
    'எனது செலவு சுருக்கத்தைக் காட்டு',
    'எனது செயலில் உள்ள கடன்கள் என்ன?'
  ] : [
    'Check my credit score',
    'When is my next EMI due?',
    'How to improve my score?',
    'Show my spending summary',
    'What are my active loans?'
  ];

  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: language === 'ta'
        ? 'வணக்கம்! நான் உங்கள் புளூநெஸ்ட் ஏஐ நிதி உதவியாளர். இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்? 💙'
        : 'Hello! I\'m your BlueNest AI Financial Assistant. How can I help you today? 💙'
    }
  ]);
  const [input, setInput] = useState('');

  const getResponse = (q) => {
    const lower = q.toLowerCase();
    
    // Tamil translation logic matches
    if (lower.includes('credit score') || lower.includes('கிரெடிட் ஸ்கோர்')) {
      return language === 'ta'
        ? 'உங்கள் தற்போதைய கிரெடிட் ஸ்கோர் 782 (சிறந்தது 🌟). சரியான நேரத்தில் இஎம்ஐ செலுத்தியதால் கடந்த மாதம் 12 புள்ளிகள் உயர்ந்துள்ளது.'
        : 'Your current credit score is 782 (Excellent 🌟). It improved by 12 points last month due to timely EMI payments. Keep it up!';
    }
    if (lower.includes('emi') || lower.includes('கடன்') || lower.includes('loan')) {
      return language === 'ta'
        ? 'உங்களிடம் மொத்தம் ₹41,300/மாதம் மதிப்புள்ள 3 செயலில் உள்ள இஎம்ஐக்கள் உள்ளன. உங்களின் அடுத்த தவணை ₹22,500 ஆகஸ்ட் 1 ஆம் தேதி ஆகும்.'
        : 'You have 3 active EMIs totaling ₹41,300/month. Your next EMI of ₹22,500 is due on Aug 1st for your Home Loan (HDFC).';
    }
    if (lower.includes('spend') || lower.includes('expense') || lower.includes('செலவு')) {
      return language === 'ta'
        ? 'இந்த மாதம் நீங்கள் ₹67,000 செலவு செய்துள்ளீர்கள். விவரம்: இஎம்ஐ 52%, உணவு 20%, ஷாப்பிங் 18%, பில்கள் 10%.'
        : 'This month you\'ve spent ₹67,000. Breakdown: EMI 52%, Food 20%, Shopping 18%, Bills 10%. You\'re within budget! 👍';
    }
    if (lower.includes('balance') || lower.includes('இருப்பு')) {
      return language === 'ta'
        ? 'உங்கள் கணக்கு இருப்பு ₹1,25,430. சேமிப்பு: ₹45,000. மொத்த சொத்துக்கள்: ₹1,70,430.'
        : 'Your account balance is ₹1,25,430. Savings: ₹45,000. Total assets: ₹1,70,430.';
    }
    return language === 'ta'
      ? 'கிரெடிட் ஸ்கோர்கள், இஎம்ஐக்கள், செலவு பகுப்பாய்வு, முதலீடுகள் மற்றும் பலவற்றில் நான் உங்களுக்கு உதவ முடியும். என்ன வேண்டுமானாலும் கேளுங்கள்! 💡'
      : 'I can help you with credit scores, EMIs, spending analysis, investments, and more. Ask me anything about your finances! 💡';
  };

  const send = () => {
    if (!input.trim()) return;
    const newMsgs = [...messages, { role: 'user', text: input }];
    setMessages(newMsgs);
    setInput('');
    setTimeout(() => {
      setMessages(m => [...m, { role: 'bot', text: getResponse(input) }]);
    }, 600);
  };

  const quick = (q) => {
    setMessages(m => [...m, { role: 'user', text: q }]);
    setTimeout(() => setMessages(m => [...m, { role: 'bot', text: getResponse(q) }]), 600);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">{t('ai_financial_assistant') || 'AI Financial Assistant'}</h1>
        <p className="page-subtitle">{t('smart_financial_advice') || 'Smart financial advice powered by AI'}</p>
      </div>

      <div className="grid-2">
        <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: 520 }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', background: 'linear-gradient(135deg,#1a56db,#06b6d4)', color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🤖</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>BlueNest AI</div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>●&nbsp;{language === 'ta' ? 'செயலில் உள்ளார்' : 'Online'}</div>
              </div>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`ai-bubble ${m.role}`}>
                  {m.text}
                </motion.div>
              </div>
            ))}
          </div>
          <div style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder={t('ask_anything') || "Ask me anything..."}
              className="input-field" style={{ flex: 1 }} />
            <button onClick={send} className="btn-primary" style={{ padding: '10px 16px' }}><FiSend size={16} /></button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 14, color: 'var(--text)' }}>{t('quick_questions') || 'Quick Questions'}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {suggestions.map(s => (
                <button key={s} onClick={() => quick(s)}
                  style={{ background: 'var(--primary-light)', border: 'none', borderRadius: 10, padding: '10px 14px', textAlign: 'left', fontSize: 13, color: 'var(--primary)', fontWeight: 600, cursor: 'pointer' }}>
                  💬 {s}
                </button>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 14, color: 'var(--text)' }}>{t('faqs') || 'FAQs'}</h3>
            {faqs.map((f, i) => (
              <details key={i} style={{ marginBottom: 10 }}>
                <summary style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)', cursor: 'pointer', padding: '6px 0' }}>{f.q}</summary>
                <p style={{ fontSize: 12, color: 'var(--text2)', padding: '8px 0', lineHeight: 1.6 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
