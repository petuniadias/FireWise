# Arquitetura do FireWise

## 1. Contexto e requisitos

O FireWise é um jogo web que ensina a prevenir incêndios rurais. O jogador gere um terreno, compra itens, responde a perguntas e reage a eventos.

| Requisito funcional | Serviço |
|---|---|
| Registar e autenticar utilizadores, com roles `admin`, `moderator` e `player` | auth |
| Consultar, filtrar e gerir itens da loja e as suas tags | catalog |
| Gerir a propriedade, o terreno e o inventário; cada jogador só vê os seus | game |
| Gerir badges e a sua atribuição | progress |
| Gerir perguntas e eventos | content |

## 2. Diagrama de arquitetura

```mermaid
flowchart TB
  user([Browser / Postman]) --> client[client<br/>React + nginx ×2]
  user --> gw[api-gateway ×2]
  gw --> auth[auth-service ×2]
  gw --> catalog[catalog-service ×2<br/>REST + GraphQL]
  gw --> game[game-service ×2]
  gw --> progress[progress-service ×2]
  gw --> content[content-service ×2]
  game -- confirma item_id --> catalog
  auth --> pga[(firewise_auth)]
  catalog --> pgc[(firewise_catalog)]
  game --> pgg[(firewise_game)]
  progress --> pgp[(firewise_progress)]
  content --> mongo[(firewise_content<br/>MongoDB)]
  subgraph PostgreSQL
    pga
    pgc
    pgg
    pgp
  end
```

O gateway e o client são os únicos com portas publicadas. Os restantes serviços só são acessíveis na rede interna `app-net`.

### Bases de dados em alta disponibilidade (`docker-stack.ha.yml`)

```mermaid
flowchart LR
  svc[Serviços] --> proxy[pg-proxy<br/>HAProxy ×2]
  proxy --> pg1[(pg-1)]
  proxy -.-> pg2[(pg-2)]
  proxy -.-> pg3[(pg-3)]
  pg1 -- replicação --> pg2
  pg1 -- replicação --> pg3
  etcd[etcd ×3] --- pg1
  etcd --- pg2
  etcd --- pg3
  content[content-service] --> rs[(MongoDB<br/>replica set ×3)]
```

## 3. Camadas

Cada serviço segue `routes → controllers → services → models`. As rotas definem os endpoints e as permissões, os controllers tratam do HTTP, os services da lógica e os models do acesso aos dados. No catalog-service, o REST e o GraphQL usam os mesmos services, por isso têm as mesmas regras e os mesmos erros.

## 4. Diversidade tecnológica

O content-service usa **MongoDB com Mongoose**; os outros usam PostgreSQL com Sequelize. As perguntas e os eventos têm listas de opções e consequências de formato livre, que são sempre lidas em conjunto e encaixam bem num documento. Os dados dos outros serviços têm relações e restrições de unicidade, garantidas pela base de dados relacional.

## 5. Padrões de microserviços

| Padrão | Onde |
|---|---|
| API Gateway | `api-gateway`: encaminhamento, CORS e identificação dos pedidos |
| Database per service | Cada serviço só acede à sua base de dados lógica |
| Service discovery e balanceamento | DNS e VIP do Swarm (`http://catalog-service:3002`) |
| Autenticação sem estado | JWT validado em cada serviço, sem consultar o auth-service |
| Timeout e retry | `game-service/src/clients/catalog.client.js`: 2 tentativas, com timeout de 2 s cada |
| Degradação controlada | Sem catálogo, só falham as escritas que dependem dele |
| Health check | `/health` em todos os serviços, usado pelo Docker |
| Correlation ID | `x-request-id`, do gateway até ao último serviço |

## 6. Comunicação e dependências

A comunicação é síncrona, por HTTP com JSON. A maioria dos pedidos envolve só o gateway e um serviço.

| Origem | Destino | Motivo | Se o destino falhar |
|---|---|---|---|
| gateway | todos | Encaminhar pedidos | 502 só nesse caminho |
| game | catalog | Confirmar que o `item_id` existe | 503 ao criar ou mudar o item; o resto funciona |
| progress, game | auth | Nenhuma chamada: usam o `user_id` do JWT | Continuam até o token expirar |

