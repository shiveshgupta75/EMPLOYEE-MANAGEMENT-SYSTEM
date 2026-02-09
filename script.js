const form = document.getElementById("employeeForm");
const list = document.getElementById("employeeList");

let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editIndex = null;

// Render Employees
function renderEmployees() {
  list.innerHTML = "";

  employees.forEach((emp, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.role}</td>
      <td>${emp.salary}</td>
      <td>
        <button onclick="editEmployee(${index})">Edit</button>
        <button class="delete" onclick="deleteEmployee(${index})">Delete</button>
      </td>
    `;

    list.appendChild(row);
  });

  localStorage.setItem("employees", JSON.stringify(employees));
}

// Add / Update Employee
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const salary = document.getElementById("salary").value;

  if (editIndex === null) {
    // ADD
    employees.push({ name, role, salary });
  } else {
    // UPDATE
    employees[editIndex] = { name, role, salary };
    editIndex = null;
  }

  form.reset();
  renderEmployees();
});

// Edit Employee
function editEmployee(index) {
  const emp = employees[index];

  document.getElementById("name").value = emp.name;
  document.getElementById("role").value = emp.role;
  document.getElementById("salary").value = emp.salary;

  editIndex = index;
}

// Delete Employee
function deleteEmployee(index) {
  employees.splice(index, 1);
  renderEmployees();
}

renderEmployees();
