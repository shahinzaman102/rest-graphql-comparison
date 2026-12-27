# REST vs GraphQL Comparison API

## 1. Project Overview

This project is a simple backend application built to understand and compare **REST API and GraphQL API architectures** using the same Employee Management use case.

Both API approaches operate on the same in-memory employee data, allowing us to compare how they handle requests, responses, data retrieval, and modifications.

The project is backend-only. Postman is used to test the APIs without building a frontend.

## 2. Project Objectives

- Understand the fundamental differences between REST and GraphQL.
- Implement the same functionality using both API approaches.
- Compare endpoint structures and data-fetching approaches.
- Understand GraphQL schemas, queries, mutations, and resolvers.
- Identify when REST or GraphQL is more suitable for a particular use case.

## 3. Technology Stack

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime for the backend |
| Express.js | HTTP server, middleware, and REST endpoints |
| Apollo Server | GraphQL server |
| GraphQL | Query language and execution engine |
| JavaScript array | In-memory mock database |
| Postman | API testing |

## 4. Project Structure

```text
rest-graphql-comparison/
├── server.js
├── package.json
└── README.md
```

## 5. Architecture Overview

The application uses a **single Node.js and Express server** to expose both REST and GraphQL APIs.

Both API approaches share the same employee data.

```text
                 Client / Postman
                        |
                        |
                Express Application
                        |
              ---------------------
              |                   |
         REST API             GraphQL API
              |                   |
       Express Routes        Apollo Server
              |                   |
       HTTP Methods          Schema / Resolvers
              |                   |
              ---------------------
                        |
                 Shared Employee Data
                   (In-Memory Array)
```

### REST Architecture

REST uses separate HTTP endpoints to perform different operations.

Examples:

- `GET /api/employees`
- `GET /api/employees/1`
- `POST /api/employees`
- `DELETE /api/employees/1`

### GraphQL Architecture

GraphQL uses a single endpoint:

- `POST /graphql`

Clients specify the data they need using queries and perform modifications using mutations.

## 6. Use Case and Architecture Decisions

### Use Case: Employee Management System

This project represents a basic Employee Management System where an organization needs to manage employee information.

The API supports operations such as:

- Retrieving all employees.
- Retrieving an individual employee.
- Adding a new employee.
- Deleting an employee.

The same use case is implemented using REST and GraphQL to demonstrate how two different API architectures can solve the same business problem.

### Why Was This Architecture Chosen?

A single backend application with both REST and GraphQL was chosen specifically for learning and comparison purposes.

Instead of building two separate applications, both approaches share the same server environment and data source. This makes it easier to compare their behavior without introducing unrelated differences.

The architecture also keeps the project simple:

- **Express.js** manages HTTP requests and REST routes.
- **Apollo Server** handles GraphQL requests and execution.
- **GraphQL** provides the schema and query execution capabilities.
- **In-memory employee data** acts as a simple mock database.
- **Postman** allows both APIs to be tested without a frontend.

This is a learning-oriented architecture, not necessarily the recommended production architecture for every application.

### When Should We Use REST?

REST is a good choice when:

- The application has straightforward CRUD operations.
- Resources have predictable endpoints.
- Different clients can work with predefined response structures.
- HTTP methods and status codes provide a clear API contract.
- The API needs to be simple and easy to understand.

**Example:** A basic employee management application where users mainly retrieve, add, update, or delete employee records.

### When Should We Use GraphQL?

GraphQL is useful when:

- Clients need different combinations of data.
- A frontend needs information from multiple related resources.
- Over-fetching or under-fetching data is a concern.
- The application has complex data relationships.
- Different clients have different data requirements.

**Example:** An employee dashboard that needs employee details, department information, project assignments, and performance data in a single request.

### REST vs GraphQL: When to Use What?

| Consideration | REST | GraphQL |
| --- | --- | --- |
| Endpoint structure | Multiple endpoints | Usually one endpoint |
| Data retrieval | Server defines response structure | Client selects requested fields |
| Simple CRUD | Straightforward | Supported, but requires schema and resolvers |
| Related data | May require multiple requests | Can retrieve related data through one query |
| Response flexibility | More predefined | Highly flexible |
| Learning curve | Generally simpler | Requires understanding schemas, queries, and resolvers |

**Important:** GraphQL is not automatically better than REST. The appropriate choice depends on the application's requirements, data complexity, client needs, and operational considerations. Both can also be used together in a larger system.

## 7. REST API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get one employee |
| POST | `/api/employees` | Add an employee |
| DELETE | `/api/employees/:id` | Delete an employee |

### Example: Get All Employees

```http
GET http://localhost:3000/api/employees
```

### Example: Add an Employee

```http
POST http://localhost:3000/api/employees
Content-Type: application/json
```

Request body:

```json
{
  "name": "Michael",
  "email": "michael@gmail.com"
}
```

## 8. GraphQL API

GraphQL endpoint:

```http
POST http://localhost:3000/graphql
```

### GraphQL Schema

```graphql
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
```

### Example: Get All Employees

```graphql
query {
  employees {
    id
    name
    email
  }
}
```

### Example: Get One Employee

```graphql
query {
  employee(id: "1") {
    id
    name
    email
  }
}
```

### Example: Add an Employee

```graphql
mutation {
  addEmployee(name: "Michael", email: "michael@gmail.com") {
    id
    name
    email
  }
}
```

### Example: Delete an Employee

```graphql
mutation {
  deleteEmployee(id: "1")
}
```

## 9. How to Run the Project

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The server runs at:

```text
http://localhost:3000
```

## 10. Testing with Postman

### REST API Testing

Use the REST endpoints listed in Section 7.

For POST requests, select:

`Body → raw → JSON`

### GraphQL API Testing

1. Create a POST request.
2. Enter `http://localhost:3000/graphql`.
3. Select `Body → GraphQL`.
4. Paste a GraphQL query or mutation.
5. Click Send.

Check the response's `data` and `errors` fields when testing GraphQL.

## 11. Data Storage

This project uses a JavaScript array as an in-memory mock database.

This means:

- No external database is required.
- Both APIs access the same employee records.
- Changes are available while the server is running.
- All changes are lost when the server restarts.

A real application would typically use a persistent database such as PostgreSQL or MongoDB.

## 12. Architecture Specification Achieved

The project demonstrates the following architecture and implementation decisions:

- A single Node.js backend application.
- Express.js as the HTTP server and REST API layer.
- Apollo Server integrated with Express for GraphQL.
- Separate REST routes and GraphQL schema/resolvers.
- Shared employee data between both API approaches.
- No frontend or external database dependency.
- Postman-based API testing.

The result is a small, backend-only comparison environment that demonstrates how REST and GraphQL can expose the same business functionality through different API designs.

## 13. Learning Outcomes

After completing this project, the key concepts demonstrated are:

- How REST APIs work with HTTP methods and resource-based endpoints.
- How GraphQL works with schemas, queries, mutations, and resolvers.
- How Apollo Server integrates with Express.
- How the same business logic can be exposed through different API architectures.
- When REST or GraphQL may be appropriate based on application requirements.
