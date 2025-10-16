import React, { useState } from "react";
import { ADD_EMPLOYEE } from "../graphql/mutations";
import { GET_EMPLOYEES } from "../graphql/queries";
import { useMutation } from "@apollo/client/react";
export default function AddEmployee() {
  const [form, setForm] = useState({ name: "", position: "", salary: "" });
  const [addEmployee] = useMutation(ADD_EMPLOYEE, {
    refetchQueries: [{ query: GET_EMPLOYEES }],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addEmployee({
      variables: {
        name: form.name,
        position: form.position,
        salary: parseInt(form.salary),
      },
    });
    setForm({ name: "", position: "", salary: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Position"
        value={form.position}
        onChange={(e) => setForm({ ...form, position: e.target.value })}
      />
      <input
        placeholder="Salary"
        type="number"
        value={form.salary}
        onChange={(e) => setForm({ ...form, salary: e.target.value })}
      />
      <button type="submit">Add Employee</button>
    </form>
  );
}
