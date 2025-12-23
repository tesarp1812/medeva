export default function EmployeeForm() {
  return (
    <div className="card">
      <h3>Tambah Karyawan</h3>

      <input placeholder="Nama Lengkap" />
      <br />
      <input placeholder="Username" />
      <br />
      <input placeholder="Email" />
      <br />
      <select>
        <option>Resepsionis</option>
        <option>Manager</option>
        <option>Purchasing</option>
        <option>Keuangan</option>
      </select>
      <br />
      <button>Simpan</button>
    </div>
  );
}
