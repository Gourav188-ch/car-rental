const jwt = require("jsonwebtoken");
const User = require("../models/User");

// 🔐 Protected route - sirf login wale users ke liye
const protect = async (req, res, next) => {
  let token;

  try {
    // Token header se nikalo
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      // Token verify karo
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // User ko request mein attach karo (password bina)
      req.user = await User.findById(decoded.id);

      next();
    } else {
      res.status(401);
      throw new Error("Not authorized, no token");
    }
  } catch (error) {
    res.status(401);
    throw new Error("Not authorized, token failed");
  }
};

// 👑 Admin route - sirf admin ke liye
const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403);
    throw new Error("Not authorized as admin");
  }
};

module.exports = { protect, admin };