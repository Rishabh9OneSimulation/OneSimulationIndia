# OneSimulation

Monorepo for the OneSimulation web platform.

```
.
├── app/        # React + Vite frontend (customer-facing site, MEERA simulator, checkout)
└── backend/    # Node.js + Express + MySQL backend (orders, coupons, email, admin)
```

## Prerequisites

- Node.js 18+
- MySQL 8+ (or any compatible MySQL/MariaDB)
- A Razorpay account (for checkout)
- An SMTP provider (Brevo, Gmail, etc.) for transactional email

## Setup

1. **Clone & install dependencies**

   ```bash
   git clone <repo-url>
   cd OneSimulation

   cd app && npm install
   cd ../backend && npm install
   ```

2. **Configure environment variables**

   Copy the example files and fill in real values:

   ```bash
   cp app/.env.example app/.env
   cp backend/.env.example backend/.env
   ```

   - `backend/.env` — DB credentials, Razorpay keys, SMTP/Brevo keys, admin login.
   - `app/.env` — backend API URL, Firebase web config.

3. **Start the services**

   ```bash
   # in one terminal
   cd backend && npm start          # http://127.0.0.1:4004

   # in another terminal
   cd app && npm run dev            # http://localhost:5173
   ```

   The backend auto-creates required MySQL tables on first start.

## Useful scripts

- `backend/scripts/manage-coupons.js` — list / add / disable / delete coupons.
  ```bash
  cd backend
  node scripts/manage-coupons.js list
  node scripts/manage-coupons.js add BULLSEYE10 10 public
  ```

## Notes

- `backend/uploads/` (user-uploaded resumes etc.) and `backend/email-previews/` are gitignored — they're runtime artifacts.
- Never commit `.env` files. The repo only tracks `.env.example` templates.



latest comit at 31/10/2026