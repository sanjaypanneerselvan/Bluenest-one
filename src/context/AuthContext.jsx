import { createContext, useContext, useState, useEffect } from 'react';
import { users } from '../data/users';
import customersData from '../data/customers.json';
import creditCardsData from '../data/creditCards.json';
import emisData from '../data/emis.json';
import transactionsData from '../data/transactions.json';

const AuthContext = createContext(null);

const translations = {
  en: {
    dashboard: "Dashboard",
    loans: "Loans",
    credit_cards: "Credit Cards",
    emi_manager: "EMI Manager",
    transactions: "Transactions",
    bill_pay: "Bill Pay",
    wallet: "Wallet",
    rewards: "Rewards",
    credit_score: "Credit Score",
    ai_assistant: "AI Assistant",
    calendar: "Calendar",
    expenses: "Expenses",
    savings_goals: "Savings Goals",
    investments: "Investments",
    insurance: "Insurance",
    doc_vault: "Doc Vault",
    emi_calculator: "EMI Calculator",
    net_worth: "Net Worth",
    payments: "Payments",
    reports: "Reports",
    notifications: "Notifications",
    profile: "Profile",
    logout: "Logout",
    welcome: "Welcome back",
    account_balance: "Account Balance",
    total_emi_month: "Total EMI/Month",
    active_loans: "Active Loans",
    savings_balance: "Savings Balance",
    income_vs_spending: "Income vs Spending",
    spending_by_category: "Spending by Category",
    upcoming_emis: "Upcoming EMIs",
    recent_transactions: "Recent Transactions",
    my_cards: "My Cards",
    monthly_income_vs_expense: "Monthly Income vs Expense",
    add_new_card: "Add New Card",
    pay_now: "Pay Now",
    amount_due: "Amount Due",
    due_date: "Due Date",
    paid_successfully: "Paid Successfully",
    total_monthly_emi: "Total Monthly EMI",
    total_outstanding: "Total Outstanding Loan",
    all_emis: "All EMIs",
    next_due: "Next Due",
    status: "Status",
    add_goal: "Add Goal",
    add_policy: "Add Policy",
    savings_targets: "Savings Targets & Milestones",
    insurance_policies: "All your insurance policies in one place",
    wallet_balance: "Wallet Balance",
    wallet_stats: "Wallet Stats",
    add_money: "Add Money",
    send: "Send",
    withdraw: "Withdraw",
    choose_payment: "Choose Payment Method",
    select_payment_src: "Select a payment source to complete the transaction.",
    confirm_payment: "Confirm Payment",
    wallet_bal_label: "Wallet Balance (₹{balance})",
    primary_ac_label: "Primary Bank Account (₹{balance})",
    card_label: "{bank} - {name} (*{last4})",
    cancel: "Cancel",
    processing: "Processing...",
    add_card_title: "Link New Credit Card",
    bank_name: "Bank Name",
    card_name: "Card Name (e.g. Platinum, Gold)",
    card_number: "Card Number",
    card_type: "Card Type",
    credit_limit: "Credit Limit (₹)",
    add_button: "Add Card",
    month: "Month",
    wallet_recent_txns: "Recent Wallet Transactions",
    amount: "Amount",
    description: "Description",
    recipient: "Recipient Name",
    upi_id: "UPI ID / Phone Number",
    source: "Source",
    history: "Payment History",
    history_desc: "View previously paid EMI transactions",
    category: "Category",
    date: "Date",
    add_goal_title: "Add Savings Goal",
    goal_name: "Goal Name",
    target_amount: "Target Amount (₹)",
    saved_amount: "Initially Saved Amount (₹)",
    deadline_date: "Deadline (e.g. Dec 2026)",
    color: "Theme Color",
    icon: "Icon Emoji",
    add_policy_title: "Add Insurance Policy",
    policy_name: "Policy Name",
    provider: "Provider (e.g. LIC, Star Health)",
    annual_premium: "Annual Premium (₹)",
    coverage: "Coverage Amount or Type",
    due_date_label: "Next Due / Renewal Date",
    success_msg: "Action Completed Successfully!",
    loan_amount: "Loan Amount",
    interest_rate: "Interest Rate (% p.a.)",
    loan_tenure: "Loan Tenure (months)",
    loan_details: "Loan Details",
    emi_breakdown: "EMI Breakdown",
    monthly_emi: "Monthly EMI",
    principal_amount: "Principal Amount",
    total_interest: "Total Interest",
    total_payment: "Total Payment",
    interest: "Interest",
    ai_financial_assistant: "AI Financial Assistant",
    smart_financial_advice: "Smart financial advice powered by AI",
    ask_anything: "Ask me anything...",
    quick_questions: "Quick Questions",
    expense_tracker: "Expense Tracker",
    monitor_and_control_spending: "Monitor and control your spending",
    monthly_expenses: "Monthly Expenses",
    this_month: "This Month",
    investment_portfolio: "Investment Portfolio",
    track_your_investments: "Track your investments and returns",
    total_invested: "Total Invested",
    current_value: "Current Value",
    total_gains: "Total Gains",
    returns: "Returns",
    risk: "Risk Profile",
    reports_and_statements: "Reports & Statements",
    download_reports: "Download your financial reports",
    available_reports: "Available Reports",
    latest_alerts: "Your latest alerts and updates",
    profile_and_security: "Profile & Security",
    manage_personal_info: "Manage your personal information and security settings",
    security_settings: "Security Settings",
    kyc_status: "KYC Status",
    all: "All",
    active: "Active",
    overdue: "Overdue",
    email_address: "Email Address",
    enter_email: "Enter your email",
    password_label: "Password",
    enter_password: "Enter your password",
    sign_in: "Sign In",
    signing_in: "Signing In...",
    select_demo_user: "Select a Demo User",
    demo_credentials: "Demo Credentials",
    create_account: "Create account",
    forgot_password_q: "Forgot password?",
    back_to_home: "Back to Home",
    invalid_credentials: "Invalid credentials. Click a demo user below to auto-fill."
  },
  ta: {
    dashboard: "டாஷ்போர்டு",
    loans: "கடன்கள்",
    credit_cards: "கிரெடிட் கார்டுகள்",
    emi_manager: "இஎம்ஐ மேலாளர்",
    transactions: "பரிவர்த்தனைகள்",
    bill_pay: "பில் கட்டணம்",
    wallet: "வாலெட்",
    rewards: "விருதுகள்",
    credit_score: "கிரெடிட் ஸ்கோர்",
    ai_assistant: "ஏஐ உதவியாளர்",
    calendar: "நாட்காட்டி",
    expenses: "செலவுகள்",
    savings_goals: "சேமைப்பு இலக்குகள்",
    investments: "முதலீடுகள்",
    insurance: "காப்பீடு",
    doc_vault: "ஆவண காப்பகம்",
    emi_calculator: "இஎம்ஐ கால்குலேட்டர்",
    net_worth: "நிகர மதிப்பு",
    payments: "பணம் செலுத்துதல்",
    reports: "அறிக்கைகள்",
    notifications: "அறிவிப்புகள்",
    profile: "சுயவிவரம்",
    logout: "வெளியேறு",
    welcome: "மீண்டும் வருக",
    account_balance: "கணக்கு இருப்பு",
    total_emi_month: "மொத்த இஎம்ஐ/மாதம்",
    active_loans: "செயலில் உள்ள கடன்கள்",
    savings_balance: "சேமிப்பு இருப்பு",
    income_vs_spending: "வருமானம் மற்றும் செலவு",
    spending_by_category: "வகை வாரியான செலவுகள்",
    upcoming_emis: "வரவிருக்கும் இஎம்ஐக்கள்",
    recent_transactions: "சமீபத்திய பரிவர்த்தனைகள்",
    my_cards: "எனது கார்டுகள்",
    monthly_income_vs_expense: "மாதாந்திர வருமானம் மற்றும் செலவு",
    add_new_card: "புதிய கார்டு சேர்க்கவும்",
    pay_now: "இப்போது செலுத்தவும்",
    amount_due: "செலுத்த வேண்டிய தொகை",
    due_date: "தவணை தேதி",
    paid_successfully: "வெற்றிகரமாக செலுத்தப்பட்டது",
    total_monthly_emi: "மொத்த மாதாந்திர இஎம்ஐ",
    total_outstanding: "மொத்த நிலுவை",
    all_emis: "அனைத்து இஎம்ஐக்கள்",
    next_due: "அடுத்த தவணை",
    status: "நிலை",
    add_goal: "இலக்கைச் சேர்",
    add_policy: "காப்பீட்டு கொள்கையைச் சேர்",
    savings_targets: "சேமிப்பு இலக்குகள் & மைல்கற்கள்",
    insurance_policies: "காப்பீட்டு விவரங்கள் அனைத்தும் ஒரே இடத்தில்",
    wallet_balance: "வாலெட் இருப்பு",
    wallet_stats: "வாலெட் புள்ளிவிவரங்கள்",
    add_money: "பணம் சேர்க்கவும்",
    send: "அனுப்புக",
    withdraw: "திரும்பப் பெறவும்",
    choose_payment: "பணம் செலுத்தும் முறை",
    select_payment_src: "பரிவர்த்தனையை முடிக்க தேவையான செலுத்தும் வகையைத் தேர்ந்தெடுக்கவும்.",
    confirm_payment: "செலுத்துவதை உறுதி செய்க",
    wallet_bal_label: "வாலெட் இருப்பு (₹{balance})",
    primary_ac_label: "முதன்மை கணக்கு இருப்பு (₹{balance})",
    card_label: "{bank} - {name} (*{last4})",
    cancel: "ரத்து செய்",
    processing: "செயலாக்கப்படுகிறது...",
    add_card_title: "புதிய கிரெடிட் கார்டு இணைக்கவும்",
    bank_name: "வங்கியின் பெயர்",
    card_name: "கார்டின் பெயர் (எ.கா. பிளாட்டினம், தங்கம்)",
    card_number: "கார்டு எண்",
    card_type: "கார்டு வகை",
    credit_limit: "கிரெடிட் வரம்பு (₹)",
    add_button: "கார்டு சேர்க்கவும்",
    month: "மாதம்",
    wallet_recent_txns: "சமீபத்திய வாலெட் பரிவர்த்தனைகள்",
    amount: "தொகை",
    description: "விவரம்",
    recipient: "பெறுபவர் பெயர்",
    upi_id: " UPI முகவரி / தொலைபேசி",
    source: "ஆதாரம்",
    history: "செலுத்தப்பட்ட வரலாறு",
    history_desc: "முன்பு செலுத்தப்பட்ட இஎம்ஐ தவணை விவரங்கள்",
    category: "வகை",
    date: "தேதி",
    add_goal_title: "சேமிப்பு இலக்கைச் சேர்க்கவும்",
    goal_name: "இலக்கின் பெயர்",
    target_amount: "இலக்கு தொகை (₹)",
    saved_amount: "துவக்க சேமிப்பு தொகை (₹)",
    deadline_date: "இலக்கு காலம் (எ.கா. டிச 2026)",
    color: "வண்ண தீம்",
    icon: "சின்னம் (Emoji)",
    add_policy_title: "புதிய காப்பீட்டைச் சேர்க்கவும்",
    policy_name: "காப்பீட்டு பெயர்",
    provider: "வழங்குநர் (எ.கா. LIC, ஸ்டார் ஹெல்த்)",
    annual_premium: "வருடாந்திர பிரீமியம் (₹)",
    coverage: "காப்பீட்டு வரம்பு தொகை",
    due_date_label: "அடுத்த புதுப்பித்தல் தேதி",
    success_msg: "வெற்றிகரமாக முடிக்கப்பட்டது!",
    loan_amount: "கடன் தொகை",
    interest_rate: "வட்டி விகிதம் (% p.a.)",
    loan_tenure: "கடன் காலம் (மாதங்கள்)",
    loan_details: "கடன் விவரங்கள்",
    emi_breakdown: "இஎம்ஐ பகுப்பாய்வு",
    monthly_emi: "மாதாந்திர இஎம்ஐ",
    principal_amount: "அசல் தொகை",
    total_interest: "மொத்த வட்டி",
    total_payment: "மொத்த செலுத்தப்பட்ட தொகை",
    interest: "வட்டி",
    ai_financial_assistant: "ஏஐ நிதி உதவியாளர்",
    smart_financial_advice: "ஏஐ-ஆல் இயக்கப்படும் நிதி ஆலோசனை",
    ask_anything: "ஏதேனும் கேளுங்கள்...",
    quick_questions: "விரைவான கேள்விகள்",
    expense_tracker: "செலவு கண்காணிப்பு",
    monitor_and_control_spending: "உங்கள் செலவைக் கண்காணித்து கட்டுப்படுத்துங்கள்",
    monthly_expenses: "மாதாந்திர செலவுகள்",
    this_month: "இந்த மாதம்",
    investment_portfolio: "முதலீட்டு தொகுப்பு",
    track_your_investments: "முதலீடுகள் மற்றும் வருவாயை கண்காணியுங்கள்",
    total_invested: "மொத்த முதலீடு",
    current_value: "தற்போதைய மதிப்பு",
    total_gains: "மொத்த லாபம்",
    returns: "வருவாய்",
    risk: "ஆபத்து விவரம்",
    reports_and_statements: "அறிக்கைகள் & அறிக்கைகள்",
    download_reports: "நிதி அறிக்கைகளைப் பதிவிறக்கவும்",
    available_reports: "கிடைக்கும் அறிக்கைகள்",
    latest_alerts: "சமீபத்திய அறிவிப்புகள் மற்றும் புதுப்பிப்புகள்",
    profile_and_security: "சுயவிவரம் & பாதுகாப்பு",
    manage_personal_info: "தனிப்பட்ட விவரங்கள் & பாதுகாப்பு அமைப்புகளை நிர்வகிக்கவும்",
    security_settings: "பாதுகாப்பு அமைப்புகள்",
    kyc_status: "KYC நிலை",
    all: "அனைத்தும்",
    active: "செயலில் உள்ளவை",
    overdue: "நிலுவையில் உள்ளவை",
    email_address: "மின்னஞ்சல் முகவரி",
    enter_email: "மின்னஞ்சலை உள்ளிடவும்",
    password_label: "கடவுச்சொல்",
    enter_password: "கடவுச்சொல்லை உள்ளிடவும்",
    sign_in: "உள்நுழைக",
    signing_in: "உள்நுழைகிறது...",
    select_demo_user: "டெமோ பயனரைத் தேர்ந்தெடுக்கவும்",
    demo_credentials: "டெமோ சான்றுகள்",
    create_account: "கணக்கை உருவாக்கு",
    forgot_password_q: "கடவுச்சொல் மறந்ததா?",
    back_to_home: "முகப்புக்குச் செல்க",
    invalid_credentials: "தவறான மின்னஞ்சல்/கடவுச்சொல். டெமோ சான்றைக் கிளிக் செய்யவும்."
  }
};

