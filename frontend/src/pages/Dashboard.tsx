import React from "react";
import { useNavigate, Outlet, Link, useLocation } from "react-router-dom";

// Layout Component matching Medeva Mint Design
const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#F8F9FE" }}>
      {/* Sidebar - Slim & Clean */}
      <aside style={{
        width: "240px",
        backgroundColor: "white",
        borderRight: "1px solid #f0f0f0",
        display: "flex",
        flexDirection: "column",
        padding: "1.5rem 1rem",
        height: "100vh",
        position: "sticky",
        top: 0,
        zIndex: 100, // Ensure it's above other content
        boxShadow: "2px 0 5px rgba(0,0,0,0.05)"
      }}>
        {/* Logo Area */}
        <div style={{ marginBottom: "3rem", paddingLeft: "1rem", fontWeight: "bold", fontSize: "1.2rem", color: "#333", display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "8px", height: "30px", backgroundColor: "#00B5D8", borderRadius: "4px" }}></div>
          Klinik Rohima
        </div>

        {/* Navigation */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <SidebarItem to="/dashboard" label="Dashboard" active={isActive("/dashboard")} icon="📊" />
          {/* Using Emoji as clean substitute for icons to keep it dependency-free */}

          {user.role === 'admin' && (
            <SidebarItem to="/employees" label="Data Karyawan" active={isActive("/employees")} icon="👥" />
          )}
        </nav>

        <div style={{ marginTop: "auto" }}>
          <button onClick={handleLogout} style={{
            width: "100%",
            padding: "0.8rem",
            backgroundColor: "#FFF0F0",
            color: "#E74C3C",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px"
          }}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>

        {/* Topbar */}
        <header style={{
          height: "80px",
          backgroundColor: "white",
          borderBottom: "1px solid #f0f0f0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 2rem"
        }}>
          {/* Center Brand? Or just spacer per design which shows 'Medeva Mint' center */}
          <div style={{ fontWeight: "bold", fontSize: "1.2rem", color: "#00B5D8" }}>
            ➕ Medeva<span style={{ color: "#333" }}>Mint</span>
          </div>

          {/* Profile Section */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ position: "relative" }}>
              <span style={{ fontSize: "1.5rem" }}>🔔</span>
              <span style={{ position: "absolute", top: "-5px", right: "-5px", background: "red", color: "white", fontSize: "0.7rem", padding: "2px 5px", borderRadius: "50%" }}>13</span>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: "bold", fontSize: "0.9rem" }}>Klinik Rohima</div>
              <div style={{ fontSize: "0.8rem", color: "#888" }}>{user.username} ({user.role})</div>
            </div>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "#333", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>
              +
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div style={{ padding: "2rem", overflowY: "auto" }}>
          {children}
        </div>
      </main>
    </div>
  );
};

// Helper Component for Sidebar
const SidebarItem = ({ to, label, active, icon }: any) => (
  <Link to={to} style={{
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    borderRadius: "12px",
    textDecoration: "none",
    color: active ? "#00B5D8" : "#888",
    backgroundColor: active ? "#E0F7FA" : "transparent",
    fontWeight: active ? "600" : "500",
    borderLeft: active ? "4px solid #00B5D8" : "4px solid transparent",
    transition: "all 0.2s"
  }}>
    <span>{icon}</span> {label}
  </Link>
);


