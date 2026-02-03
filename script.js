const form = document.getElementById("employeeForm");
const list = document.getElementById("employeeList");

let employees = JSON.parse(localStorage.getItem("employees")) || [];

// Render Employees
function renderEmployees() {
  list.innerHTML = "";

  employees.forEach((emp, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.role}</td>
      <td>${emp.salary}</td>
      <td><button class="delete" onclick="deleteEmployee(${index})">Delete</button></td>
    `;

    list.appendChild(row);
  });

  localStorage.setItem("employees", JSON.stringify(employees));
}

// Add Employee
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const salary = document.getElementById("salary").value;

  employees.push({ name, role, salary });
  form.reset();
  renderEmployees();
});

// Delete Employee
function deleteEmployee(index) {
  employees.splice(index, 1);
  renderEmployees();
}

renderEmployees();
