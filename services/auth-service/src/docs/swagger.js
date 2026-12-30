import swaggerJsdoc from 'swagger-jsdoc';

export function createSwaggerSpec({
  title,
  version = '1.0.0',
  description = '',
  serverUrl = 'http://localhost:3000',
  apis = ['./src/routes/*.js'],
}) {
  return swaggerJsdoc({
    definition: {
      openapi: '3.0.0',
      info: { title, version, description },
      servers: [{ url: serverUrl }],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          },
        },
      },
    },
    apis,
  });
}