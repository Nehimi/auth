import express from "express";
import { 
    signup,
     login,
      logout,
      verifyEmail,
      resendVerificationCode,
      forgetPassword,
      resetPassword,
      checkAuth} from "../controllers/auth.controller.js";
import { verifyToken} from "../middleware/verifyToken.js";
const router = express.Router();

router.post("/signup",signup);
router.post("/login",login);
router.post("/logout",logout);
router.post("/verify-email",verifyEmail);
router.post("/resend-code",resendVerificationCode);
router.post("/forget-password",forgetPassword);
router.post("/reset-password/:token",resetPassword);
router.get("/check-auth",verifyToken,checkAuth);


export default router;
