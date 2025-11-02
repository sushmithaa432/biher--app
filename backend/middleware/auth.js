const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_jwt_secret_key_change_this_in_production");
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

const studentAuth = (req, res, next) => {
  authMiddleware(req, res, () => {
    if (req.user.userType !== "student") {
      return res.status(403).json({ error: "Only students can access this resource" });
    }
    next();
  });
};

const facultyAuth = (req, res, next) => {
  authMiddleware(req, res, () => {
    if (req.user.userType !== "faculty") {
      return res.status(403).json({ error: "Only faculty can access this resource" });
    }
    next();
  });
};

module.exports = { authMiddleware, studentAuth, facultyAuth };
