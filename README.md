# Payment Gateway Application

A modern, production-ready Next.js payment gateway UI with real-time form validation, transaction history tracking, and simulated payment processing. Features retry logic, error handling, and Redux state management for seamless payment experiences.

**Repository:** [https://github.com/Lokendrasingh2003/Payment_App](https://github.com/Lokendrasingh2003/Payment_App)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Running the Application](#running-the-application)
- [Key Assumptions](#key-assumptions)
- [Future Improvements](#future-improvements)
- [API Documentation](#api-documentation)

---

## ✨ Features

### Core Payment Functionality
- **Card Validation** – Real-time card number, expiry, and CVV validation
- **Card Type Detection** – Automatic detection of Visa, Mastercard, Amex
- **Live Card Preview** – Interactive card preview with cardholder details
- **Currency Support** – Multi-currency support (INR, USD)

### Transaction Management
- **Transaction History** – Persistent transaction log with localStorage
- **Transaction Details** – View detailed status and retry information
- **Error Handling** – Comprehensive error messages and recovery options
- **Retry Logic** – Automatic and manual retry mechanisms with attempt tracking

### State Management & Persistence
- **Redux Toolkit** – Centralized state management for payment flows
- **LocalStorage Persistence** – Automatic transaction history persistence
- **Form State Tracking** – Complete form validation state with error messages

### User Experience
- **Responsive Design** – Mobile-friendly Tailwind CSS styling
- **Real-time Feedback** – Processing status indicators and spinners
- **Accessible UI** – Proper focus management and keyboard navigation

---

## 🛠 Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Framework** | Next.js | 16.2.5 |
| **UI Library** | React | 19.2.4 |
| **Styling** | Tailwind CSS | 4.0 |
| **State Management** | Redux Toolkit | 2.11.2 |
| **Language** | TypeScript | 5.0 |
| **API** | Next.js Route Handler | Built-in |
| **Persistence** | Browser LocalStorage | Native |

---

## 📁 Project Structure

```
payment-app/
├── app/
│   ├── layout.tsx              # Root layout with provider setup
│   ├── page.tsx                # Main payment dashboard
│   ├── globals.css             # Global styles with Tailwind import
│   └── api/
│       └── pay/
│           └── route.ts        # Mock payment gateway endpoint
│
├── components/
│   ├── PaymentForm.tsx         # Main form with card and amount input
│   ├── PaymentStatus.tsx       # Status display (processing, success, failed)
│   ├── CardPreview.tsx         # Live card preview component
│   ├── TransactionHistory.tsx  # Transaction list and details view
│   ├── TransactionDetails.tsx  # Detailed transaction info
│   └── ErrorBoundary.tsx       # React error boundary wrapper
│
├── redux/
│   ├── paymentSlice.ts         # Payment state and actions
│   └── store.ts                # Redux store with localStorage sync
│
├── services/
│   └── fakePaymentApi.ts       # Payment request abstraction layer
│
├── types/
│   └── payment.ts              # TypeScript type definitions
│
├── utils/
│   └── validators.ts           # Form validation and formatting utilities
│
├── providers.tsx               # Redux Provider with hydration handling
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
├── tailwind.config.mjs         # Tailwind configuration (if exists)
└── postcss.config.mjs          # PostCSS configuration for Tailwind
```

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** 18+ and **npm** 9+
- **Git** for version control

### Installation Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Lokendrasingh2003/Payment_App.git
   cd payment-app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Verify Build**
   ```bash
   npm run build
   ```
   This ensures all TypeScript and Tailwind compilation is working correctly.

---

## 💻 Running the Application

### Development Mode
```bash
npm run dev
```
- Runs on [http://localhost:3000](http://localhost:3000)
- Hot-reload enabled for rapid development

### Production Build & Run
```bash
npm run build
npm start
```

### Type Checking
```bash
npm run lint
```

---

## 📝 Key Assumptions

### 1. **Mock Payment Gateway**
   - No real payment processor integration (Stripe, PayPal, etc.)
   - Backend simulates success/failure/timeout outcomes with randomization
   - All transactions are ephemeral (no database persistence)

### 2. **LocalStorage Persistence**
   - Browser LocalStorage used for transaction history (no backend database)
   - History clears if browser cache/cookies are cleared
   - Not suitable for multi-device syncing

### 3. **Card Validation**
   - Card numbers validated using Luhn algorithm (card type detection only)
   - No real card processing occurs
   - Expiry validation accepts future dates
   - CVV is formatted but not validated against an issuer

### 4. **Currency Support**
   - Only INR and USD supported in this version
   - Exchange rates not implemented (demo purposes)
   - Currency symbol formatting is hardcoded

### 5. **Authentication & Authorization**
   - No user authentication required
   - No session management
   - Single-user experience (no multi-tenant support)

### 6. **Browser Compatibility**
   - Targets modern browsers (Chrome, Firefox, Safari, Edge)
   - Requires localStorage support
   - Requires ES2020+ JavaScript support

### 7. **Error Handling**
   - Gateway timeout simulated at 30-second request timeout
   - Network errors not simulated (assumes reliable connection)
   - Retry limited to 3 attempts per transaction

---

## 🎯 Future Improvements (Given More Time)

### 1. **Backend Integration**
   - **Real Payment Gateway** – Integrate Stripe, PayPal, or Razorpay
   - **Database Persistence** – Use PostgreSQL/MongoDB for transaction storage
   - **User Accounts** – Add authentication (OAuth 2.0, JWT)
   - **Server-side Validation** – Validate all inputs on backend for security

### 2. **Enhanced Security**
   - **PCI DSS Compliance** – Tokenization for sensitive card data
   - **HTTPS Only** – Enforce encrypted communication
   - **CSRF Protection** – Add token-based CSRF defense
   - **Rate Limiting** – Prevent brute force attacks
   - **Input Sanitization** – Protect against injection attacks

### 3. **Advanced Features**
   - **Recurring Payments** – Subscription management
   - **Payment Analytics** – Dashboard with transaction metrics
   - **Email Notifications** – Confirmation emails for transactions
   - **PDF Receipts** – Generate downloadable transaction receipts
   - **Multi-Language Support** – i18n localization (French, Spanish, etc.)

### 4. **User Experience**
   - **Saved Cards** – Store multiple payment methods
   - **Payment History Export** – CSV/PDF export functionality
   - **Advanced Filters** – Filter transactions by date, amount, status
   - **Refund Management** – Allow partial and full refunds
   - **Dark Mode** – Toggle dark/light theme

### 5. **Testing & QA**
   - **Unit Tests** – Jest tests for utilities and reducers
   - **Integration Tests** – Cypress E2E tests for user flows
   - **Performance Testing** – Lighthouse audits and metrics
   - **Accessibility Testing** – WCAG 2.1 compliance validation

### 6. **DevOps & Deployment**
   - **CI/CD Pipeline** – GitHub Actions for automated testing/deployment
   - **Docker Containerization** – Dockerize for consistent environments
   - **Vercel Deployment** – Optimize for serverless deployment
   - **Monitoring & Logging** – Sentry for error tracking
   - **Analytics** – Google Analytics or custom event tracking

### 7. **Code Quality**
   - **Storybook** – Component documentation and visual testing
   - **API Documentation** – Swagger/OpenAPI docs
   - **Performance Optimization** – Code splitting and lazy loading
   - **Error Boundary Expansion** – Better fallback UI for errors

---

## 🔌 API Documentation

### POST `/api/pay`

Simulates a payment processing request.

**Request Body:**
```typescript
{
  transactionId: string;      // Unique transaction identifier
  amount: number;             // Payment amount (2 decimal places)
  currency: "INR" | "USD";    // Currency code
}
```

**Response:**
```typescript
{
  status: "success" | "failed" | "timeout";
  reason?: string;  // Error message if failed
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/pay \
  -H "Content-Type: application/json" \
  -d '{
    "transactionId": "txn_12345",
    "amount": 99.99,
    "currency": "USD"
  }'
```

**Behavior:**
- 60% chance of success
- 30% chance of failure with error message
- 10% chance of 30-second timeout
- Randomized for realistic testing

---

## 📦 Dependencies Overview

### Core Dependencies
- **next** – React framework for production
- **react** – UI library
- **react-dom** – React rendering
- **@reduxjs/toolkit** – Simplified Redux development
- **react-redux** – React bindings for Redux

### Styling
- **tailwindcss** – Utility-first CSS framework
- **@tailwindcss/postcss** – Tailwind CSS v4 processing

### Development
- **typescript** – Static type checking
- **eslint** – Code linting
- **postcss** – CSS transformation

---

## 🤝 Contributing

This is a demo payment application. Contributions and suggestions are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit changes with descriptive messages
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🔗 Quick Links

- **GitHub Repository:** [https://github.com/Lokendrasingh2003/Payment_App](https://github.com/Lokendrasingh2003/Payment_App)
- **Live Demo:** Not deployed (requires setup)
- **Issue Tracker:** [GitHub Issues](https://github.com/Lokendrasingh2003/Payment_App/issues)

---

## ❓ FAQ

**Q: Is this production-ready?**
A: This is a demonstration/learning project. For production use, integrate a real payment processor and implement security measures (PCI compliance, authentication, etc.).

**Q: How are transactions persisted?**
A: Currently uses browser LocalStorage. For production, implement a database backend.

**Q: Can I test with real card numbers?**
A: No, this uses a mock gateway. Card validation is for format only, not against real issuers.

**Q: How do I deploy this?**
A: Deploy to Vercel, AWS, or any Node.js hosting. See Next.js deployment docs for detailed instructions.

---

**Last Updated:** May 2026  
**Author:** Lokendra Singh
