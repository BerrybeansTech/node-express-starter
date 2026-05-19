// TODO: Swagger options and configuration can go here.
// You can use 'swagger-jsdoc' to generate swagger specs from your JSDoc comments.

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Node.js API Template',
      version: '1.0.0',
      description: 'API documentation',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },
  // Path to the API docs
  apis: ['./src/routes/*.js'], // typically points to your route files
};

module.exports = swaggerOptions;
