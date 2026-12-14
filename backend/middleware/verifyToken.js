import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const verifyToken = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized - no token provided"
        });
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Re-check the token against the user so a bumped tokenVersion
        // (password reset, logout-everywhere) invalidates old tokens.
        const user = await User.findById(decoded.userId);
        if (!user || (user.tokenVersion ?? 0) !== (decoded.tokenVersion ?? 0)) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized - session is no longer valid"
            });
        }

        req.userId = decoded.userId;
        next();
        
    } catch (error) {
        // jwt.verify throws for malformed or expired tokens — that's a client
        // problem, not a server one.
        return res.status(401).json({
            success: false,
            message: "Unauthorized - invalid or expired token"
        });
    }
}
