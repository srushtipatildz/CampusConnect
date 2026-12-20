export const authorizeRoles = (...roles) => {
    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {
            console.log("Access Denied: Insufficient Permissions");

            return res.status(403).json({
                message: "You do not have permission to access this resource"
            });
        }

        next();
    };
};