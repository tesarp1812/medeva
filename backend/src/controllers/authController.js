const authService = require("../services/authService");

const login = (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const result = authService.login(username, password);
    res.status(200).json(result);
  } catch (error) {
    if (error.message === "User not found" || error.message === "Invalid password") {
      res.status(401).json({ message: error.message });
    } else {
      next(error);
    }
  }
};

const getProfile = (req, res) => {
  // Logic is simpler here since middleware populates req.user
  res.status(200).json({
    message: "Profile data fetched successfully",
    user: req.user,
  });
};

module.exports = {
  login,
  getProfile,
};
