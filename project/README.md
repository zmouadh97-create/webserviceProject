# Smart Urban Traffic Management Platform

Plateforme académique professionnelle de gestion intelligente du trafic urbain, basée sur une architecture microservices distribuée.

## Stack

- Backend microservices: Node.js, Express
- API Gateway: GraphQL avec Apollo Server
- Base de données: MySQL 8
- ORM: Sequelize
- Authentification: JWT + bcrypt
- Validation: Joi
- Temps réel: Socket.IO
- Frontend: React, Apollo Client, React Router, React Leaflet
- Conteneurisation: Docker Compose

## Structure

```text
project/
├── gateway/
├── auth-service/
├── vehicle-service/
├── traffic-service/
├── incident-service/
├── notification-service/
├── frontend/
├── docker-compose.yml
└── README.md
```

## Démarrage

```bash
cd project
docker compose up --build
```

URLs:

- Frontend: http://localhost:5173
- GraphQL Gateway: http://localhost:4000/graphql
- Auth service: http://localhost:4001/health
- Vehicle service: http://localhost:4002/health
- Traffic service: http://localhost:4003/health
- Incident service: http://localhost:4004/health
- Notification service: http://localhost:4005/health

Un compte administrateur est créé automatiquement au démarrage de `auth-service`:

- Email: `admin@traffic.local`
- Mot de passe: `Admin123!`

## Principe d'architecture

Le frontend communique uniquement avec la gateway GraphQL pour les opérations métier. La gateway agrège les microservices REST internes et expose:

- Queries: véhicules, zones de trafic, incidents, notifications, profil
- Mutations: authentification, CRUD véhicules, incidents, notifications
- Subscriptions: mouvements véhicules, incidents live, trafic live, notifications live

Les flux temps réel des microservices sont remontés vers la gateway via Socket.IO, puis redistribués au frontend par Socket.IO et GraphQL subscriptions.

## Exemples GraphQL

### Login

```graphql
mutation {
  login(input: { email: "admin@traffic.local", password: "Admin123!" }) {
    token
    user {
      id
      name
      email
      role
    }
  }
}
```

### Liste véhicules

```graphql
query {
  vehicles {
    id
    plateNumber
    model
    driverName
    status
    latestPosition {
      latitude
      longitude
      speed
      createdAt
    }
  }
}
```

### Créer un incident

```graphql
mutation {
  createIncident(input: {
    type: ACCIDENT
    description: "Collision sur avenue principale"
    zone: "Downtown"
  }) {
    id
    status
    createdAt
  }
}
```

## REST interne des services

Ces routes sont utilisées par la gateway et restent utiles pour les tests Postman.

### Auth Service

- `POST /register`
- `POST /login`
- `GET /profile`

### Vehicle Service

- `GET /vehicles`
- `POST /vehicles`
- `GET /vehicles/:id`
- `PUT /vehicles/:id`
- `DELETE /vehicles/:id`
- `GET /vehicles/:id/positions`

### Traffic Service

- `GET /traffic-zones`
- `POST /traffic-zones`
- `POST /traffic-zones/analyze`

### Incident Service

- `GET /incidents`
- `POST /incidents`
- `GET /incidents/:id`
- `PATCH /incidents/:id/status`

### Notification Service

- `GET /notifications`
- `POST /notifications`
- `PATCH /notifications/:id/read`

## UML et documentation

Les diagrammes PlantUML sont dans `docs/`:

- `architecture.puml`
- `use-case.puml`
- `class-diagram.puml`

Le schéma SQL est disponible dans `docs/schema.sql`.
La collection Postman est disponible dans `postman/SmartUrbanTraffic.postman_collection.json`.

