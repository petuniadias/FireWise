function toPlain(source) {
  return typeof source?.toJSON === "function" ? source.toJSON() : source;
}

function pickValue(schema, value) {
  if (schema.type === "array" && Array.isArray(value)) {
    return value.map((item) => pickValue(schema.items, item));
  }

  const isObject = value !== null && typeof value === "object" && !Array.isArray(value);
  return schema.properties && isObject ? pick(schema, value) : value;
}

/**
 * Copia de `source` apenas os campos declarados em `schema.properties`.
 * Não converte nem valida valores: a validação continua nos modelos.
 */
export function pick(schema, source) {
  const plain = toPlain(source) ?? {};

  return Object.fromEntries(
    Object.entries(schema.properties)
      .filter(([key]) => plain[key] !== undefined)
      .map(([key, property]) => [key, pickValue(property, plain[key])])
  );
}

/**
 * Define um recurso CRUD: os schemas OpenAPI e os serializers que os usam.
 *
 * @param {string} name - nome do schema (gera Name, NameCreate e NameUpdate)
 * @param {object} response - campos devolvidos pela API
 * @param {object} create - campos aceites no POST
 * @param {object} [update] - campos aceites no PUT (por omissão, os do POST)
 * @param {string[]} required - campos obrigatórios no POST
 * @param {string[]} [optionalInResponse] - campos que podem faltar na resposta
 */
export function defineResource(
  name,
  { response, create, update = create, required, optionalInResponse = [] }
) {
  const responseSchema = {
    type: "object",
    required: Object.keys(response).filter((key) => !optionalInResponse.includes(key)),
    properties: response,
  };
  const createSchema = { type: "object", required, properties: create };
  const updateSchema = { type: "object", properties: update };

  return {
    schemas: {
      [name]: responseSchema,
      [`${name}Create`]: createSchema,
      [`${name}Update`]: updateSchema,
    },
    serialize: (entity) => pick(responseSchema, entity),
    serializeMany: (entities) => entities.map((entity) => pick(responseSchema, entity)),
    parseCreate: (body) => pick(createSchema, body),
    parseUpdate: (body) => pick(updateSchema, body),
  };
}
