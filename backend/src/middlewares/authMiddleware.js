const jwt = require("jsonwebtoken");

// Ideally this should be in an env config file, but for test scope:
const SECRET_KEY = "SECRET_TEST_KEY_CHANGE_ME_IN_PROD"; 

const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Malformed token" });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Failed to authenticate token" });
    }
    req.user = decoded;
    next();
  });
};

const checkRole = (role) => {
  return (req, res, next) => {
    if (req.user && req.user.role === role) {
      next();
    } else {
      res.status(403).json({ message: "Access forbidden: Insufficient rights" });
    }
  };
};

module.exports = {
  verifyToken,
  checkRole,
};
