// Mail is now delivered through Gmail SMTP via Nodemailer.
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

// Gmail requires an App Password (not your normal account password):
// Google Account -> Security -> 2-Step Verification -> App passwords.
export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export const sender = {
  email: process.env.GMAIL_USER,
  name: "LiddoNotes",
};
