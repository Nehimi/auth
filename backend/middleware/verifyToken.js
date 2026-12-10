import jwt from "jsonwebtoken";
export const verifyToken = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized - no token provided"
        });
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized - invalid token"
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
