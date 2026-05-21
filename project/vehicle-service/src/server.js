import dotenv from 'dotenv';
import http from 'http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import './models/VehiclePosition.js';
import { vehicleService } from './services/vehicleService.js';

dotenv.config();

const port = Number(process.env.PORT || 4002);

const start = async () => {
  await connectDatabase();
  await vehicleService.seedVehicles();

  const app = createApp();
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL || '*', credentials: true }
  });

  app.set('io', io);
  io.on('connection', (socket) => {
    console.log(`Vehicle socket connected: ${socket.id}`);
  });

  vehicleService.startGpsSimulation(io);

  server.listen(port, () => {
    console.log(`Vehicle service running on port ${port}`);
  });
};

start().catch((error) => {
  console.error('Vehicle service failed to start', error);
  process.exit(1);
});
