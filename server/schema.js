const { buildSchema } = require("graphql");

module.exports = buildSchema(`
  type Employee {
    id: ID!
    name: String!
    position: String!
    salary: Int!
  }

  type Query {
    employees: [Employee]
    employee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(name: String!, position: String!, salary: Int!): Employee
    updateEmployee(id: ID!, name: String, position: String, salary: Int): Employee
    deleteEmployee(id: ID!): String
  }
`);
