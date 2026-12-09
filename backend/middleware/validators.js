import { body, validationResult } from "express-validator";

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: errors.array()[0].msg
        });
    }
    next();
};

export const signupRules = [
    body("name").trim().notEmpty().withMessage("name is required")
        .isLength({ min: 2, max: 50 }).withMessage("name must be between 2 and 50 characters"),
    body("email").trim().isEmail().withMessage("a valid email is required"),
    body("password").isLength({ min: 8 }).withMessage("password must be at least 8 characters"),
    validate
];

export const loginRules = [
    body("email").trim().isEmail().withMessage("a valid email is required"),
    body("password").notEmpty().withMessage("password is required"),
    validate
];

export const emailRules = [
    body("email").trim().isEmail().withMessage("a valid email is required"),
    validate
];

export const codeRules = [
    body("code").isLength({ min: 6, max: 6 }).withMessage("the verification code is 6 digits")
        .isNumeric().withMessage("the verification code is 6 digits"),
    validate
];

export const resetPasswordRules = [
    body("password").isLength({ min: 8 }).withMessage("password must be at least 8 characters"),
    validate
];
