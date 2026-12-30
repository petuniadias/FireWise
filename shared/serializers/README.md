# Serializers e documentação Swagger

Cada recurso da API tem um serializer. O serializer define os campos do recurso uma única vez, e essa definição é usada em dois sítios:

- **Na API:** filtra o que entra (`POST`/`PUT`) e o que sai (respostas). Campos não declarados são ignorados.
- **No Swagger:** gera os schemas apresentados na documentação.

## Estrutura

```
shared/serializers/
  resource.js            → defineResource() e pick()
  common.js              → formato dos erros, resposta de eliminação e timestamps
  swagger.js             → createSwaggerSpec()

services/<serviço>/src/
  serializers/
    <recurso>.serializer.js
    index.js             → exporta os serializers e junta os schemas do serviço
  docs/
    openapi.json         → endpoints (paths), com $ref para os schemas
    swagger.js           → junta o openapi.json aos schemas
```

| Serviço | Serializers |
|---|---|
| auth-service | `auth`, `users` |
| catalog-service | `items`, `tags` |
| content-service | `questions`, `events` |
| game-service | `properties`, `terrainBlocks`, `inventory` |
| progress-service | `badges`, `userBadges` |

As Tags ainda não estão implementadas. O serializer existe, mas só alimenta o contrato previsto, assinalado no Swagger com `[Não implementado]`.

## Como funciona

`defineResource("Badge", { ... })` devolve:

| Membro | Uso |
|---|---|
| `schemas` | `Badge`, `BadgeCreate` e `BadgeUpdate`, para o Swagger |
| `serialize(entity)` / `serializeMany(entities)` | Respostas |
| `parseCreate(body)` / `parseUpdate(body)` | Corpo do `POST` / `PUT` |

Os serializers filtram campos, mas **não validam** valores. A validação continua nos controllers, nos services e nos modelos.

O `auth.serializer.js` não usa `defineResource`, porque o registo e o login não são um CRUD.

## Ver a documentação

Com o gateway a correr, abre os endereços seguintes. **A barra final é necessária.**

- http://localhost:3000/api/auth/api-docs/
- http://localhost:3000/api/catalog/api-docs/
- http://localhost:3000/api/content/api-docs/
- http://localhost:3000/api/game/api-docs/
- http://localhost:3000/api/progress/api-docs/

O URL usado pelo "Try it out" pode ser alterado em cada serviço com a variável `PUBLIC_URL`.

## Adicionar um recurso

Exemplo com um recurso `missions` no progress-service.

1. Cria `src/serializers/missions.serializer.js`:

   ```js
   import { defineResource, timestamps } from "../../../../shared/serializers/index.js";

   const fields = {
     title: { type: "string", example: "Limpar o terreno" },
     reward: { type: "integer", minimum: 0, example: 50 },
   };

   export const missionSerializer = defineResource("Mission", {
     response: { id: { type: "integer", example: 1 }, ...fields, ...timestamps },
     create: fields,
     required: ["title"],
   });
   ```

   Se o `PUT` aceitar campos diferentes do `POST`, passa também `update`. Se um campo puder faltar na resposta, indica-o em `optionalInResponse`.

2. Em `src/serializers/index.js`, importa e exporta o serializer e acrescenta `...missionSerializer.schemas` a `schemas`.

3. Usa-o no controller:

   ```js
   const created = await MissionsService.createMission(missionSerializer.parseCreate(req.body));
   return res.status(201).json(missionSerializer.serialize(created));
   ```

   Nos erros, usa `errorBody("mensagem")`, também exportado por `shared/serializers`.

4. Acrescenta os endpoints a `paths`, em `src/docs/openapi.json`. O caminho não inclui `/api/progress`:

   ```json
   "/missions": {
     "post": {
       "summary": "Cria uma missão",
       "tags": ["Missions"],
       "security": [{ "bearerAuth": [] }],
       "requestBody": {
         "required": true,
         "content": { "application/json": { "schema": { "$ref": "#/components/schemas/MissionCreate" } } }
       },
       "responses": {
         "201": {
           "description": "Criada",
           "content": { "application/json": { "schema": { "$ref": "#/components/schemas/Mission" } } }
         },
         "400": { "$ref": "#/components/responses/BadRequest" },
         "401": { "$ref": "#/components/responses/Unauthorized" },
         "403": { "$ref": "#/components/responses/Forbidden" }
       }
     }
   }
   ```

   Respostas de erro disponíveis: `BadRequest`, `Unauthorized`, `Forbidden`, `NotFound` e `InternalError`.

Para **mudar um campo** de um recurso existente, edita só o serializer (e o modelo): a API e o Swagger acompanham. Para **adicionar um endpoint** a um recurso existente, bastam os passos 3 e 4.

## Formato dos erros

Todos os erros incluem `message`. Os campos antigos mantêm-se por compatibilidade: `description` nos erros dos controllers e `error` nos de autenticação e do gateway.
