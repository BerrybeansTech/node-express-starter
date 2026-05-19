# Node.js API Template

A clean, modular boilerplate for building RESTful APIs using Node.js and Express.

## Features
- **Clean Architecture**: Separation of concerns (Controllers, Services, Repositories).
- **Environment Config**: Centralized management via `dotenv`.
- **Validation**: Request validation using `express-validator`.
- **Security**: Basic security headers with `helmet` and CORS support.
- **Logging**: Request logging with `morgan` and custom logger utility.
- **Error Handling**: Global error handling middleware.

## Getting Started

### 1. Installation
```bash
npm install
```

### 2. Configure Environment
You need an environment file to configure your application settings (ports, database URLs, etc.). 
Copy the `.env.example` file to create your own `.env` file:
```bash
cp .env.example .env
```
Once created, open `.env` and update the placeholder values with your actual configuration. The file includes helpful comments to guide you.

### 3. Run the App
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Folder Structure
Refer to [STRUCTURE_EXPLANATION.md](./STRUCTURE_EXPLANATION.md) for a detailed breakdown of the project structure.