const defaultGoals = [
  { id: 1, name: 'Emergency Fund', target: 300000, saved: 185000, color: '#10b981', icon: '🛡️', deadline: 'Dec 2026' },
  { id: 2, name: 'Europe Vacation', target: 200000, saved: 45000, color: '#8b5cf6', icon: '✈️', deadline: 'Mar 2027' },
  { id: 3, name: 'New MacBook', target: 150000, saved: 92000, color: '#1a56db', icon: '💻', deadline: 'Sep 2026' },
  { id: 4, name: 'Wedding Fund', target: 1000000, saved: 120000, color: '#f59e0b', icon: '💍', deadline: 'Jun 2028' },
];

const defaultPolicies = [
  { id: 1, name: 'Life Insurance', provider: 'LIC', premium: 12000, coverage: '₹1 Crore', dueDate: '2026-10-15', status: 'active', icon: '🛡️', color: '#10b981' },
  { id: 2, name: 'Health Insurance', provider: 'Star Health', premium: 18000, coverage: '₹5 Lakh Family', dueDate: '2026-12-20', status: 'active', icon: '🏥', color: '#1a56db' },
  { id: 3, name: 'Car Insurance', provider: 'ICICI Lombard', premium: 8500, coverage: 'Comprehensive', dueDate: '2026-09-08', status: 'active', icon: '🚗', color: '#8b5cf6' },
  { id: 4, name: 'Home Insurance', provider: 'HDFC Ergo', premium: 4500, coverage: '₹50 Lakh', dueDate: '2027-01-15', status: 'active', icon: '🏠', color: '#f59e0b' },
];

