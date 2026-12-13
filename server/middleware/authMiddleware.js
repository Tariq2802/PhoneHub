
const adminAuth = require("../config/firebaseAdmin");

const verifyFirebaseToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication required. Please login."
            });
        }

        const token = authHeader.split(" ")[1];

        const decodedToken = await adminAuth.verifyIdToken(token);

        req.user = decodedToken;

        next();

    } catch (error) {
        console.error("Firebase authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token."
        });
    }
};

module.exports = verifyFirebaseToken;
