const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");
const { verifyToken, checkRole } = require("../middlewares/authMiddleware");

// Get all (Protected)
router.get("/", verifyToken, employeeController.getEmployees);

// Add new (Admin only)
router.post("/", verifyToken, checkRole("admin"), employeeController.addEmployee);

// Update existing (Admin only)
router.put("/:id", verifyToken, checkRole("admin"), employeeController.updateEmployee);

module.exports = router;
