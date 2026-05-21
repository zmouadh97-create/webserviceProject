# Smart Urban Traffic Management Platform

Plateforme microservices de supervision du trafic urbain avec API Gateway GraphQL, authentification JWT, simulation GPS, analyse de congestion, incidents, notifications temps reel et dashboard React.

## Stack

- Backend: Node.js, Express
- API Gateway: Apollo Server GraphQL
- Database: MySQL 8 + Sequelize
- Auth: JWT, bcrypt, roles `ADMIN` et `OPERATOR`
- Validation: Joi + sanitization backend
- Realtime: Socket.IO + GraphQL subscriptions
- Frontend: React, Apollo Client, React Router, React Leaflet
- DevOps: Docker Compose, healthchecks, lockfiles npm
- Tests: Jest + Supertest

## Architecture

```text
frontend React
  -> GraphQL Gateway
      -> auth-service
      -> vehicle-service
      -> traffic-service
      -> incident-service
      -> notification-service
services -> MySQL
services -> Socket.IO events -> Gateway -> Frontend
```

Le `traffic-service` ne lit pas directement les tables du `vehicle-service`. Il recupere les positions recentes via l'API interne protegee du `vehicle-service`.

## Demarrage

```bash
cd project
cp .env.example .env
docker compose up --build
```

URLs:

- Frontend: http://localhost:5173
- GraphQL Gateway: http://localhost:4000/graphql
- Health gateway: http://localhost:4000/health

Compte admin cree automatiquement:

- Email: `admin@traffic.local`
- Mot de passe: `Admin123!2026`

Si un ancien volume MySQL existe deja avec l'ancien mot de passe, supprimer le volume avant de relancer:

```bash
docker compose down -v
docker compose up --build
```

## Securite

- L'inscription publique cree toujours un `OPERATOR`.
- Seul un `ADMIN` authentifie peut creer un autre `ADMIN` via `createUser`.
- Les endpoints internes utilisent le header `x-internal-service-token`.
- Password policy: minimum 10 caracteres, majuscule, minuscule, chiffre, caractere special.
- Protection brute force sur login/register avec `express-rate-limit`.
- Validation Joi avec `stripUnknown`.
- Sanitization simple des chaines envoyees au service auth.

## Tests

```bash
cd auth-service && npm test
cd ../vehicle-service && npm test
cd ../traffic-service && npm test
```

## Requetes GraphQL utiles

Login:

```graphql
mutation {
  login(input: { email: "admin@traffic.local", password: "Admin123!2026" }) {
    token
    user { id name email role }
  }
}
```

Creer un admin, avec token ADMIN:

```graphql
mutation {
  createUser(input: {
    name: "Admin Two"
    email: "admin2@example.com"
    password: "AdminTwo1!2026"
    role: ADMIN
  }) {
    user { id name email role }
  }
}
```

Ajouter une position GPS manuelle:

```graphql
mutation {
  recordVehiclePosition(
    vehicleId: 1
    input: { latitude: 36.8065, longitude: 10.1815, speed: 38.5 }
  ) {
    id
    vehicleId
    latitude
    longitude
    speed
    createdAt
  }
}
```

Analyser le trafic:

```graphql
mutation {
  analyzeTraffic {
    id
    name
    density
    level
  }
}
```

## Livrables

- Code source complet
- `docker-compose.yml`
- Schema SQL: `docs/schema.sql`
- Diagrammes UML: `docs/*.puml`
- Collection Postman: `postman/SmartUrbanTraffic.postman_collection.json`
- Requetes GraphQL dans ce README
- Dashboard React
- Tests minimum Jest/Supertest
