const employees = [
  { id: 1, name: "Fatimah Zahroni", role: "Purchasing Manager" },
  { id: 2, name: "dr. Galih Satrya", role: "Dokter" },
];

export default function EmployeeTable() {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Nama</th>
          <th>Role</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((e) => (
          <tr key={e.id}>
            <td>{e.name}</td>
            <td>{e.role}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
