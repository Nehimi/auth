# Backend — Free Auth API

Node.js / Express REST API for the **Free Auth** authentication system. Handles sign-up, email verification, login, Google OAuth, password reset, and protected routes. Uses **MongoDB Atlas** for storage and **Gmail SMTP (Nodemailer)** for sending emails — both free.

## ✨ Features

- Email & password sign-up with bcrypt hashing
- 6-digit email verification (10 min expiry) + resend
- Login with JWT in an `httpOnly` cookie
- Google OAuth sign-in (`google-auth-library`)
- Forgot / reset password (1-hour token)
- Logout
- Rate limiting (login brute-force, code guesses, reset requests)
- Input validation (express-validator)
- Security headers (helmet) + CORS locked to `CLIENT_URL`
- Serverless-friendly MongoDB connection caching

## 🛠️ Tech Stack

- Node.js + Express 5
- MongoDB + Mongoose
- jsonwebtoken, bcrypt
- Nodemailer (Gmail SMTP)
- google-auth-library
- helmet, cors, cookie-parser, express-rate-limit, express-validator

## 📦 Install

```bash
cd backend
npm install
```

## ⚙️ Environment Variables (`backend/.env`)

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/auth
PORT=3000
NODE_ENV=development
JWT_SECRET=change-me-to-a-long-random-string
CLIENT_URL=http://localhost:5173
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-char-app-password
GOOGLE_CLIENT_ID=xxxxxx.apps.googleusercontent.com
```

> To get a Gmail App Password: enable 2-Step Verification, then go to
> [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).

## 🚀 Run

```bash
npm run dev     # nodemon (http://localhost:3000)
npm start       # production
```

## 🔌 API Endpoints

All routes are under `/api/auth`. Auth is an `httpOnly` cookie named `token`.

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/signup` | Register + send verification code | — |
| `POST` | `/verify-email` | Verify with 6-digit code | — |
| `POST` | `/resend-code` | Resend verification code | — |
| `POST` | `/login` | Log in (sets JWT cookie) | — |
| `POST` | `/google` | Google ID token sign-in | — |
| `POST` | `/logout` | Clear JWT cookie | — |
| `POST` | `/forget-password` | Send reset email | — |
| `POST` | `/reset-password/:token` | Set new password | — |
| `GET`  | `/check-auth` | Current user | ✅ |

## 🗄️ User Schema

```javascript
{
  name: String, email: String (unique), password: String (hashed),
  isVerified: Boolean, googleId: String, lastLogin: Date,
  verificationToken: String, verificationTokenExpire: Date,
  resetPasswordToken: String, resetPasswordExpire: Date
}
```

## 📁 Structure

```
backend/
├── controllers/auth.controller.js
├── middleware/
│   ├── rateLimit.js
│   ├── validators.js
│   └── verifyToken.js
├── models/user.model.js
├── routes/auth.route.js
├── mailtrap/          # legacy folder name — actually Gmail SMTP + templates
│   ├── emails.js
│   ├── emailTemplates.js
│   └── mailtrap.config.js
├── utils/
│   ├── generateTokenAndSetCookies.js
│   └── generateVerificationCode.js
├── db/connectDB.js
├── app.js
└── index.js
```

## 🔐 Security

- bcrypt (10 rounds), JWT in `httpOnly` / `sameSite: strict` / `secure` (prod) cookies
- 7-day token expiry
- Rate limits: 10 failed logins / 15 min, 10 code guesses / 15 min, 5 resets / hour
- Email verification required before login
- Enumeration-safe resend endpoint

## ☁️ Deploy

Exports the Express app from `app.js`; the Vercel serverless entry lives at `/api/index.js`. Set the env vars above on your host.

## 📝 License

ISC
