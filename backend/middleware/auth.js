const { verifyToken } = require("../utils/jwt");

function authenticateToken(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.redirect("/auth/login");
    }
    try {
        const user = verifyToken(token);
        req.user = user; // set user info in request
        next();
    } catch (err) {
        return res.status(401).json({ message: "Unauthorized" });
    }
}

module.exports = { authenticateToken };