const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h2 style={{ margin: 0, color: "#333" }}>Dashboard</h2>
        <button style={{ padding: "8px 16px", borderRadius: "8px", border: "1px solid #ddd", background: "white", color: "#666", cursor: "pointer" }}>
          ⚙️ Atur Widget
        </button>
      </div>

      {/* Top Cards Section */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem", marginBottom: "2rem" }}>
        <StatCard
          icon="👥"
          title="Kunjungan Asuransi"
          value="0"
          desc="Tidak ada penambahan jumlah Kunjungan Asuransi pada daftar Kunjungan Asuransi klinik anda"
        />
        <StatCard
          icon="🏥"
          title="Kunjungan BPJS"
          value="50"
          desc="Terdapat penambahan jumlah Kunjungan BPJS sebanyak 50 pada daftar Kunjungan BPJS klinik anda"
        />
        <StatCard
          icon="🧑‍⚕️"
          title="Kunjungan Umum"
          value="2"
          desc="Terdapat penambahan jumlah Kunjungan Umum sebanyak 2 pada daftar Kunjungan Umum klinik anda"
        />
      </div>

      {/* Bottom Section: Chart & Calendar */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.5rem" }}>

        {/* Chart Card */}
        <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span style={{ fontSize: "1.2rem", color: "#007bff" }}>📊</span>
              <h3 style={{ margin: 0, fontSize: "1rem" }}>Jumlah Kunjungan</h3>
            </div>
            <div style={{ fontSize: "0.8rem", padding: "4px 8px", border: "1px solid #eee", borderRadius: "6px" }}>Hari ini ⌄</div>
          </div>

          <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "2rem" }}>Terdapat total <strong style={{ color: "#00B5D8" }}>52 kunjungan</strong> dalam Hari ini.</p>

          {/* Legend */}
          <div style={{ display: "flex", gap: "20px", justifyContent: "flex-end", marginBottom: "1rem", fontSize: "0.8rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: 8, height: 8, background: "#2196F3", borderRadius: 4 }}></div> Laki-laki</div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: 8, height: 8, background: "#E91E63", borderRadius: 4 }}></div> Perempuan</div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: 8, height: 8, background: "#FF9800", borderRadius: 4 }}></div> Lainnya</div>
          </div>

          {/* Custom CSS Bar Chart Implementation */}
          <div style={{ height: "250px", display: "flex", alignItems: "flex-end", justifyContent: "space-around", paddingBottom: "20px", borderBottom: "1px solid #eee" }}>
            {/* Y Axis Labels (Mock) */}
            {/* Just visual bars */}
            <BarGroup time="00:00 - 04:00" h1={5} h2={2} h3={0} />
            <BarGroup time="04:00 - 08:00" h1={8} h2={4} h3={0} />
            <BarGroup time="08:00 - 12:00" h1={80} h2={60} h3={30} strong />
            <BarGroup time="12:00 - 16:00" h1={15} h2={25} h3={10} />
            <BarGroup time="16:00 - 20:00" h1={5} h2={5} h3={0} />
            <BarGroup time="20:00 - 24:00" h1={5} h2={2} h3={0} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-around", marginTop: "10px", color: "#999", fontSize: "0.7rem" }}>
            <span>00:00 - 04:00</span>
            <span>04:00 - 08:00</span>
            <span>08:00 - 12:00</span>
            <span>12:00 - 16:00</span>
            <span>16:00 - 20:00</span>
            <span>20:00 - 24:00</span>
          </div>
        </div>

        {/* Calendar Card */}
        <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "1.5rem" }}>
            <span style={{ fontSize: "1.2rem", color: "#007bff" }}>🗓️</span>
            <h3 style={{ margin: 0, fontSize: "1rem" }}>Jadwal Jaga</h3>
          </div>

          <h4 style={{ margin: "0 0 1.5rem 0" }}>OKTOBER 2025</h4>

          {/* Calendar Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center", gap: "10px", fontSize: "0.9rem" }}>
            {["SEN", "SEL", "RAB", "KAM", "JUM", "SAB", "MIN"].map(day => <div key={day} style={{ color: "#888", fontSize: "0.7rem" }}>{day}</div>)}

            {/* Empty slots */}
            <div /> <div />

            {/* Days */}
            {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
              <div key={day} style={{
                padding: "6px",
                cursor: "pointer",
                color: [5, 12, 19, 26].includes(day) ? "#E91E63" : "#333", // Simulate Sundays
                position: "relative"
              }}>
                {day}
                {[1, 8, 15, 22, 29].includes(day) && <div style={{ width: 4, height: 4, background: "#2196F3", borderRadius: "50%", margin: "2px auto 0" }}></div>}
                {[5, 12, 19, 26].includes(day) && <div style={{ width: 4, height: 4, background: "#E91E63", borderRadius: "50%", margin: "2px auto 0" }}></div>}
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", fontSize: "0.8rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: 15, height: 4, background: "#2196F3", borderRadius: 2 }}></div>
              30 Jadwal Jaga
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: 15, height: 4, background: "#FFEB3B", borderRadius: 2 }}></div>
              0 Jadwal Pengganti
            </div>
          </div>
        </div>

      </div>

    </DashboardLayout>
  );
};

const StatCard = ({ icon, title, value, desc }: any) => (
  <div style={{ backgroundColor: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <span style={{ fontSize: "1.2rem", color: "#007bff" }}>{icon}</span>
        <h3 style={{ margin: 0, fontSize: "1rem", color: "#333" }}>{title}</h3>
      </div>
      <div style={{ fontSize: "0.8rem", padding: "4px 8px", border: "1px solid #eee", borderRadius: "6px", color: "#666", height: "fit-content" }}>Hari ini ⌄</div>
    </div>
    <div style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "0.5rem" }}>{value}</div>
    <p style={{ margin: 0, fontSize: "0.8rem", color: "#888", lineHeight: "1.4" }}>{desc}</p>
  </div>
);

const BarGroup = ({ h1, h2, h3, strong }: any) => (
  <div style={{ display: "flex", gap: "4px", alignItems: "flex-end", height: "100%" }}>
    <div style={{ width: "6px", height: `${h1}%`, backgroundColor: "#2196F3", borderRadius: "3px" }}></div>
    <div style={{ width: "6px", height: `${h2}%`, backgroundColor: "#E91E63", borderRadius: "3px" }}></div>
    {h3 > 0 && <div style={{ width: "6px", height: `${h3}%`, backgroundColor: "#FF9800", borderRadius: "3px" }}></div>}
  </div>
);

export default Dashboard;
export { DashboardLayout };
