const employeeService = require("../services/employeeService");

const getEmployees = (req, res, next) => {
  try {
    const { q, page, limit, status } = req.query;
    const result = employeeService.getAllEmployees({ q, page, limit, status });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const addEmployee = (req, res, next) => {
  try {
    const data = req.body;
    if (!data.fullName || !data.username) {
      return res.status(400).json({ message: "Full Name and Username are required" });
    }
    const newEmployee = employeeService.createEmployee(data);
    res.status(201).json(newEmployee);
  } catch (error) {
    next(error);
  }
};

const updateEmployee = (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.body;
    
    const updated = employeeService.updateEmployee(id, data);
    if (!updated) {
        return res.status(404).json({ message: "Employee not found" });
    }
    
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getEmployees,
  addEmployee,
  updateEmployee
};