const defaultWalletTxns = [
  { id: 1, desc: 'Added via UPI', amount: 5000, type: 'credit', date: '2026-07-05', month: 'July', icon: '⬆️' },
  { id: 2, desc: 'Swiggy Payment', amount: 450, type: 'debit', date: '2026-07-04', month: 'July', icon: '🍔' },
  { id: 3, desc: 'Petrol', amount: 1200, type: 'debit', date: '2026-07-03', month: 'July', icon: '⛽' },
  { id: 4, desc: 'Received from Rajan', amount: 2000, type: 'credit', date: '2026-07-02', month: 'July', icon: '👤' },
  { id: 5, desc: 'Amazon Pay', amount: 799, type: 'debit', date: '2026-07-01', month: 'July', icon: '🛒' },
  { id: 6, desc: 'Office Cafeteria', amount: 250, type: 'debit', date: '2026-06-18', month: 'June', icon: '🍲' },
  { id: 7, desc: 'Salary Premium', amount: 8000, type: 'credit', date: '2026-06-01', month: 'June', icon: '💰' },
  { id: 8, desc: 'Zomato Order', amount: 620, type: 'debit', date: '2026-05-15', month: 'May', icon: '🍕' },
  { id: 9, desc: 'Cable TV Subscription', amount: 350, type: 'debit', date: '2026-04-10', month: 'April', icon: '📺' }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('bluenest_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [theme, setTheme] = useState(() => localStorage.getItem('bluenest_theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('bluenest_lang') || 'en');

  // Dynamic lists initialized from localStorage or defaults
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('bluenest_customers');
    return saved ? JSON.parse(saved) : customersData;
  });

  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem('bluenest_cards');
    return saved ? JSON.parse(saved) : creditCardsData;
  });

  const [emis, setEmis] = useState(() => {
    const saved = localStorage.getItem('bluenest_emis');
    return saved ? JSON.parse(saved) : emisData;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('bluenest_transactions');
    return saved ? JSON.parse(saved) : transactionsData;
  });

  const [savings, setSavings] = useState(() => {
    const saved = localStorage.getItem('bluenest_savings');
    return saved ? JSON.parse(saved) : defaultGoals;
  });

  const [insurance, setInsurance] = useState(() => {
    const saved = localStorage.getItem('bluenest_insurance');
    return saved ? JSON.parse(saved) : defaultPolicies;
  });

  const [walletBalance, setWalletBalance] = useState(() => {
    const saved = localStorage.getItem('bluenest_wallet_balance');
    return saved ? Number(saved) : 12450;
  });

  const [walletTxns, setWalletTxns] = useState(() => {
    const saved = localStorage.getItem('bluenest_wallet_txns');
    return saved ? JSON.parse(saved) : defaultWalletTxns;
  });

  const [emiHistory, setEmiHistory] = useState(() => {
    const saved = localStorage.getItem('bluenest_emi_history');
    if (saved) return JSON.parse(saved);
    // Generate default paid EMIs history
    return [
      { id: 'H1', type: 'Home Loan', bank: 'HDFC Bank', amount: 22500, date: '2026-07-01', status: 'Payment Successful', reference: 'TXN82740921' },
      { id: 'H2', type: 'Car Loan', bank: 'SBI', amount: 15600, date: '2026-07-05', status: 'Payment Successful', reference: 'TXN82740944' },
      { id: 'H3', type: 'Home Loan', bank: 'HDFC Bank', amount: 22500, date: '2026-06-01', status: 'Payment Successful', reference: 'TXN71629402' },
      { id: 'H4', type: 'Car Loan', bank: 'SBI', amount: 15600, date: '2026-06-05', status: 'Payment Successful', reference: 'TXN71629481' },
      { id: 'H5', type: 'Home Loan', bank: 'HDFC Bank', amount: 22500, date: '2026-05-01', status: 'Payment Successful', reference: 'TXN62940184' }
    ];
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bluenest_theme', theme);
  }, [theme]);

  // Sync state variables to localStorage when changed
  useEffect(() => { localStorage.setItem('bluenest_customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('bluenest_cards', JSON.stringify(cards)); }, [cards]);
  useEffect(() => { localStorage.setItem('bluenest_emis', JSON.stringify(emis)); }, [emis]);
  useEffect(() => { localStorage.setItem('bluenest_transactions', JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem('bluenest_savings', JSON.stringify(savings)); }, [savings]);
  useEffect(() => { localStorage.setItem('bluenest_insurance', JSON.stringify(insurance)); }, [insurance]);
  useEffect(() => { localStorage.setItem('bluenest_wallet_balance', String(walletBalance)); }, [walletBalance]);
  useEffect(() => { localStorage.setItem('bluenest_wallet_txns', JSON.stringify(walletTxns)); }, [walletTxns]);
  useEffect(() => { localStorage.setItem('bluenest_emi_history', JSON.stringify(emiHistory)); }, [emiHistory]);

  const login = (email, password) => {
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      localStorage.setItem('bluenest_user', JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bluenest_user');
  };

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');
  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ta' : 'en';
    setLanguage(newLang);
    localStorage.setItem('bluenest_lang', newLang);
  };

  // Translation Function
  const t = (key, interpolations = {}) => {
    let raw = translations[language]?.[key] || translations['en']?.[key] || key;
    Object.keys(interpolations).forEach(i => {
      raw = raw.replace(`{${i}}`, interpolations[i]);
    });
    return raw;
  };

  // Actions for modifying state
  const addCard = (newCard) => {
    setCards(prev => [...prev, {
      id: `C${Date.now()}`,
      customerId: user?.customerId || 'C001',
      used: 0,
      rewards: 0,
      dueDate: '2026-08-25',
      ...newCard
    }]);
  };

  const addTransaction = (desc, amount, type, category, status = 'success') => {
    const custId = user?.customerId || 'C001';
    const activeCustomer = customers.find(c => c.id === custId) || customers[0];
    const newBalance = type === 'credit' ? activeCustomer.balance + amount : activeCustomer.balance - amount;

    // Update customer balance locally
    setCustomers(prev => prev.map(c => c.id === custId ? { ...c, balance: newBalance } : c));

    setTransactions(prev => [{
      id: `T${Date.now()}`,
      customerId: custId,
      description: desc,
      amount: amount,
      type: type,
      category: category,
      date: new Date().toISOString().split('T')[0],
      balance: newBalance,
      status: status
    }, ...prev]);
  };

  const makeBillPayment = (bill, paymentSource) => {
    const custId = user?.customerId || 'C001';
    
    if (paymentSource === 'wallet') {
      if (walletBalance < bill.amount) return { success: false, message: 'Insufficient Wallet Balance' };
      setWalletBalance(prev => prev - bill.amount);
      setWalletTxns(prev => [{
        id: Date.now(),
        desc: `Paid ${bill.name} Bill`,
        amount: bill.amount,
        type: 'debit',
        date: new Date().toISOString().split('T')[0],
        month: new Date().toLocaleString('default', { month: 'long' }),
        icon: bill.icon || '💸'
      }, ...prev]);
    } else if (paymentSource === 'savings') {
      const activeCustomer = customers.find(c => c.id === custId) || customers[0];
      if (activeCustomer.balance < bill.amount) return { success: false, message: 'Insufficient Account Balance' };
      
      // Update account balance
      setCustomers(prev => prev.map(c => c.id === custId ? { ...c, balance: c.balance - bill.amount } : c));
    } else {
      // Paid via Credit Card. Let's find the card and increment its 'used' amount.
      setCards(prev => prev.map(card => {
        if (card.id === paymentSource) {
          return { ...card, used: card.used + bill.amount };
        }
        return card;
      }));
    }

    // Add to Global Transactions list
    addTransaction(`Utility Bill: ${bill.name} (${bill.provider})`, bill.amount, 'debit', 'bill', 'success');
    return { success: true };
  };

  const addSavingsGoal = (newGoal) => {
    setSavings(prev => [...prev, {
      id: Date.now(),
      ...newGoal
    }]);
  };

  const addInsurancePolicy = (newPolicy) => {
    setInsurance(prev => [...prev, {
      id: Date.now(),
      status: 'active',
      ...newPolicy
    }]);
  };

  const updateWalletBalance = (amount, type) => {
    if (type === 'add') {
      setWalletBalance(prev => prev + amount);
      setWalletTxns(prev => [{
        id: Date.now(),
        desc: 'Added money to wallet',
        amount: amount,
        type: 'credit',
        date: new Date().toISOString().split('T')[0],
        month: new Date().toLocaleString('default', { month: 'long' }),
        icon: '⬆️'
      }, ...prev]);
    } else if (type === 'send') {
      setWalletBalance(prev => prev - amount);
      setWalletTxns(prev => [{
        id: Date.now(),
        desc: 'Transferred money',
        amount: amount,
        type: 'debit',
        date: new Date().toISOString().split('T')[0],
        month: new Date().toLocaleString('default', { month: 'long' }),
        icon: '👤'
      }, ...prev]);
    } else if (type === 'withdraw') {
      setWalletBalance(prev => prev - amount);
      setWalletTxns(prev => [{
        id: Date.now(),
        desc: 'Withdrawal to Bank',
        amount: amount,
        type: 'debit',
        date: new Date().toISOString().split('T')[0],
        month: new Date().toLocaleString('default', { month: 'long' }),
        icon: '👇'
      }, ...prev]);
    }
  };

  return (
    <AuthContext.Provider value={{
      user, login, logout, theme, toggleTheme, language, toggleLanguage, t,
      customers, cards, emis, transactions, savings, insurance, walletBalance, walletTxns, emiHistory,
      addCard, makeBillPayment, addSavingsGoal, addInsurancePolicy, updateWalletBalance
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
