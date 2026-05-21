export const typeDefs = `#graphql
  enum UserRole {
    ADMIN
    OPERATOR
  }

  enum VehicleStatus {
    ACTIVE
    INACTIVE
    MAINTENANCE
  }

  enum TrafficLevel {
    LOW
    MEDIUM
    HIGH
  }

  enum IncidentType {
    ACCIDENT
    ROADWORK
    CLOSED_ROAD
    TRAFFIC_JAM
  }

  enum IncidentStatus {
    REPORTED
    IN_PROGRESS
    RESOLVED
  }

  enum NotificationType {
    INFO
    WARNING
    CRITICAL
  }

  type User {
    id: ID!
    name: String!
    email: String!
    role: UserRole!
    createdAt: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type VehiclePosition {
    id: ID!
    vehicleId: ID!
    latitude: Float!
    longitude: Float!
    speed: Float!
    createdAt: String
  }

  type Vehicle {
    id: ID!
    plateNumber: String!
    model: String!
    driverName: String!
    status: VehicleStatus!
    latestPosition: VehiclePosition
    createdAt: String
  }

  type VehiclePositionEvent {
    vehicle: Vehicle!
    position: VehiclePosition!
  }

  type TrafficZone {
    id: ID!
    name: String!
    density: Int!
    level: TrafficLevel!
    createdAt: String
  }

  type Incident {
    id: ID!
    type: IncidentType!
    description: String!
    status: IncidentStatus!
    zone: String!
    createdAt: String
  }

  type Notification {
    id: ID!
    title: String!
    message: String!
    type: NotificationType!
    isRead: Boolean!
    createdAt: String
  }

  input RegisterInput {
    name: String!
    email: String!
    password: String!
  }

  input CreateUserInput {
    name: String!
    email: String!
    password: String!
    role: UserRole!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input VehicleInput {
    plateNumber: String!
    model: String!
    driverName: String!
    status: VehicleStatus
  }

  input UpdateVehicleInput {
    plateNumber: String
    model: String
    driverName: String
    status: VehicleStatus
  }

  input VehiclePositionInput {
    latitude: Float!
    longitude: Float!
    speed: Float!
  }

  input TrafficZoneInput {
    name: String!
    density: Int
  }

  input IncidentInput {
    type: IncidentType!
    description: String!
    zone: String!
  }

  input NotificationInput {
    title: String!
    message: String!
    type: NotificationType
  }

  type Query {
    me: User!
    vehicles: [Vehicle!]!
    vehicle(id: ID!): Vehicle!
    vehiclePositions(vehicleId: ID!): [VehiclePosition!]!
    trafficZones: [TrafficZone!]!
    incidents: [Incident!]!
    incident(id: ID!): Incident!
    notifications: [Notification!]!
  }

  type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    createUser(input: CreateUserInput!): AuthPayload!
    createVehicle(input: VehicleInput!): Vehicle!
    updateVehicle(id: ID!, input: UpdateVehicleInput!): Vehicle!
    deleteVehicle(id: ID!): Boolean!
    recordVehiclePosition(vehicleId: ID!, input: VehiclePositionInput!): VehiclePosition!
    createTrafficZone(input: TrafficZoneInput!): TrafficZone!
    analyzeTraffic: [TrafficZone!]!
    createIncident(input: IncidentInput!): Incident!
    updateIncidentStatus(id: ID!, status: IncidentStatus!): Incident!
    sendNotification(input: NotificationInput!): Notification!
    markNotificationAsRead(id: ID!): Notification!
  }

  type Subscription {
    vehicleMoved: VehiclePositionEvent!
    trafficUpdated: [TrafficZone!]!
    incidentCreated: Incident!
    incidentUpdated: Incident!
    notificationCreated: Notification!
    notificationRead: Notification!
  }
`;
