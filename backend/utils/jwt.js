const jwt = require("jsonwebtoken");
const secretKey = process.env.JWT_SECRET || "your_secret_key";

function generateToken(user) {
    return jwt.sign({ id: user.id, email: user.email }, secretKey, { expiresIn: "1d" });
}

function verifyToken(token) {
    return jwt.verify(token, secretKey);
}

module.exports = { generateToken, verifyToken };
