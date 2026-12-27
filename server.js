
const express = require("express");

const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express4");

const app = express();

app.use(express.json());


// ===================================
// 1. MOCK DATABASE
// ===================================

let employees = [
    { id: "1", name: "John", email: "john@gmail.com" },
    { id: "2", name: "Sarah", email: "sarah@gmail.com" },
    { id: "3", name: "David", email: "david@gmail.com" }
];

let nextId = 4;

// ===================================
// 2. REST API
// ===================================

// GET: Get all employees
app.get("/api/employees", (req, res) => {
    res.json(employees);
});

// GET: Get one employee
app.get("/api/employees/:id", (req, res) => {
    const employee = employees.find(s => s.id === req.params.id);

    if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
    }

    res.json(employee);
});

// POST: Add employee
app.post("/api/employees", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Name and email required" });
    }

    const employee = {
        id: String(nextId++),
        name,
        email
    };

    employees.push(employee);

    res.status(201).json(employee);
});

// DELETE: Delete employee
app.delete("/api/employees/:id", (req, res) => {
    const employee = employees.find(s => s.id === req.params.id);

    if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
    }

    employees = employees.filter(s => s.id !== req.params.id);

    res.json({ message: "Employee deleted" });
});

// ===================================
// 3. GRAPHQL SCHEMA
// ===================================

const typeDefs = `#graphql

  type Employee {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    employees: [Employee!]!
    employee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(name: String!, email: String!): Employee!
    deleteEmployee(id: ID!): Boolean!
  }
`;

// ===================================
// 4. GRAPHQL RESOLVERS
// ===================================

const resolvers = {

    Query: {

        // Get all employees
        employees: () => employees,

        // Get one employee
        employee: (parent, args) => {
            return employees.find(s => s.id === args.id);
        }

    },

    Mutation: {

        // Add employee
        addEmployee: (parent, args) => {

            const employee = {
                id: String(nextId++),
                name: args.name,
                email: args.email
            };

            employees.push(employee);

            return employee;
        },

        // Delete employee
        deleteEmployee: (parent, args) => {

            const exists = employees.some(s => s.id === args.id);

            if (!exists) return false;

            employees = employees.filter(s => s.id !== args.id);

            return true;
        }

    }

};

// ===================================
// 5. START GRAPHQL SERVER
// ===================================

async function startServer() {

    const graphqlServer = new ApolloServer({
        typeDefs,
        resolvers
    });

    await graphqlServer.start();

    app.use(
        "/graphql",
        expressMiddleware(graphqlServer)
    );

    // Start Express server
    app.listen(3000, () => {
        console.log("Application running at http://localhost:3000");
        console.log("REST API: http://localhost:3000/api/employees");
        console.log("GraphQL: http://localhost:3000/graphql");
    });

}

startServer();
