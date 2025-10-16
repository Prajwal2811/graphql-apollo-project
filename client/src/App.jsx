import React from "react";
import { ApolloClient, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import EmployeeList from "./components/EmployeeList";
import AddEmployee from "./components/AddEmployee";

const client = new ApolloClient({
  uri: "http://localhost:4000/graphql",
  cache: new InMemoryCache(),
});

export default function App() {
  return (
    <ApolloProvider client={client}>
      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
        <h2>🚀 Employee Management (GraphQL + Apollo)</h2>
        <AddEmployee />
        <EmployeeList />
      </div>
    </ApolloProvider>
  );
}
