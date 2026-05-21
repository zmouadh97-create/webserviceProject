import { gql } from '@apollo/client';

export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user { id name email role }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user { id name email role }
    }
  }
`;

export const CREATE_USER_MUTATION = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      token
      user { id name email role }
    }
  }
`;

export const ME_QUERY = gql`
  query Me { me { id name email role } }
`;

export const VEHICLES_QUERY = gql`
  query Vehicles {
    vehicles {
      id plateNumber model driverName status
      latestPosition { id vehicleId latitude longitude speed createdAt }
    }
  }
`;

export const VEHICLE_QUERY = gql`
  query Vehicle($id: ID!) {
    vehicle(id: $id) {
      id plateNumber model driverName status
      latestPosition { id vehicleId latitude longitude speed createdAt }
    }
  }
`;

export const VEHICLE_POSITIONS_QUERY = gql`
  query VehiclePositions($vehicleId: ID!) {
    vehiclePositions(vehicleId: $vehicleId) {
      id latitude longitude speed createdAt
    }
  }
`;

export const CREATE_VEHICLE_MUTATION = gql`
  mutation CreateVehicle($input: VehicleInput!) {
    createVehicle(input: $input) {
      id plateNumber model driverName status
    }
  }
`;

export const UPDATE_VEHICLE_MUTATION = gql`
  mutation UpdateVehicle($id: ID!, $input: UpdateVehicleInput!) {
    updateVehicle(id: $id, input: $input) {
      id plateNumber model driverName status
    }
  }
`;

export const DELETE_VEHICLE_MUTATION = gql`
  mutation DeleteVehicle($id: ID!) {
    deleteVehicle(id: $id)
  }
`;

export const RECORD_VEHICLE_POSITION_MUTATION = gql`
  mutation RecordVehiclePosition($vehicleId: ID!, $input: VehiclePositionInput!) {
    recordVehiclePosition(vehicleId: $vehicleId, input: $input) {
      id vehicleId latitude longitude speed createdAt
    }
  }
`;

export const TRAFFIC_ZONES_QUERY = gql`
  query TrafficZones {
    trafficZones { id name density level createdAt }
  }
`;

export const CREATE_TRAFFIC_ZONE_MUTATION = gql`
  mutation CreateTrafficZone($input: TrafficZoneInput!) {
    createTrafficZone(input: $input) {
      id name density level createdAt
    }
  }
`;

export const ANALYZE_TRAFFIC_MUTATION = gql`
  mutation AnalyzeTraffic {
    analyzeTraffic { id name density level }
  }
`;

export const INCIDENTS_QUERY = gql`
  query Incidents {
    incidents { id type description status zone createdAt }
  }
`;

export const INCIDENT_QUERY = gql`
  query Incident($id: ID!) {
    incident(id: $id) { id type description status zone createdAt }
  }
`;

export const CREATE_INCIDENT_MUTATION = gql`
  mutation CreateIncident($input: IncidentInput!) {
    createIncident(input: $input) {
      id type description status zone createdAt
    }
  }
`;

export const UPDATE_INCIDENT_STATUS_MUTATION = gql`
  mutation UpdateIncidentStatus($id: ID!, $status: IncidentStatus!) {
    updateIncidentStatus(id: $id, status: $status) {
      id status
    }
  }
`;

export const NOTIFICATIONS_QUERY = gql`
  query Notifications {
    notifications { id title message type isRead createdAt }
  }
`;

export const SEND_NOTIFICATION_MUTATION = gql`
  mutation SendNotification($input: NotificationInput!) {
    sendNotification(input: $input) {
      id title message type isRead createdAt
    }
  }
`;

export const MARK_NOTIFICATION_READ_MUTATION = gql`
  mutation MarkNotificationAsRead($id: ID!) {
    markNotificationAsRead(id: $id) { id isRead }
  }
`;

// GraphQL Subscriptions
export const VEHICLE_MOVED_SUBSCRIPTION = gql`
  subscription VehicleMoved {
    vehicleMoved {
      vehicle { id plateNumber model driverName status }
      position { id vehicleId latitude longitude speed createdAt }
    }
  }
`;

export const TRAFFIC_UPDATED_SUBSCRIPTION = gql`
  subscription TrafficUpdated {
    trafficUpdated { id name density level }
  }
`;

export const INCIDENT_CREATED_SUBSCRIPTION = gql`
  subscription IncidentCreated {
    incidentCreated { id type description status zone createdAt }
  }
`;

export const INCIDENT_UPDATED_SUBSCRIPTION = gql`
  subscription IncidentUpdated {
    incidentUpdated { id type status }
  }
`;

export const NOTIFICATION_CREATED_SUBSCRIPTION = gql`
  subscription NotificationCreated {
    notificationCreated { id title message type isRead createdAt }
  }
`;

export const NOTIFICATION_READ_SUBSCRIPTION = gql`
  subscription NotificationRead {
    notificationRead { id isRead }
  }
`;
