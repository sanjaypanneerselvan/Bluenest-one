import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './index.css';

// Auth pages
import Landing from './pages/auth/Landing';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';
import OTPVerify from './pages/auth/OTPVerify';
import KYCFlow from './pages/auth/KYCFlow';

// Customer pages
import CustomerLayout from './layouts/CustomerLayout';
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerLoans from './pages/customer/Loans';
import CustomerCards from './pages/customer/Cards';
import CustomerEMI from './pages/customer/EMI';
import CustomerTransactions from './pages/customer/Transactions';
import CustomerBillPay from './pages/customer/BillPay';
import CustomerWallet from './pages/customer/Wallet';
import CustomerRewards from './pages/customer/Rewards';
import CustomerCreditScore from './pages/customer/CreditScore';
import CustomerAI from './pages/customer/AIAssistant';
import CustomerReports from './pages/customer/Reports';
import CustomerNotifications from './pages/customer/Notifications';
import CustomerProfile from './pages/customer/Profile';
import CustomerExpenses from './pages/customer/Expenses';
import CustomerSavings from './pages/customer/Savings';
import CustomerInvestments from './pages/customer/Investments';
import CustomerInsurance from './pages/customer/Insurance';
import CustomerDocVault from './pages/customer/DocVault';
import CustomerEMICalc from './pages/customer/EMICalc';
import CustomerNetWorth from './pages/customer/NetWorth';
import CustomerPayments from './pages/customer/Payments';
import CustomerCalendar from './pages/customer/Calendar';

// Bank pages
import BankLayout from './layouts/BankLayout';
import BankDashboard from './pages/bank/Dashboard';
import BankCustomers from './pages/bank/Customers';
import BankLoans from './pages/bank/Loans';
import BankEMI from './pages/bank/EMI';
import BankCards from './pages/bank/Cards';
import BankAnalytics from './pages/bank/Analytics';
import BankRisk from './pages/bank/Risk';
import BankSupport from './pages/bank/Support';
import BankNotifications from './pages/bank/Notifications';

// Admin pages
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminCustomers from './pages/admin/Customers';
import AdminBanks from './pages/admin/Banks';
import AdminCards from './pages/admin/Cards';
import AdminPayments from './pages/admin/Payments';
import AdminFraud from './pages/admin/Fraud';
import AdminAudit from './pages/admin/Audit';
import AdminRoles from './pages/admin/Roles';
import AdminCMS from './pages/admin/CMS';
import AdminSettings from './pages/admin/Settings';
import AdminRevenue from './pages/admin/Revenue';
import AdminSystem from './pages/admin/System';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login/customer" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login/:portal" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp-verify" element={<OTPVerify />} />
          <Route path="/kyc" element={<KYCFlow />} />

          <Route path="/customer" element={<ProtectedRoute role="customer"><CustomerLayout /></ProtectedRoute>}>
            <Route index element={<CustomerDashboard />} />
            <Route path="loans" element={<CustomerLoans />} />
            <Route path="cards" element={<CustomerCards />} />
            <Route path="emi" element={<CustomerEMI />} />
            <Route path="transactions" element={<CustomerTransactions />} />
            <Route path="billpay" element={<CustomerBillPay />} />
            <Route path="wallet" element={<CustomerWallet />} />
            <Route path="rewards" element={<CustomerRewards />} />
            <Route path="credit-score" element={<CustomerCreditScore />} />
            <Route path="ai-assistant" element={<CustomerAI />} />
            <Route path="reports" element={<CustomerReports />} />
            <Route path="notifications" element={<CustomerNotifications />} />
            <Route path="profile" element={<CustomerProfile />} />
            <Route path="expenses" element={<CustomerExpenses />} />
            <Route path="savings" element={<CustomerSavings />} />
            <Route path="investments" element={<CustomerInvestments />} />
            <Route path="insurance" element={<CustomerInsurance />} />
            <Route path="doc-vault" element={<CustomerDocVault />} />
            <Route path="emi-calc" element={<CustomerEMICalc />} />
            <Route path="net-worth" element={<CustomerNetWorth />} />
            <Route path="payments" element={<CustomerPayments />} />
            <Route path="calendar" element={<CustomerCalendar />} />
          </Route>

          <Route path="/bank" element={<ProtectedRoute role="bank"><BankLayout /></ProtectedRoute>}>
            <Route index element={<BankDashboard />} />
            <Route path="customers" element={<BankCustomers />} />
            <Route path="loans" element={<BankLoans />} />
            <Route path="emi" element={<BankEMI />} />
            <Route path="cards" element={<BankCards />} />
            <Route path="analytics" element={<BankAnalytics />} />
            <Route path="risk" element={<BankRisk />} />
            <Route path="support" element={<BankSupport />} />
            <Route path="notifications" element={<BankNotifications />} />
          </Route>

          <Route path="/admin" element={<ProtectedRoute role="superadmin"><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="banks" element={<AdminBanks />} />
            <Route path="cards" element={<AdminCards />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="fraud" element={<AdminFraud />} />
            <Route path="audit" element={<AdminAudit />} />
            <Route path="roles" element={<AdminRoles />} />
            <Route path="cms" element={<AdminCMS />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="revenue" element={<AdminRevenue />} />
            <Route path="system" element={<AdminSystem />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