**Limitação:** as referências entre serviços (`user_id` e `item_id`) não têm chave estrangeira. Eliminar um utilizador ou um item não elimina os registos associados noutros serviços. Uma evolução possível é publicar eventos numa fila de mensagens.

## 7. Diagramas de sequência

### Registo e login

```mermaid
sequenceDiagram
  actor U as Utilizador
  participant G as Gateway
  participant A as auth-service
  participant D as PostgreSQL
  U->>G: POST /api/auth/register
  G->>A: encaminha com x-request-id
  A->>A: hash da password (bcrypt)
  A->>D: INSERT users
  A-->>U: 201 (ou 409 se o email existir)
  U->>G: POST /api/auth/login
  G->>A: encaminha
  A->>D: SELECT user
  A->>A: verifica a password e assina o JWT
  A-->>U: 200 com o token (ou 401)
```

### Adicionar um item ao inventário

```mermaid
sequenceDiagram
  actor U as Admin
  participant G as Gateway
  participant J as game-service
  participant C as catalog-service
  participant D as PostgreSQL
  U->>G: POST /api/game/inventory (JWT)
  G->>J: encaminha com x-request-id
  J->>J: valida o JWT e a role
  J->>C: GET /api/items/{id}
  alt item existe
    C-->>J: 200
    J->>D: INSERT inventory_items
    J-->>U: 201
  else item não existe
    C-->>J: 404
    J-->>U: 400
  else catálogo indisponível
    J-xC: falha após 2 tentativas
    J-->>U: 503
  end
```

### Consulta GraphQL

```mermaid
sequenceDiagram
  actor U as Cliente
  participant G as Gateway
  participant C as catalog-service
  participant D as PostgreSQL
  U->>G: POST /api/catalog/graphql
  G->>C: encaminha
  C->>C: valida a query com o schema
  C->>D: SELECT items com tags
  C-->>U: 200 só com os campos pedidos
```

### Arranque de um serviço com várias réplicas

```mermaid
sequenceDiagram
  participant R1 as Réplica 1
  participant R2 as Réplica 2
  participant D as PostgreSQL
  R1->>D: cria a base de dados, se faltar
  R1->>D: BEGIN e advisory lock
  R2->>D: BEGIN e advisory lock (espera)
  R1->>D: migrações e seeds
  R1->>D: COMMIT
  R2->>D: não há nada pendente, COMMIT
  R1->>R1: /health responde 200
  R2->>R2: /health responde 200
```

## 8. Requisitos não funcionais

| Requisito | Como é tratado | Limites |
|---|---|---|
| Alta disponibilidade | 2 réplicas por serviço, substituídas automaticamente; bases de dados replicadas em `docker-stack.ha.yml` | Em `docker-stack.yml` cada base de dados tem uma só instância. É preciso um swarm com vários nós para sobreviver à falha de uma máquina. |
| Escalabilidade | Serviços sem estado: `docker service scale` basta | As escritas vão sempre para o primário de cada base de dados |
| Fiabilidade | Migrações numa transação, atualizações com `start-first` e rollback, paragem limpa com SIGTERM | Não há transações entre serviços |
| Observabilidade | Logs JSON (pino) com `requestId`, health checks e rotação de logs | Sem métricas nem agregação central de logs |
| Segurança | JWT, roles, bcrypt, bases de dados não expostas, contentores Node.js sem root | HTTP sem TLS; os segredos são variáveis de ambiente |

## 9. Comparação com um monólito

| | Microserviços | Monólito |
|---|---|---|
| Escalar | Só o serviço com mais carga | A aplicação inteira |
| Falhas | Limitadas a uma parte do jogo | Podem parar tudo |
| Tecnologia | MongoDB só onde faz sentido | Uma escolha para tudo |
| Consistência | Sem transações nem chaves estrangeiras entre serviços | Garantida por uma só base de dados |
| Operação | Mais contentores, rede e logs para gerir | Um só deploy |
| Desempenho | Mais saltos na rede | Chamadas em memória |

Para um jogo desta dimensão, um monólito seria mais simples de desenvolver e de operar. Os microserviços justificam-se aqui pelo isolamento de falhas, pela escalabilidade independente e pelos objetivos da unidade curricular.
