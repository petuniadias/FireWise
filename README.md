# FireWise

O FireWise é um jogo web de gestão de propriedades florestais que ensina a prevenir incêndios rurais de forma interativa e divertida.

O jogador herda o terreno do tio Carl, que desapareceu misteriosamente, e tem de o proteger de possíveis incêndios. Limpa vegetação, cria faixas de proteção e remove plantas perigosas e outras medidas numa grelha de blocos que muda consoante as suas ações. Para decidir com informação, consulta os dados meteorológicos e o catálogo da loja, onde encontra vegetação, infraestruturas e outros materiais. Ganha moedas ao responder a questionários sobre prevenção e gasta-as na loja. Ao longo do jogo, enfrenta eventos aleatórios que dependendo da opção escolhida podem ter diferentes consequências. Para além disso terá de apagar fogos e, mais importante, saber preveni-los.

Não há níveis nem fim de jogo. Se o terreno arder, o jogador reconstrói com o que aprendeu. A progressão é medida por badges com níveis, pela redução do risco de incêndio e pelo número de incêndios geridos com sucesso.

Projeto de Serviços e Interfaces para a Cloud (TDW, 2026/2027). A arquitetura, os diagramas e a análise estão em [docs/arquitetura.md](docs/arquitetura.md).

## Serviços

Todos os pedidos entram pelo gateway, na porta 3000.

| Serviço | Responsabilidade | Tecnologias | Caminho no gateway |
|---|---|---|---|
| api-gateway | Ponto único de entrada | Node.js, Express | `/` |
| auth-service | Utilizadores, registo, login e JWT | Node.js, PostgreSQL | `/api/auth` |
| catalog-service | Itens da loja e tags | Node.js, PostgreSQL, REST e **GraphQL** | `/api/catalog` |
| game-service | Propriedades, terreno e inventário | Node.js, PostgreSQL | `/api/game` |
| progress-service | Badges dos jogadores | Node.js, PostgreSQL | `/api/progress` |
| content-service | Perguntas e eventos | Node.js, **MongoDB** | `/api/content` |
| client | Interface web | React, nginx | porta 5173 |

## Correr do zero com Docker Swarm

