import { gql } from "@apollo/client";

export const ADD_EMPLOYEE = gql`
  mutation ($name: String!, $position: String!, $salary: Int!) {
    addEmployee(name: $name, position: $position, salary: $salary) {
      id
      name
      position
      salary
    }
  }
`;

export const DELETE_EMPLOYEE = gql`
  mutation ($id: ID!) {
    deleteEmployee(id: $id)
  }
`;
