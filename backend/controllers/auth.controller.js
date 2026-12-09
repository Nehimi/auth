import generateVerificationCode from '../utils/generateVerificationCode.js';
import generateTokenAndSetCookies from '../utils/generateTokenAndSetCookies.js';
import crypto from 'crypto';
import { sendVerificationEmail, sendWelcomeEmail,sendPasswordResetEmail ,sendSuccessEmail} from '../mailtrap/emails.js';
import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import { OAuth2Client } from 'google-auth-library';

export const signup = async (req, res) => {
    const { name, email, password } = req.body;
    try {

        const userAlreadyExist = await User.findOne({ email });
        if (userAlreadyExist) {
            return res.status(400).json({
                message: "email already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const verificationCode = generateVerificationCode();
        const user = new User({
            name,
            email,
            password: hashedPassword,
            verificationToken: verificationCode,
            verificationTokenExpire: Date.now() + 10 * 60 * 1000 // 10 minutes
        })
        await user.save();
        console.log(user);

        // No session yet — the account isn't usable until the email is verified.
        await sendVerificationEmail(user.email, verificationCode, user.name);

        return res.status(201).json({
            success: true,
            message: "user created successfully. please verify your email to continue",
            user: {
                ...user._doc,
                password: undefined,
                id: user._id,
                email: user.email,
            }

        });
    }


    catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }   
}
export const verifyEmail = async (req, res) => {
    const { code } = req.body;
    try {
        const user = await User.findOne({ verificationToken: code,
            verificationTokenExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "invalid verification code"
            });
        }
        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpire = undefined;

        await user.save();
        await sendWelcomeEmail(user.email, user.name);

        return res.status(200).json({
            success: true,
            message: "email verified successfully",
            user: {
                ...user._doc,
                password: undefined,
                id: user._id,
                email: user.email,
                name: user.name
            }
        });
    }
    catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}
export const resendVerificationCode = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({ email });

        // Respond the same way whether or not the account exists / needs verifying,
        // so this endpoint can't be used to probe which emails are registered.
        if (user && !user.isVerified) {
            const verificationCode = generateVerificationCode();
            user.verificationToken = verificationCode;
            user.verificationTokenExpire = Date.now() + 10 * 60 * 1000; // 10 minutes
            await user.save();
            await sendVerificationEmail(user.email, verificationCode, user.name);
        }

        return res.status(200).json({
            success: true,
            message: "If that email needs verifying, a new code is on its way. It expires in 10 minutes."
        });
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}
export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "user not found"
            });
        }
        const ispasswordValid = await bcrypt.compare(password, user.password);
        if (!ispasswordValid) {
            // 401 is the only response the login limiter counts (see rateLimit.js).
            return res.status(401).json({
                success: false,
                message: "invalid email or password"
            });
        }
        if (!user.isVerified) {
            return res.status(400).json({
                success: false,
                message: "please verify your email before logging in"
            });
        }
        const token = generateTokenAndSetCookies(res, user._id);
        user.lastLogin = new Date();
        await user.save();
        return res.status(200).json({
            success: true,
            message: "User logged successfully",
            token,
            user: {
                ...user._doc,
                password: undefined,
                id: user._id,
                email: user.email,
                name: user.name,
                isVerified: user.isVerified,
                lastLogin: user.lastLogin.toLocaleString()
            }
        });
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "user login failed"
        });
        console.log("error in login,err:", err);
    }
}
export const googleAuth = async (req, res) => {
    const { credential } = req.body;
    if (!credential) {
        return res.status(400).json({
            success: false,
            message: "missing Google credential"
        });
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
        return res.status(500).json({
            success: false,
            message: "Google sign-in is not configured on the server"
        });
    }
    try {
        const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });
        const { sub, email, name, email_verified: emailVerified } = ticket.getPayload();

        if (!email || !emailVerified) {
            return res.status(400).json({
                success: false,
                message: "your Google email is not verified"
            });
        }

        let user = await User.findOne({ email });
        if (!user) {
            // Google already verified this email, so the account starts verified.
            // The stored password is random and never shown; this user signs in with Google.
            const randomPassword = await bcrypt.hash(crypto.randomBytes(32).toString("hex"), 10);
            user = new User({
                name: name || email.split("@")[0],
                email,
                password: randomPassword,
                isVerified: true,
                googleId: sub
            });
        } else {
            user.googleId = sub;
            user.isVerified = true;
        }

        const token = generateTokenAndSetCookies(res, user._id);
        user.lastLogin = new Date();
        await user.save();

        return res.status(200).json({
            success: true,
            message: "logged in with Google",
            token,
            user: {
                ...user._doc,
                password: undefined,
                id: user._id,
                email: user.email,
                name: user.name,
                isVerified: user.isVerified,
                lastLogin: user.lastLogin.toLocaleString()
            }
        });
    }
    catch (err) {
        return res.status(401).json({
            success: false,
            message: "Google sign-in failed"
        });
    }
}
export const logout = async (req, res) => {
    res.clearCookie("token");
    return res.status(200).json({
        success: true,
        message: "user logged out successfully"
    });
}
export const forgetPassword = async (req,res)=>{
    const {email} =req.body;
    try{
 const user = await User.findOne({email});
 if(!user){
    return res.status(400).json({
        success: false,
        message: "user not found"
    })
 }
 // Generate password reset code
 const resetToken = crypto.randomBytes(20).toString('hex');
 user.resetPasswordExpire = Date.now() + 1 *60* 60 * 1000;//1 hour expire
  user.resetPasswordToken = resetToken;  
  await user.save();
 //Send password resert email
 await sendPasswordResetEmail(user.email, user.name, `${process.env.CLIENT_URL}/reset-password/${resetToken}`);
 return res.status(200).json({
    success: true,
    message: "password reset email sent successfully"
 });

    }
catch(err){
        return res.status(500).json({
            success: false,
            message: err.message
        });
        console.log("error in forgetPassword,err:", err);
    }
}
export const resetPassword = async (req,res)=>{
   
    try {
        const {token} = req.params;
        const { password } = req.body;
        const user = await User.findOne({resetPasswordToken:token,resetPasswordExpire:{$gt:Date.now()} });
        if(!user){
            return res.status(400).json({
                success: false,
                message: "invalid reset token"
            })
        }
        //Update password
        const hashPassword = await bcrypt.hash(password,10);
        user.password=hashPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();
        //Send password changed confirmation email
        await sendSuccessEmail(user.email, user.name);
        return res.status(200).json({
            success: true,
            message: "password reset successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
        console.log("error in resetPassword,err:", error);
    }
}
export const checkAuth = async (req,res)=>{
    try {
        const user = await User.findById(req.userId).select("-password");
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
             }
             
            return res.status(200).json({
              success:true,
              user
            });
       
    } catch (error) {
        console.log("Error in checkAuth",error)
          return res.status(500).json({
             success:false,
            message:error.message
        } )
    }
}

