import rateLimit from "express-rate-limit";

const limiter = ({ windowMs, limit, message, skipSuccessfulRequests = false, requestWasSuccessful }) =>
    rateLimit({
        windowMs,
        limit,
        skipSuccessfulRequests,
        // Lets a limiter decide what counts as a "successful" request, so the
        // budget is only spent on the traffic it actually cares about.
        ...(requestWasSuccessful ? { requestWasSuccessful } : {}),
        standardHeaders: true,
        legacyHeaders: false,
        handler: (req, res) => {
            res.status(429).json({ success: false, message });
        }
    });

// Brute-force protection for sign-in. Only a genuine credential failure (401)
// counts against the budget. Successful logins, validation errors and
// "please verify your email" responses never lock a user out.
export const loginLimiter = limiter({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    requestWasSuccessful: (req, res) => res.statusCode !== 401,
    message: "too many login attempts, please try again in 15 minutes"
});

// Caps account creation from one IP. Signup is unauthenticated and sends an
// email, so without this it can be abused to spam inboxes and create junk.
export const signupLimiter = limiter({
    windowMs: 60 * 60 * 1000,
    limit: 20,
    message: "too many accounts created from this IP, please try again later"
});

// Caps how often a password-reset email can be requested from one IP.
export const forgotPasswordLimiter = limiter({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    message: "too many password reset requests, please try again later"
});

// Caps guesses against the 6-digit email verification code.
export const codeLimiter = limiter({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: "too many attempts, please try again in 15 minutes"
});
