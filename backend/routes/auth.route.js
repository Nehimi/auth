import express from "express";
import { 
    signup,
     login,
      logout,
      googleAuth,
      verifyEmail,
      resendVerificationCode,
      forgetPassword,
      resetPassword,
      checkAuth} from "../controllers/auth.controller.js";
import { verifyToken} from "../middleware/verifyToken.js";
import { loginLimiter, forgotPasswordLimiter, codeLimiter, signupLimiter } from "../middleware/rateLimit.js";
import { signupRules, loginRules, emailRules, codeRules, resetPasswordRules } from "../middleware/validators.js";
const router = express.Router();

router.post("/signup",signupLimiter,signupRules,signup);
router.post("/login",loginLimiter,loginRules,login);
router.post("/google",googleAuth);
router.post("/logout",logout);
router.post("/verify-email",codeLimiter,codeRules,verifyEmail);
router.post("/resend-code",codeLimiter,emailRules,resendVerificationCode);
router.post("/forget-password",forgotPasswordLimiter,emailRules,forgetPassword);
router.post("/reset-password/:token",resetPasswordRules,resetPassword);
router.get("/check-auth",verifyToken,checkAuth);


export default router;
