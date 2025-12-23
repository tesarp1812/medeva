const { employees } = require("../utils/mockData");

const crypto = require("crypto");

const getAllEmployees = (query = {}) => {
  let { q, page = 1, limit = 10, status } = query;
  
  // 1. Calculate Status Dynamically based on Contract
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let result = employees.map(e => {
      let derivedStatus = "Aktif";
      // If contractEnd exists and is passed
      if (e.contractEnd) {
          const end = new Date(e.contractEnd);
          // If contract end is BEFORE today, they are Non-Aktif
          if (end < today) {
              derivedStatus = "Non-Aktif";
          }
      } else {
          derivedStatus = e.status || "Aktif";
      }
      // Assuming 'status' field in object might be stale, we overwrite/augment it
      return { ...e, status: derivedStatus };
  });

  // Filter by Status (Case Insensitive)
  if (status && status.toUpperCase() !== "SEMUA") {
      const targetStatus = status.trim().toUpperCase(); 
      result = result.filter(e => e.status && e.status.toUpperCase() === targetStatus);
  }

  // Search (fullName or username)
  if (q) {
    const lowerQ = q.toLowerCase();
    result = result.filter(e => 
      (e.fullName && e.fullName.toLowerCase().includes(lowerQ)) ||
      (e.username && e.username.toLowerCase().includes(lowerQ))
    );
  }

  // Sorting (Newest first by createdAt if available, else standard sort?)
  // UUIDs are not sortable by value linearly like integers. Use createdAt.
  result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Pagination
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  
  const paginatedResult = result.slice(startIndex, endIndex);

  return {
    data: paginatedResult,
    total: result.length,
    page: pageNum,
    totalPages: Math.ceil(result.length / limitNum)
  };
};

const createEmployee = (data) => {
  const { 
    fullName, nik, gender, birthPlace, birthDate, phone, 
    province, city, district, subDistrict, address, postalCode,
    username, email, password,
    roles, 
    contractStart, contractEnd, maritalStatus,
    position, department 
  } = data;
  
  const now = new Date().toISOString();

  const newEmployee = {
    id: crypto.randomUUID(),
    fullName, nik, gender, birthPlace, birthDate, phone, 
    address: { province, city, district, subDistrict, street: address, postalCode },
    username, email,  password, 
    roles: Array.isArray(roles) ? roles : [roles],
    contractStart, contractEnd, maritalStatus,
    position: position || (Array.isArray(roles) ? roles.join(", ") : roles), 
    department: department || "General",
    avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}`,
    status: "Aktif",
    createdAt: now,
    updatedAt: now
  };
  
  employees.push(newEmployee);
  return newEmployee;
};

const updateEmployee = (id, data) => {
  // UUID comparison is string based
  const index = employees.findIndex(e => e.id === id);
  if (index === -1) return null;

  const employee = employees[index];
  
  // Merge updates
  const updatedEmployee = {
    ...employee,
    ...data,
    address: { 
        ...employee.address,
        ...(data.address && typeof data.address !== 'string' ? data.address : { street: data.address })
    },
    roles: data.roles ? (Array.isArray(data.roles) ? data.roles : [data.roles]) : employee.roles,
    updatedAt: new Date().toISOString()
  };

  if (data.fullName) updatedEmployee.avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(data.fullName)}`;

  // Allow "flattening" address fields back if sent individually
  if (data.province) updatedEmployee.address.province = data.province;
  if (data.city) updatedEmployee.address.city = data.city;
  
  employees[index] = updatedEmployee;
  return updatedEmployee;
};



module.exports = {
  getAllEmployees,
  createEmployee,
  updateEmployee
};
