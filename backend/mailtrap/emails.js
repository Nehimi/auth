import { verificationEmailTemplate, welcomeEmailTemplate, passwordResetEmailTemplate,PASSWORD_RESET_SUCCESSTemplate} from "./emailTemplates.js";
import { transporter,sender } from "./mailtrap.config.js";

const from = `${sender.name} <${sender.email}>`;

export const sendVerificationEmail = async (email, verificationToken, name = "User") => {
    try{
        const response = await transporter.sendMail({
            from,
            to: email,
            subject: "Verify your email",
            html: verificationEmailTemplate(name, verificationToken),
        });

        console.log("Verification email sent successfully",response.messageId);
    }
    catch(err){
        console.log(err);
        throw new Error("Failed to send verification email "+err.message);
    }
}

export const sendWelcomeEmail = async (email, name) => {
    try {
        const response = await transporter.sendMail({
            from,
            to: email,
            subject: "Welcome to Liddo notes",
            html: welcomeEmailTemplate(name)
        });
        console.log("Welcome email sent successfully", response.messageId);
    }
    catch(err) {
        console.log(err);
        throw new Error("Failed to send welcome email " + err.message);
    }
}
export const sendPasswordResetEmail = async (email, name, resetURL)=>{
    try{
        const response = await transporter.sendMail({
            from,
            to: email,
            subject: "Reset your password",
            html: passwordResetEmailTemplate(name, resetURL),
        });

        console.log("Password reset email sent successfully",response.messageId);
    }
    catch(err){
        console.log(err);
        throw new Error("Failed to send password reset email "+err.message);
    }
}
export const sendSuccessEmail = async (email, name, message)=>{
    try{
        const response = await transporter.sendMail({
            from,
            to: email,
            subject: "Success",
            html: PASSWORD_RESET_SUCCESSTemplate(name, message),
        });

        console.log("Success email sent successfully",response.messageId);
    }
    catch(err){
        console.log(err);
        throw new Error("Failed to send success email "+err.message);
    }
}
