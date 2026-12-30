import path from 'path';
import { fileURLToPath } from 'url';
import swaggerJsdoc from 'swagger-jsdoc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createSwaggerSpec({ title, description, serverUrl }) {
  return swaggerJsdoc({
    definition: {
      openapi: '3.0.0',
      info: {
        title,
        version: '1.0.0',
        description,
      },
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
    apis: [path.resolve(__dirname, '../routes/*.js')],
  });
}