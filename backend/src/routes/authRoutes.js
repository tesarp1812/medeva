const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { verifyToken } = require("../middlewares/authMiddleware");

router.post("/login", authController.login);
router.get("/profile", verifyToken, authController.getProfile); // Moved profile here as it relates to auth content usually, or user routes.

module.exports = router;
