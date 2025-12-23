const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { users } = require("../utils/mockData");

const SECRET_KEY = "SECRET_TEST_KEY_CHANGE_ME_IN_PROD";

const login = (username, password) => {
  const user = users.find((u) => u.username === username);
  
  if (!user) {
    throw new Error("User not found");
  }

  const passwordIsValid = bcrypt.compareSync(password, user.password);
  
  if (!passwordIsValid) {
    throw new Error("Invalid password");
  }

  const token = jwt.sign(
    { id: user.id, role: user.role, username: user.username },
    SECRET_KEY,
    { expiresIn: "24h" }
  );

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
    },
  };
};

module.exports = {
  login,
  SECRET_KEY, // Exporting for middleware use if needed, though middleware usually has its own config
};
