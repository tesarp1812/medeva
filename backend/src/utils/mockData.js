const bcrypt = require("bcryptjs");

const users = [
  {
    id: 1,
    username: "admin",
    password: bcrypt.hashSync("admin123", 8),
    role: "admin",
  },
  {
    id: 2,
    username: "user",
    password: bcrypt.hashSync("user123", 8),
    role: "user",
  },
];

// using crypto for randomUUID if needed

// Actually, let's use a simple helper or check if uuid is allowed. I'll use a placeholder or crypto.
// Using crypto.randomUUID() is safer if node version supports it.
const crypto = require('crypto');

let employees = [
  { 
    id: "550e8400-e29b-41d4-a716-446655440000", 
    fullName: "Fatimah Zahroun Nikmah", 
    username: "fatimah",
    email: "fatimah@test.com",
    phone: "08123456789",
    position: "Purchasing, Manager", 
    department: "Purchasing",
    avatarUrl: "https://ui-avatars.com/api/?name=Fatimah+Zahroun",
    status: "Non-Aktif",
    nik: "1234567890",
    roles: ["Purchasing", "Manager"],
    contractStart: "2018-01-01",
    contractEnd: "2019-01-01", // Past date for Non-Aktif
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440001", 
    fullName: "dr. Galih Satryo Hutomo", 
    username: "galih",
    email: "galih@test.com",
    phone: "08987654321",
    position: "Dokter, Purchasing", 
    department: "Medical",
    avatarUrl: "https://ui-avatars.com/api/?name=Galih+Satryo",
    status: "Aktif",
    nik: "0987654321",
    roles: ["Dokter", "Purchasing"],
    contractStart: "2023-01-01",
    contractEnd: "2025-01-01",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  { 
    id: "550e8400-e29b-41d4-a716-446655440002", 
    fullName: "Dwi Dara Cahayani, S.Farm, Apt", 
    username: "dwidara",
    email: "dwi@test.com",
    phone: "08567890123",
    position: "Purchasing", 
    department: "Pharmacy",
    avatarUrl: "https://ui-avatars.com/api/?name=Dwi+Dara",
    status: "Aktif",
    roles: ["Purchasing"],
    contractStart: "2023-05-01",
    contractEnd: "2026-05-01", // Future
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
];

module.exports = {
  users,
  employees,
};
