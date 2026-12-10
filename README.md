<div align="center">

# 🔐 Free Auth

[![Node.js](https://img.shields.io/badge/Node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)](https://jwt.io/)

*A complete, production-ready authentication system — frontend + backend — built entirely on free services.*

</div>

Free Auth is a full-stack authentication starter with a React/Vite frontend and a Node.js/Express backend. It ships with email/password sign-up, 6-digit email verification, login with brute-force protection, Google OAuth, password reset, and protected routes. Everything runs on **free tiers** (MongoDB Atlas, Gmail SMTP, Vercel), so you can clone it and deploy without a credit card.

---

## ✨ Features

### Backend (`/backend`)
- **Email & password sign-up** with bcrypt hashing
- **6-digit email verification** (expires in 10 minutes)
- **Resend verification code** (email-enumeration safe)
- **Login** with JWT stored in an `httpOnly` cookie
- **Brute-force rate limiting** on login, code guesses, and password-reset requests
- **Google OAuth** sign-in (verified emails start verified)
- **Forgot / reset password** flow with one-time token (1 hour expiry)
- **Logout** (clears the auth cookie)
- **Protected route guard** (`verifyToken` middleware)
- **Input validation** (express-validator) and **security headers** (helmet)
- **MongoDB Atlas** connection with serverless-friendly connection caching

### Frontend (`/frontend`)
- **React 19 + Vite + Tailwind CSS** + Framer Motion
- **React Router** with `ProtectedRoute` and `PublicOnlyRoute` guards
- **Auth context** that restores the session from the `httpOnly` cookie on refresh
- **Pages**: Home (dashboard), Signup, Login, Verify Email, Forgot Password, Reset Password
- **Google Sign-In** button (Google Identity Services)
- **Vite dev proxy** forwards `/api` to the backend

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite, React Router, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express 5, Mongoose, JWT, bcrypt, Nodemailer |
| Database | MongoDB (Atlas free tier) |
| Email | Gmail SMTP (Nodemailer) — free |
| Auth | JWT in `httpOnly`, `sameSite: strict` cookies |
| OAuth | Google Identity Services + google-auth-library |
| Deploy | Vercel (serverless API + static frontend) |

---

## 📋 Prerequisites

- **Node.js** 18+ (with npm)
- A **MongoDB Atlas** free cluster — [sign up free](https://www.mongodb.com/cloud/atlas/register)
- A **Google account** for the OAuth Client ID — [Google Cloud Console](https://console.cloud.google.com/)
- A **Gmail account** with an **App Password** (for sending emails free via SMTP)
  - Enable 2-Step Verification, then create an App Password at [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/Node-Auth.git
cd Node-Auth
```

### 2. Install dependencies

This repo uses npm workspaces. Install everything from the root:

```bash
npm install
```

### 3. Configure environment variables

Copy the example files and fill in your values:

**Backend** — `backend/.env`:

```env
# Database
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/auth

# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=change-me-to-a-long-random-string

# Frontend URL (for CORS and email links)
CLIENT_URL=http://localhost:5173

# Gmail SMTP (free email sending)
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-char-app-password

# Google OAuth (same ID used by the frontend)
GOOGLE_CLIENT_ID=xxxxxx.apps.googleusercontent.com
```

**Frontend** — `frontend/.env.local`:

```env
VITE_GOOGLE_CLIENT_ID=xxxxxx.apps.googleusercontent.com
```

> ⚠️ Never commit your real `.env` files. Both `.gitignore` files already exclude them.

### 4. Set up Google OAuth

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a project, then **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
3. Application type: **Web application**.
4. Authorized JavaScript origins:
   - `http://localhost:5173` (dev)
   - `https://your-app.vercel.app` (production)
5. Copy the **Client ID** into both `backend/.env` (`GOOGLE_CLIENT_ID`) and `frontend/.env.local` (`VITE_GOOGLE_CLIENT_ID`).

### 5. Run the development servers

From the root (uses workspaces):

```bash
# Backend  → http://localhost:3000
npm run dev:backend
```

```bash
# Frontend → http://localhost:5173
npm run dev:frontend
```

Or run them from each folder:

```bash
cd backend && npm run dev      # http://localhost:3000
cd frontend && npm run dev      # http://localhost:5173
```

> In dev, Vite proxies `/api/*` to `http://localhost:3000`, so the frontend and API share the same origin and cookies work without CORS issues.

---

## 🔌 API Reference

All routes are prefixed with `/api/auth`. The auth token is stored in an `httpOnly` cookie named `token` and is sent automatically by the browser.

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/auth/signup` | Register a new user (sends verification code) | — |
| `POST` | `/api/auth/verify-email` | Verify email with the 6-digit code | — |
| `POST` | `/api/auth/resend-code` | Resend a new verification code | — |
| `POST` | `/api/auth/login` | Log in (sets JWT cookie) | — |
| `POST` | `/api/auth/google` | Sign in with Google ID token | — |
| `POST` | `/api/auth/logout` | Clear the JWT cookie | — |
| `POST` | `/api/auth/forget-password` | Request a password reset email | — |
| `POST` | `/api/auth/reset-password/:token` | Set a new password | — |
| `GET`  | `/api/auth/check-auth` | Return the current user | ✅ |

### Example: Sign up

```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"securePass123"}'
```

### Example: Check current user (uses cookie)

```bash
curl http://localhost:3000/api/auth/check-auth \
  -H "Cookie: token=eyJhbGciOi..."
```

---

## 🖥️ Frontend Routes

| Path | Page | Access |
|------|------|--------|
| `/` | Home (dashboard) | Protected |
| `/signup` | Sign up | Public only (redirects to `/` if logged in) |
| `/login` | Log in | Public only |
| `/verify-email` | Email verification | Public only |
| `/forgot-password` | Request reset link | Public only |
| `/reset-password/:token` | Set new password | Public |

---

## 📁 Project Structure

```
Node-Auth/
├── api/
│   └── index.js                 # Vercel serverless entry (exports the Express app)
├── backend/
│   ├── controllers/
│   │   └── auth.controller.js   # Signup, login, OAuth, password reset, etc.
│   ├── middleware/
│   │   ├── rateLimit.js         # Login / code / reset rate limiters
│   │   ├── validators.js        # express-validator rule sets
│   │   └── verifyToken.js       # JWT cookie guard
│   ├── models/
│   │   └── user.model.js        # Mongoose user schema
│   ├── routes/
│   │   └── auth.route.js        # Auth route definitions
│   ├── mailtrap/                # (name is legacy) Gmail SMTP + email templates
│   │   ├── emails.js
│   │   ├── emailTemplates.js
│   │   └── mailtrap.config.js
│   ├── utils/
│   │   ├── generateTokenAndSetCookies.js
│   │   └── generateVerificationCode.js
│   ├── db/
│   │   └── connectDB.js         # Cached MongoDB connection
│   ├── app.js                   # Express app + middleware
│   └── index.js                 # Local dev server entry
├── frontend/
│   ├── src/
│   │   ├── components/          # GoogleSignInButton, RouteGuards, authUi
│   │   ├── context/             # AuthProvider + auth context
│   │   ├── pages/               # Home, Signup, Login, VerifyEmail, etc.
│   │   ├── App.jsx              # Routes
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Tailwind
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js           # /api → http://localhost:3000 proxy
├── vercel.json                  # Build + rewrites (SPA + /api/*)
├── package.json                 # npm workspaces
└── README.md
```

---

## 🗄️ User Model

```javascript
{
  name: String,              // required
  email: String,             // unique
  password: String,          // bcrypt-hashed
  isVerified: Boolean,       // default false
  googleId: String,          // null unless signed in with Google
  lastLogin: Date,
  verificationToken: String, // 6-digit code
  verificationTokenExpire: Date,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  createdAt, updatedAt       // timestamps
}
```

---

## 🔒 Security Highlights

- **bcrypt** password hashing (10 salt rounds)
- **JWT** in `httpOnly`, `sameSite: strict`, `secure` (production) cookies — not accessible from JS
- **7-day** token expiry
- **Rate limiting**: 10 failed logins / 15 min, 10 code guesses / 15 min, 5 reset requests / hour
- **Email verification** required before login
- **Enumeration-safe** resend endpoint (same response whether the email exists)
- **helmet** security headers + **CORS** locked to `CLIENT_URL`
- **express-validator** input sanitization on every route

---

## ☁️ Deploy to Vercel (free)

This repo is already configured for Vercel (`vercel.json` + `api/index.js`). The backend runs as a single serverless function and the frontend is served as static files.

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Add the **backend** environment variables in the Vercel project settings (same keys as `backend/.env`):
   - `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`, `CLIENT_URL` (your Vercel URL), `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `GOOGLE_CLIENT_ID`
4. Add the **frontend** variable: `VITE_GOOGLE_CLIENT_ID`
5. Add your Vercel URL to Google Cloud Console **Authorized JavaScript origins**.
6. Deploy.

`/api/*` is rewritten to the serverless function; everything else serves the SPA.

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m 'Add my feature'`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📝 License

ISC — see `backend/package.json`.

---

<div align="center">

**Built with ❤️ — free to clone and use.**

</div>
