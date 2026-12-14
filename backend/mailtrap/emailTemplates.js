// Email-client-safe templates: table layout + inline styles only.
// Avoid flexbox, grid, 100vh and gradients (Gmail/Outlook strip them).
//
// Written to read like a normal person typing an email, not a polished
// marketing blast: plain words, a simple signature, no emoji, no hero banner.
const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
const MONO = "Consolas, 'Courier New', Courier, monospace";

// User-supplied values (the name) must not inject markup into the email body,
// or an attacker could send phishing HTML from our own domain.
const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Frontend URL, so email buttons point at the app and not the API server.
const CLIENT_URL = (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/$/, "");

const COLORS = {
  heading: "#111827",
  text: "#374151",
  muted: "#6b7280",
  faint: "#9ca3af",
  border: "#e5e7eb",
  panel: "#f3f4f6",
  accent: "#059669",
  bg: "#f4f4f5",
};

const paragraph = (html) =>
  `<p style="margin:0 0 16px;color:${COLORS.text};font-size:15px;line-height:1.65;font-family:${FONT};">${html}</p>`;

const wordmark = `
  <tr>
    <td style="padding:32px 40px 0;font-family:${FONT};font-size:15px;font-weight:700;color:${COLORS.heading};">
      Free Auth
    </td>
  </tr>
`;

const body = (inner) => `
  <tr>
    <td style="padding:20px 40px 4px;font-family:${FONT};">
      ${inner}
    </td>
  </tr>
`;

const signOff = (note) => `
  <tr>
    <td style="padding:4px 40px 32px;font-family:${FONT};">
      <p style="margin:0 0 2px;color:${COLORS.heading};font-size:15px;line-height:1.6;">Talk soon,</p>
      <p style="margin:0 0 20px;color:${COLORS.heading};font-size:15px;line-height:1.6;">The Free Auth team</p>
      <p style="margin:0;padding-top:16px;border-top:1px solid ${COLORS.border};color:${COLORS.faint};font-size:12px;line-height:1.6;">${note}</p>
    </td>
  </tr>
`;

const codeBlock = (code) => `
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:2px 0 20px;">
    <tr>
      <td bgcolor="${COLORS.panel}" style="background-color:${COLORS.panel};border:1px solid ${COLORS.border};border-radius:6px;padding:16px 24px;">
        <span style="font-family:${MONO};font-size:30px;font-weight:700;letter-spacing:6px;color:${COLORS.heading};">${code}</span>
      </td>
    </tr>
  </table>
`;

const button = (href, label) => `
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:2px 0 22px;">
    <tr>
      <td bgcolor="${COLORS.accent}" style="background-color:${COLORS.accent};border-radius:6px;">
        <a href="${href}" style="display:inline-block;padding:12px 22px;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;font-family:${FONT};">${label}</a>
      </td>
    </tr>
  </table>
`;

const createEmailWrapper = (title, content) => `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="color-scheme" content="light">
    <title>${title}</title>
  </head>
  <body style="margin:0;padding:0;background-color:${COLORS.bg};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${COLORS.bg};">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid ${COLORS.border};border-radius:6px;">
            ${content}
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
`;

export const verificationEmailTemplate = (name, code) => {
  const safeName = escapeHtml(name);
  const content = `
    ${wordmark}
    ${body(`
      ${paragraph(`Hi ${safeName},`)}
      ${paragraph("Thanks for signing up for Free Auth. Pop this code into the app to confirm your email address:")}
      ${codeBlock(code)}
      ${paragraph("The code expires in 10 minutes. If you didn't sign up, you can ignore this message.")}
    `)}
    ${signOff("You got this email because someone used this address to sign up for Free Auth.")}
  `;

  return createEmailWrapper("Verify your email", content);
};

export const welcomeEmailTemplate = (name) => {
  const safeName = escapeHtml(name);
  const content = `
    ${wordmark}
    ${body(`
      ${paragraph(`Hi ${safeName},`)}
      ${paragraph("You're all set. Your email is confirmed and your Free Auth account is ready to go.")}
      ${button(`${CLIENT_URL}/login`, "Open Free Auth")}
      ${paragraph("Jump in and start your first note whenever you like. If anything feels off or you get stuck, just reply to this email and we'll help out.")}
    `)}
    ${signOff("You got this email because you created a Free Auth account with this address.")}
  `;

  return createEmailWrapper(`Welcome, ${safeName}`, content);
};

export const passwordResetEmailTemplate = (name, resetURL) => {
  const safeName = escapeHtml(name);
  const content = `
    ${wordmark}
    ${body(`
      ${paragraph(`Hi ${safeName},`)}
      ${paragraph("Someone asked to reset the password on your Free Auth account. If that was you, pick a new one here:")}
      ${button(resetURL, "Choose a new password")}
      ${paragraph("The link works for the next hour. If you didn't ask for this, nothing to worry about — your password stays the same.")}
    `)}
    ${signOff("You got this email because a password reset was requested for your Free Auth account.")}
  `;

  return createEmailWrapper("Reset your password", content);
};

export const PASSWORD_RESET_SUCCESSTemplate = (name, message) => {
  const safeName = escapeHtml(name);
  const content = `
    ${wordmark}
    ${body(`
      ${paragraph(`Hi ${safeName},`)}
      ${paragraph("Your password has been changed, and you can log in with the new one now.")}
      ${message ? paragraph(message) : ""}
      ${button(`${CLIENT_URL}/login`, "Log in")}
      ${paragraph("If this wasn't you, reply to this email straight away so we can help you lock things down.")}
    `)}
    ${signOff("You got this email because the password on your Free Auth account was changed.")}
  `;

  return createEmailWrapper("Password changed", content);
};
