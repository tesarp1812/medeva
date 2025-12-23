import React, { useEffect, useState } from "react";
import { DashboardLayout } from "./Dashboard";
import api from "../services/api";
import * as yup from "yup";

interface Employee {
  id: string; // Changed to string for UUID
  fullName: string; // Changed from name
  nik: string;
  position?: string;
  department?: string; // Changed from division
  status?: string;
  roles?: string[];
  username: string;
  email?: string;
  avatarUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Validation Schema
const employeeSchema = yup.object().shape({
  fullName: yup.string().required("Nama Lengkap wajib diisi").min(3, "Nama minimal 3 karakter"),
  nik: yup.string().required("NIK wajib diisi").matches(/^[0-9]+$/, "NIK harus berupa angka"),
  username: yup.string().required("Username wajib diisi").matches(/^[a-zA-Z0-9]+$/, "Username harus alfanumerik").min(3, "Username minimal 3 karakter").max(30, "Username maksimal 30 karakter"),
  email: yup.string().email("Format email tidak valid").required("Email wajib diisi"),
  // ... other validations
});

const Employees: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Pagination State
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [activeTab, setActiveTab] = useState("SEMUA");

  // Edit State
  const [editingId, setEditingId] = useState<string | null>(null); // string for UUID

  // Form State
  const initialFormState = {
    fullName: "", nik: "", gender: "", birthPlace: "", birthDate: "", phone: "",
    province: "", city: "", district: "", subDistrict: "", address: "", postalCode: "",
    username: "", email: "", password: "",
    position: "", department: "",
    roles: [] as string[],
    contractStart: "", contractEnd: "", maritalStatus: ""
  };
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState<any>({});

  // ... (Debounce Effect same)

  // Fetch Data
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await api.get("/employees", {
        params: {
          q: debouncedSearch,
          page: page,
          limit: 10,
          status: activeTab === "SEMUA" ? undefined : activeTab
        }
      });
      if (res.data.data) {
        setEmployees(res.data.data);
        setTotalPages(res.data.totalPages || 1);
      } else {
        setEmployees(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch employees", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [debouncedSearch, page, activeTab]);

  // ... (Input Change Handlers same)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev: any) => ({ ...prev, [name]: null }));
    }
  };

  const handleCheckboxChange = (role: string) => {
    setFormData(prev => {
      const roles = prev.roles.includes(role)
        ? prev.roles.filter(r => r !== role)
        : [...prev.roles, role];
      return { ...prev, roles };
    });
  };

  const handleEditClick = (emp: any) => {
    setEditingId(emp.id);
    setFormData({
      fullName: emp.fullName || "",
      nik: emp.nik || "",
      gender: emp.gender || "",
      birthPlace: emp.birthPlace || "",
      birthDate: emp.birthDate ? emp.birthDate.split('T')[0] : "",
      phone: emp.phone || "",
      province: emp.address?.province || "",
      city: emp.address?.city || "",
      district: emp.address?.district || "",
      subDistrict: emp.address?.subDistrict || "",
      address: emp.address?.street || "",
      postalCode: emp.address?.postalCode || "",
      username: emp.username || "",
      email: emp.email || "",
      password: "",
      position: emp.position || "",
      department: emp.department || emp.division || "",
      roles: emp.roles || [],
      contractStart: emp.contractStart || "",
      contractEnd: emp.contractEnd || "",
      maritalStatus: emp.maritalStatus || ""
    });
    setErrors({});
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialFormState);
    setErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Validate
      await employeeSchema.validate(
        { ...formData, isEdit: !!editingId },
        { abortEarly: false }
      );

