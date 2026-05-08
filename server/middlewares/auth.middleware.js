import JWT from "jsonwebtoken";

export const requirelogin = async (req, res, next) => {
    try {
        let token = req.cookies?.token || req.headers.authorization;

        if (token && token.startsWith("Bearer ")) {
            token = token.split(" ")[1];
        }

        if (!token) {
            return res.status(401).send({
                success: false,
                message: "Unauthorized Access: No token provided",
            });
        }

        const decode = JWT.verify(token, process.env.JWT_SECRET);
        req.user = decode;
        next();
    } catch (error) {
        console.log("Auth Middleware Error:", error.message);
        return res.status(401).send({
            success: false,
            message: "Unauthorized Access",
        });
    }
};

