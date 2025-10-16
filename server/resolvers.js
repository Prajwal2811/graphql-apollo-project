const employees = require("./db");

const resolvers = {
  employees: () => employees,
  employee: ({ id }) => employees.find((e) => e.id === id),

  addEmployee: ({ name, position, salary }) => {
    const newEmp = { id: String(employees.length + 1), name, position, salary };
    employees.push(newEmp);
    return newEmp;
  },

  updateEmployee: ({ id, name, position, salary }) => {
    const emp = employees.find((e) => e.id === id);
    if (!emp) throw new Error("Employee not found");
    if (name) emp.name = name;
    if (position) emp.position = position;
    if (salary) emp.salary = salary;
    return emp;
  },

  deleteEmployee: ({ id }) => {
    const index = employees.findIndex((e) => e.id === id);
    if (index === -1) throw new Error("Employee not found");
    employees.splice(index, 1);
    return `Employee ${id} deleted`;
  },
};

module.exports = resolvers;
