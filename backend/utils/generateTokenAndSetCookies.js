import jwt from 'jsonwebtoken';

// Takes the whole user so the token can carry the current tokenVersion,
// letting the server revoke sessions later (see verifyToken.js).
const generateTokenAndSetCookies = (res, user) => {
    const token = jwt.sign(
        { userId: user._id, tokenVersion: user.tokenVersion ?? 0 },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return token;
};

export default generateTokenAndSetCookies;
