const employees = [
  { id: 1, name: 'Shivam', position: 'Manager' },
  { id: 2, name: 'Patel', position: 'Developer' },
  { id: 3, name: 'SDSU', position: 'Designer' },
  { id: 4, name: 'CA', position: 'Data Scientist' },
];

const root = ReactDOM.createRoot(document.getElementById('content'));

root.render(
  <div>
    <h1>Employees</h1>
    <ul>
      {employees.map((employee) => (
        <li key={employee.id}>
          {employee.name} - {employee.position}
        </li>
      ))}
    </ul>
  </div>
);