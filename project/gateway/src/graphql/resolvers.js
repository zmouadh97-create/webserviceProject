import { PubSub } from 'graphql-subscriptions';
import { authHeaders, clients, unwrap } from '../config/services.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

export const pubsub = new PubSub();

export const EVENTS = {
  VEHICLE_MOVED: 'VEHICLE_MOVED',
  TRAFFIC_UPDATED: 'TRAFFIC_UPDATED',
  INCIDENT_CREATED: 'INCIDENT_CREATED',
  INCIDENT_UPDATED: 'INCIDENT_UPDATED',
  NOTIFICATION_CREATED: 'NOTIFICATION_CREATED',
  NOTIFICATION_READ: 'NOTIFICATION_READ'
};

const subscribeTo = (events) => (
  typeof pubsub.asyncIterator === 'function'
    ? pubsub.asyncIterator(events)
    : pubsub.asyncIterableIterator(events)
);

export const resolvers = {
  Query: {
    me: (_, __, context) => {
      requireAuth(context);
      return unwrap(clients.auth.get('/profile', { headers: authHeaders(context) }));
    },
    vehicles: (_, __, context) => {
      requireAuth(context);
      return unwrap(clients.vehicle.get('/vehicles', { headers: authHeaders(context) }));
    },
    vehicle: (_, { id }, context) => {
      requireAuth(context);
      return unwrap(clients.vehicle.get(`/vehicles/${id}`, { headers: authHeaders(context) }));
    },
    vehiclePositions: (_, { vehicleId }, context) => {
      requireAuth(context);
      return unwrap(clients.vehicle.get(`/vehicles/${vehicleId}/positions`, { headers: authHeaders(context) }));
    },
    trafficZones: (_, __, context) => {
      requireAuth(context);
      return unwrap(clients.traffic.get('/traffic-zones', { headers: authHeaders(context) }));
    },
    incidents: (_, __, context) => {
      requireAuth(context);
      return unwrap(clients.incident.get('/incidents', { headers: authHeaders(context) }));
    },
    incident: (_, { id }, context) => {
      requireAuth(context);
      return unwrap(clients.incident.get(`/incidents/${id}`, { headers: authHeaders(context) }));
    },
    notifications: (_, __, context) => {
      requireAuth(context);
      return unwrap(clients.notification.get('/notifications', { headers: authHeaders(context) }));
    }
  },

  Mutation: {
    register: (_, { input }) => unwrap(clients.auth.post('/register', input)),
    login: (_, { input }) => unwrap(clients.auth.post('/login', input)),
    createUser: (_, { input }, context) => {
      requireRole(context, ['ADMIN']);
      return unwrap(clients.auth.post('/users', input, { headers: authHeaders(context) }));
    },
    createVehicle: (_, { input }, context) => {
      requireRole(context, ['ADMIN']);
      return unwrap(clients.vehicle.post('/vehicles', input, { headers: authHeaders(context) }));
    },
    updateVehicle: (_, { id, input }, context) => {
      requireRole(context, ['ADMIN']);
      return unwrap(clients.vehicle.put(`/vehicles/${id}`, input, { headers: authHeaders(context) }));
    },
    deleteVehicle: async (_, { id }, context) => {
      requireRole(context, ['ADMIN']);
      const result = await unwrap(clients.vehicle.delete(`/vehicles/${id}`, { headers: authHeaders(context) }));
      return Boolean(result.deleted);
    },
    recordVehiclePosition: (_, { vehicleId, input }, context) => {
      requireAuth(context);
      return unwrap(clients.vehicle.post(`/vehicles/${vehicleId}/positions`, input, { headers: authHeaders(context) }));
    },
    createTrafficZone: (_, { input }, context) => {
      requireRole(context, ['ADMIN']);
      return unwrap(clients.traffic.post('/traffic-zones', input, { headers: authHeaders(context) }));
    },
    analyzeTraffic: (_, __, context) => {
      requireAuth(context);
      return unwrap(clients.traffic.post('/traffic-zones/analyze', {}, { headers: authHeaders(context) }));
    },
    createIncident: (_, { input }, context) => {
      requireAuth(context);
      return unwrap(clients.incident.post('/incidents', input, { headers: authHeaders(context) }));
    },
    updateIncidentStatus: (_, { id, status }, context) => {
      requireAuth(context);
      return unwrap(clients.incident.patch(`/incidents/${id}/status`, { status }, { headers: authHeaders(context) }));
    },
    sendNotification: (_, { input }, context) => {
      requireAuth(context);
      return unwrap(clients.notification.post('/notifications', input, { headers: authHeaders(context) }));
    },
    markNotificationAsRead: (_, { id }, context) => {
      requireAuth(context);
      return unwrap(clients.notification.patch(`/notifications/${id}/read`, {}, { headers: authHeaders(context) }));
    }
  },

  Subscription: {
    vehicleMoved: {
      subscribe: () => subscribeTo([EVENTS.VEHICLE_MOVED])
    },
    trafficUpdated: {
      subscribe: () => subscribeTo([EVENTS.TRAFFIC_UPDATED])
    },
    incidentCreated: {
      subscribe: () => subscribeTo([EVENTS.INCIDENT_CREATED])
    },
    incidentUpdated: {
      subscribe: () => subscribeTo([EVENTS.INCIDENT_UPDATED])
    },
    notificationCreated: {
      subscribe: () => subscribeTo([EVENTS.NOTIFICATION_CREATED])
    },
    notificationRead: {
      subscribe: () => subscribeTo([EVENTS.NOTIFICATION_READ])
    }
  }
};