      if (editingId) {
        await api.put(`/employees/${editingId}`, formData);
        alert("Karyawan berhasil diperbarui");
        handleCancelEdit();
      } else {
        await api.post("/employees", formData);
        alert("Karyawan berhasil ditambahkan");
        handleCancelEdit();
      }
      fetchEmployees();
    } catch (err: any) {
      // ... existing error logic
      if (err.inner) {
        const newErrors: any = {};
        err.inner.forEach((error: any) => {
          newErrors[error.path] = error.message;
        });
        setErrors(newErrors);
      } else {
        console.error(err);
        alert("Gagal menyimpan data");
      }
    }
  };

  return (
    <DashboardLayout>
      <div style={{ display: "flex", gap: "2rem", height: "calc(100vh - 120px)" }} className="employee-page-container">

        {/* LEFT PANEL: LIST */}
        <div style={{ flex: 1, backgroundColor: "white", borderRadius: "12px", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ padding: "1.5rem", borderBottom: "1px solid #eee" }}>
            <h3 style={{ margin: "0 0 1rem 0" }}>DATA KARYAWAN</h3>

            {/* Tabs */}
            <div style={{ display: "flex", backgroundColor: "#f4f4f4", borderRadius: "8px", padding: "4px", marginBottom: "1rem" }}>
              {[
                { label: "SEMUA", value: "SEMUA" },
                { label: "AKTIF", value: "Aktif" },
                { label: "NON-AKTIF", value: "Non-Aktif" }
              ].map(tab => (
                <div key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  style={{
                    flex: 1,
                    textAlign: "center",
                    padding: "8px",
                    cursor: "pointer",
                    backgroundColor: activeTab === tab.value ? "white" : "transparent",
                    borderRadius: "6px",
                    fontWeight: activeTab === tab.value ? "bold" : "normal",
                    boxShadow: activeTab === tab.value ? "0 2px 4px rgba(0,0,0,0.05)" : "none",
                    fontSize: "0.8rem"
                  }}>
                  {tab.label}
                </div>
              ))}
            </div>

            {/* Search */}
            <div style={{ position: "relative" }}>
              <input
                type="text"
                placeholder="Pencarian (Nama / Username)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }}
              />
              <span style={{ position: "absolute", right: "10px", top: "10px", color: "#00B5D8" }}>🔍</span>
            </div>
          </div>

          {/* List Items */}
          <div style={{ flex: 1, overflowY: "auto", padding: "1rem" }}>
            {loading ? <div style={{ textAlign: "center", padding: "1rem" }}>Loading...</div> : employees.map((emp, idx) => (
              <div key={emp.id}
                onClick={() => handleEditClick(emp)}
                style={{
                  display: "flex", alignItems: "center", padding: "1rem 0", borderBottom: "1px solid #f9f9f9", cursor: "pointer",
                  backgroundColor: editingId === emp.id ? "#F0F9FF" : "white"
                }}>
                <div style={{ color: "#888", marginRight: "1rem", width: "20px" }}>{idx + 1 + ((page - 1) * 10)}</div>

                {/* Avatar */}
                <img src={emp.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(emp.fullName || "User")}`}
                  alt="Avatar"
                  style={{ width: "40px", height: "40px", borderRadius: "50%", marginRight: "1rem", objectFit: "cover" }}
                />

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: "bold", color: "#333" }}>{emp.fullName ? emp.fullName.toUpperCase() : "NO NAME"}</div>
                  <div style={{ fontSize: "0.8rem", color: "#888", marginTop: "4px" }}>
                    {emp.roles && emp.roles.length > 0 ? emp.roles.join(", ") : emp.position}
                    {emp.department && ` • ${emp.department}`}
                  </div>
                  <div style={{ marginTop: "4px" }}>
                    <span style={{ backgroundColor: emp.status === "Non-Aktif" ? "#FFEBEE" : "#E8F5E9", color: emp.status === "Non-Aktif" ? "#D32F2F" : "#2E7D32", padding: "2px 8px", borderRadius: "4px", fontSize: "0.7rem", fontWeight: "bold" }}>
                      {emp.status || "Aktif"}
                    </span>
                  </div>
                </div>
                <button style={{ width: "30px", height: "30px", borderRadius: "50%", border: "none", backgroundColor: "#00B5D8", color: "white", cursor: "pointer" }}>→</button>
              </div>
            ))}
          </div>
          {/* Pagination same */}
          <div style={{ padding: "1rem", borderTop: "1px solid #eee", textAlign: "center", color: "#888", fontSize: "0.8rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} style={{ border: "none", background: "none", cursor: "pointer", color: page === 1 ? "#ccc" : "#00B5D8" }}>&lt; Prev</button>
            <span>Page {page} of {totalPages}</span>
            <button disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))} style={{ border: "none", background: "none", cursor: "pointer", color: page >= totalPages ? "#ccc" : "#00B5D8" }}>Next &gt;</button>
          </div>
        </div>

        {/* RIGHT PANEL: FORM */}
        <div style={{ flex: 2, backgroundColor: "white", borderRadius: "12px", padding: "2rem", overflowY: "auto", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
            <h3 style={{ margin: 0 }}>{editingId ? "EDIT KARYAWAN" : "FORM TAMBAH KARYAWAN"}</h3>
            {editingId && <button onClick={handleCancelEdit} style={{ padding: "0.5rem 1rem", fontSize: "0.8rem", color: "#E53935", border: "1px solid #E53935", background: "white", borderRadius: "4px", cursor: "pointer" }}>Batal Edit</button>}
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }} className="form-grid">

              {/* Column 1 */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <FormGroup label="Nama Lengkap *" name="fullName" value={formData.fullName} onChange={handleInputChange} error={errors.fullName} />
                <FormGroup label="NIK *" name="nik" value={formData.nik} onChange={handleInputChange} error={errors.nik} />


                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: "500" }}>Jenis Kelamin</label>
                  <div style={{ display: "flex", gap: "1rem" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "5px" }}><input type="radio" name="gender" value="Laki-laki" checked={formData.gender === "Laki-laki"} onChange={handleInputChange} /> Laki-laki</label>
                    <label style={{ display: "flex", alignItems: "center", gap: "5px" }}><input type="radio" name="gender" value="Perempuan" checked={formData.gender === "Perempuan"} onChange={handleInputChange} /> Perempuan</label>
                  </div>
                </div>

                <FormGroup label="Tempat Lahir *" name="birthPlace" value={formData.birthPlace} onChange={handleInputChange} />
                <FormGroup label="Tanggal Lahir *" name="birthDate" type="date" value={formData.birthDate} onChange={handleInputChange} />
                <FormGroup label="No. Telepon" name="phone" value={formData.phone} onChange={handleInputChange} />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <FormGroup label="Provinsi" name="province" value={formData.province} onChange={handleInputChange} />
                  <FormGroup label="Kota / Kabupaten" name="city" value={formData.city} onChange={handleInputChange} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <FormGroup label="Kecamatan" name="district" value={formData.district} onChange={handleInputChange} />
                  <FormGroup label="Kelurahan" name="subDistrict" value={formData.subDistrict} onChange={handleInputChange} />
                </div>

                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: "500" }}>Detail Alamat</label>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ddd", minHeight: "80px" }}></textarea>
                </div>
                <FormGroup label="Kode Pos" name="postalCode" value={formData.postalCode} onChange={handleInputChange} />

                <button type="button" onClick={handleCancelEdit} style={{ padding: "0.8rem", width: "100px", border: "1px solid #FFCDD2", color: "#E53935", background: "white", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>Reset</button>
              </div>

              {/* Column 2 */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <FormGroup label="Username *" name="username" value={formData.username} onChange={handleInputChange} error={errors.username} />
                <FormGroup label="Email *" name="email" type="email" value={formData.email} onChange={handleInputChange} error={errors.email} />
                <FormGroup label={editingId ? "Password (Isi utk ubah)" : "Password *"} name="password" type="password" value={formData.password} onChange={handleInputChange} error={errors.password} />

                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: "500" }}>Tipe *</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", fontSize: "0.9rem" }}>
                    {["Resepsionis", "Manager", "Purchasing", "Keuangan", "Kasir", "Farmasi", "Laboran", "Perawat", "Bidan", "Dokter", "Lainnya"].map(role => (
                      <label key={role} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                        <input type="checkbox" checked={formData.roles.includes(role)} onChange={() => handleCheckboxChange(role)} /> {role}
                      </label>
                    ))}
                  </div>
                </div>

                <FormGroup label="Tanggal Mulai Kontrak" name="contractStart" type="date" value={formData.contractStart} onChange={handleInputChange} />
                <FormGroup label="Tanggal Selesai Kontrak" name="contractEnd" type="date" value={formData.contractEnd} onChange={handleInputChange} />

                <div>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: "500" }}>Status Menikah</label>
                  <select name="maritalStatus" value={formData.maritalStatus} onChange={handleInputChange} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }}>
                    <option value="">Select...</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                  </select>
                </div>

                <div style={{ marginTop: "auto", textAlign: "right" }}>
                  <button type="submit" style={{ padding: "0.8rem 2rem", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>
                    {editingId ? "Perbarui" : "Simpan"}
                  </button>
                </div>
              </div>

            </div>
          </form>
        </div>

        {/* Style for Responsive */}
        <style>{`
          @media (max-width: 768px) {
            .employee-page-container {
               flex-direction: column;
               height: auto !important;
            }
            .form-grid {
               grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </DashboardLayout>
  );
};

const FormGroup = ({ label, type = "text", error, ...props }: any) => (
  <div>
    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", fontWeight: "500" }}>{label}</label>
    <div style={{ display: "flex", flexDirection: "column" }}>
      <input type={type} {...props} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid " + (error ? "red" : "#ddd") }} />
      {error && <span style={{ color: "red", fontSize: "0.8rem", marginTop: "4px" }}>{error}</span>}
    </div>
  </div>
);

export default Employees;
