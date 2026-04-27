const employees = [{
  id: 1,
  name: 'Shivam',
  position: 'Manager'
}, {
  id: 2,
  name: 'Patel',
  position: 'Developer'
}, {
  id: 3,
  name: 'SDSU',
  position: 'Designer'
}, {
  id: 4,
  name: 'CA',
  position: 'Data Scientist'
}];
const root = ReactDOM.createRoot(document.getElementById('content'));
root.render(/*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Employees"), /*#__PURE__*/React.createElement("ul", null, employees.map(employee => /*#__PURE__*/React.createElement("li", {
  key: employee.id
}, employee.name, " - ", employee.position)))));