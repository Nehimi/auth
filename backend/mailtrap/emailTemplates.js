// Email-client-safe templates: table layout + inline styles only.
// Avoid flexbox, grid, 100vh and gradients (Gmail/Outlook strip them).
const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
const MONO = "'Courier New', Courier, monospace";

const BRAND = {
  name: "Liddo Notes",
  primary: "#059669",
  dark: "#0f172a",
  text: "#334155",
  muted: "#64748b",
  border: "#e2e8f0",
  bg: "#f1f5f9",
  panel: "#f8fafc",
  link: "#047857",
};

const paragraph = (html) =>
  `<p style="margin:0 0 18px;color:${BRAND.text};font-size:16px;line-height:1.6;font-family:${FONT};">${html}</p>`;

const createHeader = (emoji, title, subtitle) => `
  <tr>
    <td bgcolor="${BRAND.primary}" style="background-color:${BRAND.primary};padding:36px 32px;text-align:center;">
      <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto;">
        <tr>
          <td width="64" height="64" align="center" valign="middle" bgcolor="#ffffff" style="width:64px;height:64px;border-radius:50%;font-size:28px;line-height:64px;text-align:center;">${emoji}</td>
        </tr>
      </table>
      <h1 style="margin:16px 0 0;color:#ffffff;font-size:24px;font-weight:700;font-family:${FONT};">${title}</h1>
      <p style="margin:8px 0 0;color:#d1fae5;font-size:15px;font-family:${FONT};">${subtitle}</p>
    </td>
  </tr>
`;

const createBody = (inner) => `
  <tr>
    <td style="padding:32px;font-family:${FONT};">
      ${inner}
    </td>
  </tr>
`;

const createCodeBlock = (code) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;">
    <tr>
      <td align="center" style="background-color:${BRAND.panel};border:2px dashed ${BRAND.border};border-radius:12px;padding:24px;">
        <p style="margin:0 0 12px;color:${BRAND.muted};font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;font-family:${FONT};">Verification Code</p>
        <div style="display:inline-block;background-color:#ffffff;border-radius:10px;padding:16px 20px;font-family:${MONO};font-size:32px;font-weight:700;letter-spacing:8px;color:${BRAND.dark};">${code}</div>
      </td>
    </tr>
  </table>
`;

const createButton = (href, label) => `
  <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:8px auto 24px;">
    <tr>
      <td align="center" bgcolor="${BRAND.primary}" style="background-color:${BRAND.primary};border-radius:24px;">
        <a href="${href}" style="display:inline-block;padding:14px 32px;color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;font-family:${FONT};">${label}</a>
      </td>
    </tr>
  </table>
`;

const createAlert = (message) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;">
    <tr>
      <td style="background-color:#fffbeb;border-left:4px solid #f59e0b;border-radius:8px;padding:14px 16px;">
        <p style="margin:0;color:#92400e;font-size:14px;line-height:1.5;font-family:${FONT};">${message}</p>
      </td>
    </tr>
  </table>
`;

const createNotice = (message) => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0;">
    <tr>
      <td style="background-color:${BRAND.panel};border-radius:10px;padding:16px;">
        <p style="margin:0;color:${BRAND.muted};font-size:14px;line-height:1.5;font-family:${FONT};"><strong style="color:${BRAND.text};">Security tip:</strong> ${message}</p>
      </td>
    </tr>
  </table>
`;

const createFooter = () => `
  <tr>
    <td style="background-color:${BRAND.panel};border-top:1px solid ${BRAND.border};padding:28px 32px;text-align:center;font-family:${FONT};">
      <p style="margin:0 0 6px;color:${BRAND.muted};font-size:14px;">Best regards,</p>
      <p style="margin:0 0 18px;color:${BRAND.dark};font-size:15px;font-weight:600;">The ${BRAND.name} Team</p>
      <p style="margin:0;color:#94a3b8;font-size:12px;">&copy; 2026 ${BRAND.name}. All rights reserved.</p>
    </td>
  </tr>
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
  <body style="margin:0;padding:0;background-color:${BRAND.bg};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${BRAND.bg};padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
            ${content}
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
`;

export const verificationEmailTemplate = (name, code) => {
  const content = `
    ${createHeader("🔐", "Verify your email", "Just one more step to get started")}
    ${createBody(`
      ${paragraph(`Hi <strong style="color:${BRAND.dark};">${name}</strong>,`)}
      ${paragraph("Thanks for signing up! Enter the verification code below to confirm your email address:")}
      ${createCodeBlock(code)}
      ${createAlert("This code will expire in <strong>10 minutes</strong> for security reasons.")}
      ${createNotice("If you didn't request this verification, you can safely ignore this email.")}
    `)}
    ${createFooter()}
  `;

  return createEmailWrapper("Verify your email", content);
};

export const welcomeEmailTemplate = (name) => {
  const content = `
    ${createHeader("🎉", `Welcome, ${name}!`, "Your account has been verified")}
    ${createBody(`
      ${paragraph(`Hi <strong style="color:${BRAND.dark};">${name}</strong>,`)}
      ${paragraph(`Your email is verified and your ${BRAND.name} account is ready to use. We're glad to have you on board!`)}
      ${createButton("http://localhost:3000/login", "Get Started")}
      ${createNotice("You can log in anytime with your email and password.")}
    `)}
    ${createFooter()}
  `;

  return createEmailWrapper(`Welcome, ${name}!`, content);
};

export const passwordResetEmailTemplate = (name, resetURL) => {
  const content = `
    ${createHeader("🔑", "Reset your password", "We received a request to reset your password")}
    ${createBody(`
      ${paragraph(`Hi <strong style="color:${BRAND.dark};">${name}</strong>,`)}
      ${paragraph("Click the button below to choose a new password. This link expires in <strong>1 hour</strong>.")}
      ${createButton(resetURL, "Reset Password")}
      ${createAlert("If the button does not work, copy and paste this link into your browser:")}
      <p style="margin:0 0 20px;color:${BRAND.link};font-size:13px;line-height:1.5;font-family:${MONO};word-break:break-all;">${resetURL}</p>
      ${createNotice("If you didn't request a password reset, you can safely ignore this email.")}
    `)}
    ${createFooter()}
  `;

  return createEmailWrapper("Reset your password", content);
};

export const PASSWORD_RESET_SUCCESSTemplate = (name, message) => {
  const content = `
    ${createHeader("✅", "Password reset successful", "Your password has been updated")}
    ${createBody(`
      ${paragraph(`Hi <strong style="color:${BRAND.dark};">${name}</strong>,`)}
      ${paragraph("Your password has been reset successfully. You can now log in with your new password.")}
      ${message ? paragraph(message) : ""}
      ${createButton("http://localhost:3000/login", "Log In")}
      ${createNotice("If you didn't make this change, contact support immediately.")}
    `)}
    ${createFooter()}
  `;

  return createEmailWrapper("Password reset successful", content);
};