Só precisas do [Git](https://git-scm.com) e do [Docker](https://docs.docker.com/get-docker/) (Docker Desktop no Windows e no Mac), com o Docker a correr. Não é preciso instalar Node.js nem bases de dados. Os comandos são iguais em PowerShell, bash e zsh.

```
git clone https://github.com/petuniadias/FireWise.git
cd FireWise
docker compose build
docker swarm init
docker stack deploy -c docker-stack.yml firewise
```

- Se `docker swarm init` disser que o nó já pertence a um swarm, continua. Se pedir um endereço, usa `docker swarm init --advertise-addr 127.0.0.1`.
- O aviso `image ... could not be accessed on a registry` é normal: as imagens são locais.

Espera até todos os serviços terem as réplicas completas (`2/2`, e `1/1` nas bases de dados):

```
docker service ls
```

No primeiro arranque, cada serviço espera pela base de dados, cria-a, aplica as migrações e insere os dados iniciais.

### Endereços

| O quê | Endereço |
|---|---|
| Aplicação web | http://localhost:5173 |
| Índice da API | http://localhost:3000 |
| Swagger do auth-service | http://localhost:3000/api/auth/api-docs/ |
| Swagger do catalog-service | http://localhost:3000/api/catalog/api-docs/ |
| Swagger do game-service | http://localhost:3000/api/game/api-docs/ |
| Swagger do progress-service | http://localhost:3000/api/progress/api-docs/ |
| Swagger do content-service | http://localhost:3000/api/content/api-docs/ |
| GraphQL (GraphiQL, precisa de Internet) | http://localhost:3000/api/catalog/graphql |

A barra final nos endereços do Swagger é necessária.

### Contas de demonstração

| Role | Email | Password |
|---|---|---|
| admin | admin@firewise.pt | admin12345 |
| player | demo@firewise.pt | demo12345 |

No Swagger, faz `POST /login`, copia o `token` e cola-o em **Authorize**.

## Demonstração

### Postman

Importa [postman/FireWise.postman_collection.json](postman/FireWise.postman_collection.json). Corre primeiro os dois logins da pasta `1. auth-service`, que guardam os tokens. Também podes correr a coleção inteira com **Run collection**.

### GraphQL

```graphql
{
  items(type: "vegetation") {
    name
    price
    fire_risk
    tags { name }
  }
}
```

As mutations (`createItem`, `updateItem`, `deleteItem` e `setItemTags`) exigem o cabeçalho `Authorization: Bearer <token de admin>`.

### Escalar um serviço

```
docker service scale firewise_catalog-service=4
docker service ps firewise_catalog-service
docker service scale firewise_catalog-service=2
```

O Swarm distribui os pedidos pelas novas réplicas sem alterar nenhuma configuração.

### Simular falhas

Uma réplica cai, a outra continua a responder e o Swarm cria uma nova:

```
docker kill $(docker ps -q -f name=firewise_catalog-service.1)
docker service ps firewise_catalog-service
```

O serviço inteiro fica indisponível:

```
docker service scale firewise_catalog-service=0
```

- `GET /api/catalog/items` devolve 502, porque o gateway não tem para onde encaminhar.
- `GET /api/game/inventory` continua a funcionar.
- `POST /api/game/inventory` devolve 503, porque precisa de confirmar o item no catálogo.

Repõe com `docker service scale firewise_catalog-service=2`.

### Logs

```
docker service logs -f firewise_gateway
docker service logs firewise_game-service
```

Cada linha é um objeto JSON. O `requestId`, também devolvido no cabeçalho `x-request-id`, é o mesmo em todos os serviços por onde o pedido passa.

## Bases de dados sem ponto único de falha

Em `docker-stack.yml`, os serviços têm 2 réplicas, mas cada base de dados tem uma só instância. Para replicar também as bases de dados, usa:

```
docker stack deploy --prune -c docker-stack.ha.yml firewise
```

- **PostgreSQL:** 3 nós Patroni, com eleição automática do primário através do etcd e 2 réplicas de HAProxy.
- **MongoDB:** replica set com 3 nós.

Esta versão precisa de cerca de 4 GB de RAM livres para o Docker e demora mais a arrancar. Usa volumes próprios, por isso começa com os dados iniciais. Para voltar à versão simples, repete o comando com `docker-stack.yml`.

Para ver o failover do PostgreSQL:

```
docker exec $(docker ps -q -f name=firewise_pg-1) patronictl list
docker service scale firewise_pg-1=0
docker exec $(docker ps -q -f name=firewise_pg-2) patronictl list
docker service scale firewise_pg-1=1
```

Num só computador, o próprio computador continua a ser um ponto único de falha. Para o evitar, junta pelo menos 3 nós manager ao swarm e publica as imagens num registry acessível a todos:

1. Preenche `REGISTRY` no `.env`, por exemplo `REGISTRY=ghcr.io/utilizador/`.
2. Carrega o `.env` (ver abaixo).
3. Corre `docker compose build` e `docker compose push` antes do `docker stack deploy`.

## Configuração

Os ficheiros já trazem valores de demonstração, por isso não é preciso criar um `.env`. Para os mudar, copia `.env.example` para `.env`. **Muda `JWT_SECRET` e as passwords antes de expor a aplicação.** Nas passwords das bases de dados usa só letras, números, `-` e `_`, porque fazem parte de um URL.

O `docker compose` lê o `.env` sozinho, mas o `docker stack deploy` não. Carrega-o antes, no mesmo terminal:

```powershell
# PowerShell
Get-Content .env | Where-Object { $_ -match '^\w+=' } | ForEach-Object { $k, $v = $_ -split '=', 2; Set-Item "env:$k" $v }
```

```bash
# bash ou zsh
set -a; . ./.env; set +a
```

As passwords das bases de dados e das contas iniciais só são aplicadas quando os volumes são criados.

## Correr sem Swarm

```
docker compose up --build
```

Usa as mesmas portas e os mesmos dados que a stack: remove uma antes de arrancar a outra.

## Parar e recomeçar

```
docker stack rm firewise
docker swarm leave --force
```

Os dados ficam guardados em volumes. Para apagar **todos os dados** e recomeçar do zero, depois de remover a stack:

```
docker volume rm firewise_pgdata firewise_mongodata
```

## Problemas comuns

| Sintoma | Solução |
|---|---|
| Um serviço fica em `0/2` | `docker service ps --no-trunc firewise_<serviço>` e `docker service logs firewise_<serviço>` |
| `password authentication failed` | Os volumes são de uma versão anterior, com outra password. Apaga-os como indicado acima. |
| `No such image` | Falta correr `docker compose build`. |
| A porta 3000 ou 5173 está ocupada | Muda `GATEWAY_PORT` ou `CLIENT_PORT` no `.env` e carrega-o. Se mudares `GATEWAY_PORT`, ajusta `VITE_API_URL`. Se mudares `CLIENT_PORT`, ajusta `CORS_ORIGINS`. Depois repete o build. |
| Alterações ao código não aparecem | `docker compose build` e `docker service update --force firewise_<serviço>` |

## Estrutura

```
services/<serviço>/src/
  routes/        endpoints e permissões
  controllers/   pedidos e respostas HTTP
  services/      lógica de negócio
  serializers/   campos aceites e devolvidos (também geram o Swagger)
  database/      models, migrations e seeders
  docs/          OpenAPI
shared/          autenticação, erros, migrações e serializers comuns
client/          interface web
deploy/          configuração usada por docker-stack.ha.yml
postman/         coleção de pedidos
docs/            arquitetura e página do projeto
```

Para acrescentar uma migração ou um seed, cria um ficheiro em `database/migrations` ou `database/seeders`: é aplicado no próximo arranque. Não alteres ficheiros já aplicados.
