# 🏦 BlueNest One — Unified Financial Management Platform

A premium, production-quality React + Vite fintech web application prototype with three complete portals.

---

## 🚀 Quick Start

```bash
cd bluenest-one
npm install
npm run dev
```

Visit: **http://localhost:5173**

---

## 🔐 Login Credentials

### 👤 Customer Portal
| Email | Password | Account |
|-------|----------|---------|
| `arjun@bluenest.in` | `Customer@123` | Arjun Kumar (Gold Tier) |
| `priya@bluenest.in` | `Customer@123` | Priya Sharma (Silver Tier) |
| `vikram@bluenest.in` | `Customer@123` | Vikram Rajan (Platinum Tier) |

**Login URL:** `/login/customer`

### 🏦 Bank Portal
| Email | Password | Bank |
|-------|----------|------|
| `bank@hdfc.bluenest.in` | `Bank@123` | HDFC Bank Admin |
| `bank@sbi.bluenest.in` | `Bank@123` | SBI Admin |

**Login URL:** `/login/bank`

### 🛡️ Super Admin Portal
| Email | Password | Access |
|-------|----------|--------|
| `admin@bluenest.in` | `Admin@123` | Full Platform Access |

**Login URL:** `/login/superadmin`

> 💡 **Tip:** Click the "Demo Credentials" box on the login page to auto-fill credentials!

---

## 📱 Features Overview

### Customer Portal (23 screens)
- 📊 Financial Dashboard with KPIs & Charts
- 🏠 Loan Management
- 💳 Credit Card Management
- 📋 EMI Manager
- 💰 Transaction History
- ⚡ Bill Payments
- 👛 Digital Wallet (BlueNest Pay)
- 🎁 Rewards & Offers
- 🛡️ Credit Score Dashboard
- 🤖 AI Financial Assistant
- 📅 Smart Payment Calendar
- 📈 Expense Tracker
- 🎯 Savings Goals
- 💹 Investment Portfolio
- 🛡️ Insurance Tracker
- 🗄️ Document Vault
- 🔢 EMI Calculator
- 💼 Net Worth Dashboard
- 📲 UPI / QR Payments
- 📄 Reports & Statements
- 🔔 Notifications
- 👤 Profile & Security
- 🔐 KYC Flow

### Bank Portal (9 screens)
- 📊 Bank Dashboard
- 👥 Customer Management
- ✅ Loan Approvals
- 📋 EMI Collections
- 💳 Credit Card Management
- 📈 Analytics
- ⚠️ Risk Dashboard
- 🎫 Support Tickets
- 🔔 Notifications

### Super Admin Portal (12 screens)
- 🌐 Global Dashboard
- 👥 Customer CRUD
- 🏦 Bank CRUD
- 💳 Card Management
- 💰 Payment Monitoring
- 🚨 Fraud Detection (AI Alerts)
- 📋 Audit Logs
- 🔐 Role Management
- 📝 CMS (Banners, FAQs)
- ⚙️ System Settings
- 💹 Revenue Analytics
- 🖥️ Server Status

---

## 🎨 Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 + Vite | Frontend framework |
| React Router v7 | Navigation & routing |
| Framer Motion | Animations |
| Chart.js + react-chartjs-2 | Interactive charts |
| React Icons (fi) | Icons |
| CSS Variables | Theming (Dark/Light) |
| Local JSON | Dummy data (no backend) |

---

## 📁 Project Structure

```
src/
├── data/           # JSON dummy data
│   ├── customers.json
│   ├── banks.json
│   ├── emis.json
│   ├── creditCards.json
│   ├── transactions.json
│   └── users.js
├── context/        # React Context (Auth)
├── layouts/        # Portal layouts with sidebars
│   ├── CustomerLayout.jsx
│   ├── BankLayout.jsx
│   └── AdminLayout.jsx
├── pages/
│   ├── auth/       # Login, Signup, OTP, KYC
│   ├── customer/   # 23 customer screens
│   ├── bank/       # 9 bank screens
│   └── admin/      # 12 admin screens
└── index.css       # Global styles & design system
```

---

## 🌟 Design Features

- **Blue & White fintech theme** with professional gradients
- **Glassmorphism cards** with backdrop blur
- **Dark mode** support (toggle in sidebar)
- **Tamil/English** language switch
- **Responsive layout** with collapsible sidebar
- **Smooth Framer Motion** animations
- **Interactive Chart.js** charts
- **Premium typography** (Inter font)

---

## 🔄 Auth Flow

1. Visit `/` → Landing page → Select portal
2. `/login/customer` → Login → Customer Dashboard
3. `/signup` → Multi-step signup → OTP verify → KYC
4. Session stored in `localStorage`

---

*BlueNest One — © 2026 Unified Financial Management Platform*
