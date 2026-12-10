# Frontend — Free Auth

React 19 + Vite + Tailwind CSS frontend for the **Free Auth** authentication system. Talks to the backend at `/api/auth` (proxied to `http://localhost:3000` in dev).

## ✨ Features

- React 19 + Vite + Tailwind CSS + Framer Motion
- React Router with `ProtectedRoute` and `PublicOnlyRoute` guards
- `AuthProvider` context — restores session from the `httpOnly` cookie on refresh
- Pages: Home (dashboard), Signup, Login, Verify Email, Forgot Password, Reset Password
- Google Sign-In button (Google Identity Services)
- Vite dev proxy forwards `/api/*` to the backend

## 📦 Install

```bash
cd frontend
npm install
```

## ⚙️ Environment Variables (`frontend/.env.local`)

```env
VITE_GOOGLE_CLIENT_ID=xxxxxx.apps.googleusercontent.com
```

Create the OAuth Client ID in the [Google Cloud Console](https://console.cloud.google.com/) and add `http://localhost:5173` (and your production URL) to **Authorized JavaScript origins**.

## 🚀 Run

```bash
npm run dev      # http://localhost:5173
npm run build    # output to dist/
npm run preview  # preview the production build
```

> Make sure the backend is running on port 3000 (or update the proxy target in `vite.config.js`).

## 🧭 Routes

| Path | Page | Access |
|------|------|--------|
| `/` | Home (dashboard) | Protected |
| `/signup` | Sign up | Public only |
| `/login` | Log in | Public only |
| `/verify-email` | Email verification | Public only |
| `/forgot-password` | Request reset link | Public only |
| `/reset-password/:token` | Set new password | Public |

## 📁 Structure

```
frontend/src/
├── components/
│   ├── GoogleSignInButton.jsx
│   ├── RouteGuards.jsx          # ProtectedRoute, PublicOnlyRoute
│   └── authUi.jsx               # shared UI (Alert, etc.)
├── context/
│   ├── AuthProvider.jsx         # session restore + logout
│   └── auth-context.js
├── pages/
│   ├── Home.jsx
│   ├── SignupPage.jsx
│   ├── LoginPage.jsx
│   ├── VerifyEmailPage.jsx
│   ├── ForgotPasswordPage.jsx
│   └── ResetPasswordPage.jsx
├── App.jsx                      # route definitions
├── main.jsx                     # entry (BrowserRouter + AuthProvider)
└── index.css                    # Tailwind directives
```

## 🔌 API Calls

The frontend uses `fetch('/api/auth/...')`. In dev, Vite proxies these to the backend; in production (Vercel), `vercel.json` rewrites `/api/*` to the serverless backend.

## 📝 License

ISC
