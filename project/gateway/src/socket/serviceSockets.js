import { io as socketClient } from 'socket.io-client';
import { EVENTS, pubsub } from '../graphql/resolvers.js';

const connect = (name, url, handlers) => {
  const socket = socketClient(url, {
    reconnection: true,
    reconnectionAttempts: Infinity,
    transports: ['websocket', 'polling']
  });

  socket.on('connect', () => console.log(`Gateway connected to ${name} socket`));
  socket.on('connect_error', (error) => console.error(`${name} socket error: ${error.message}`));

  for (const [eventName, handler] of Object.entries(handlers)) {
    socket.on(eventName, handler);
  }
};

export const connectServiceSockets = (frontendIo) => {
  connect('vehicle-service', process.env.VEHICLE_SERVICE_URL, {
    'vehicle:position': (payload) => {
      frontendIo.emit('vehicle:position', payload);
      pubsub.publish(EVENTS.VEHICLE_MOVED, { vehicleMoved: payload });
    }
  });

  connect('traffic-service', process.env.TRAFFIC_SERVICE_URL, {
    'traffic:update': (payload) => {
      frontendIo.emit('traffic:update', payload);
      pubsub.publish(EVENTS.TRAFFIC_UPDATED, { trafficUpdated: payload });
    }
  });

  connect('incident-service', process.env.INCIDENT_SERVICE_URL, {
    'incident:created': (payload) => {
      frontendIo.emit('incident:created', payload);
      pubsub.publish(EVENTS.INCIDENT_CREATED, { incidentCreated: payload });
    },
    'incident:updated': (payload) => {
      frontendIo.emit('incident:updated', payload);
      pubsub.publish(EVENTS.INCIDENT_UPDATED, { incidentUpdated: payload });
    }
  });

  connect('notification-service', process.env.NOTIFICATION_SERVICE_URL, {
    'notification:created': (payload) => {
      frontendIo.emit('notification:created', payload);
      pubsub.publish(EVENTS.NOTIFICATION_CREATED, { notificationCreated: payload });
    },
    'notification:read': (payload) => {
      frontendIo.emit('notification:read', payload);
      pubsub.publish(EVENTS.NOTIFICATION_READ, { notificationRead: payload });
    }
  });
};

