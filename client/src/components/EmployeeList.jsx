import React from "react";
import { GET_EMPLOYEES } from "../graphql/queries";
import { DELETE_EMPLOYEE } from "../graphql/mutations";
import { useQuery, useMutation } from "@apollo/client/react";



export default function EmployeeList() {
  const { loading, error, data, refetch } = useQuery(GET_EMPLOYEES);
  const [deleteEmployee] = useMutation(DELETE_EMPLOYEE);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error fetching employees.</p>;

  return (
    <div>
      <h3>Employees</h3>
      <ul>
        {data.employees.map((emp) => (
          <li key={emp.id}>
            {emp.name} — {emp.position} — 💰{emp.salary}
            <button
              style={{ marginLeft: "10px" }}
              onClick={async () => {
                await deleteEmployee({ variables: { id: emp.id } });
                refetch();
              }}
            >
              ❌ Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
