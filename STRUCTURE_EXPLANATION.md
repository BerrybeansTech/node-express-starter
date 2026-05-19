# Node.js API Folder Structure Explanation

This document explains the purpose and usage of each directory and file in this template.

## Root Directory

- **`src/`**: Contains the main application source code.
- **`tests/`**: Contains unit and integration tests.
- **`uploads/`**: Reserved for file uploads (e.g., images, documents).
- **`.env`**: Store sensitive environment variables (API keys, DB credentials).
- **`.gitignore`**: Files and folders to be ignored by Git.
- **`package.json`**: Project metadata and dependencies.
- **`nodemon.json`**: Configuration for nodemon dev server.

---

## `src/` Directory Details

### 1. `config/`
Contains configuration files for the application.
- `db.js`: Database connection setup.
- `env.js`: Centralized access to environment variables.
- `swagger.js`: Swagger API documentation configuration.

### 2. `controllers/`
Handles the request and response logic. It takes input from routes, calls the appropriate service, and returns the HTTP response.
- `example.controller.js`: Handles logic for example-related endpoints.

### 3. `services/`
Contains the business logic. It resides between the controller and the repository. Services are reusable and handle complex operations.
- `example.service.js`: Logic for managing example data.

### 4. `repositories/`
Directly interacts with the database (Data Access Layer). This separates database logic from business logic.
- `example.repository.js`: Queries for the Example model.

### 5. `models/`
Defines the structure of your data (Mongoose schemas, Sequelize models, etc.).
- `example.model.js`: Database schema for Examples.

### 6. `routes/`
Defines the API endpoints and maps them to controllers.
- `index.js`: Main entry point for all API routes.
- `example.routes.js`: Routes specific to examples (e.g., GET /examples).

### 7. `middlewares/`
Functions that run during the request-response cycle (Auth, Logging, Error Handling).
- `auth.middleware.js`: Protects routes by checking JWT or session.
- `error.middleware.js`: Global error handler for catching and formatting errors.
- `validate.middleware.js`: General validation utilities.

### 8. `validators/`
Schemas for validating incoming request data (Body, Query, Params).
- `example.validator.js`: Schemas for example creation/updates.

### 9. `utils/`
Helper functions and utilities used throughout the application.
- `logger.js`: Custom logging utility.
- `response.js`: Standardized API response formatters.
- `constants.js`: Constant values (e.g., error codes, status messages).

### 10. `app.js`
Sets up the Express application, applies global middlewares, and registers routes.

### 11. `server.js`
The entry point of the application. It starts the server and connects to external services (DB, Redis, etc.).

---

## `tests/` Directory Details

This directory is separated into different types of tests to keep your test suites organized.

### 1. `unit/`
Contains unit tests. These test individual functions, services, or components in isolation without external dependencies (using mocks/stubs).
- `example.test.js`: Example placeholder for unit tests.

### 2. `integration/`
Contains integration tests. These test how different parts of the application work together, such as testing API endpoints with a test database.
- `app.test.js`: Tests the main Express application initialization and basic routing.
