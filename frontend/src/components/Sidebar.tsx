import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Klinik Rohima</h3>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/employees">Karyawan</Link>
    </div>
  );
}
