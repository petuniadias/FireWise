import { pick } from "../../../../shared/serializers/index.js";
import { publicUserFields, userSerializer } from "./users.serializer.js";

const { email, password } = userSerializer.schemas.UserCreate.properties;

const credentials = {
  type: "object",
  required: ["email", "password"],
  properties: { email, password },
};

const registerResponse = {
  type: "object",
  required: ["user"],
  properties: {
    user: {
      type: "object",
      required: Object.keys(publicUserFields),
      properties: publicUserFields,
    },
  },
};

const loginResponse = {
  type: "object",
  required: [...Object.keys(publicUserFields), "token"],
  properties: {
    ...publicUserFields,
    token: { type: "string", description: "JWT (validade definida em JWT_EXPIRES_IN)" },
  },
};

export const authSerializer = {
  schemas: {
    AuthCredentials: credentials,
    RegisterResponse: registerResponse,
    LoginResponse: loginResponse,
  },
  parseCredentials: (body) => pick(credentials, body),
  serializeRegister: (user) => pick(registerResponse, { user }),
  serializeLogin: (session) => pick(loginResponse, session),
};
