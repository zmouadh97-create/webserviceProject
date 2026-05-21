import axios from 'axios';
import { GraphQLError } from 'graphql';

const createClient = (baseURL) => axios.create({
  baseURL,
  timeout: 10000
});

export const clients = {
  auth: createClient(process.env.AUTH_SERVICE_URL),
  vehicle: createClient(process.env.VEHICLE_SERVICE_URL),
  traffic: createClient(process.env.TRAFFIC_SERVICE_URL),
  incident: createClient(process.env.INCIDENT_SERVICE_URL),
  notification: createClient(process.env.NOTIFICATION_SERVICE_URL)
};

export const authHeaders = (context) => ({
  Authorization: context.authHeader
});

export const unwrap = (promise) => promise
  .then((response) => response.data)
  .catch((error) => {
    const status = error.response?.status || 500;
    const message = error.response?.data?.message || error.message || 'Service communication failed';
    throw new GraphQLError(message, {
      extensions: {
        code: status === 401 ? 'UNAUTHENTICATED' : 'SERVICE_ERROR',
        http: { status }
      }
    });
  });

