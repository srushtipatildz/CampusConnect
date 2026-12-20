import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    try {
        const token = req.cookies?.token;

        // Check token
        if (!token) {
            console.log("Access Denied: No authentication token");

            return res.status(401).json({
                message: "Not authorized. Please login."
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user information to request
        req.user = decoded;

        console.log("Authenticated User:", decoded.userId);

        next();

    } catch (error) {
        console.log("Authentication Failed:", error.message);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};