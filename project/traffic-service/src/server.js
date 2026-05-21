import dotenv from 'dotenv';
import http from 'http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import './models/VehiclePosition.js';
import { trafficService } from './services/trafficService.js';

dotenv.config();

const port = Number(process.env.PORT || 4003);

const start = async () => {
  await connectDatabase();
  await trafficService.seedZones();

  const app = createApp();
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL || '*', credentials: true }
  });

  app.set('io', io);
  io.on('connection', (socket) => console.log(`Traffic socket connected: ${socket.id}`));
  trafficService.startAnalyzer(io);

  server.listen(port, () => {
    console.log(`Traffic service running on port ${port}`);
  });
};

start().catch((error) => {
  console.error('Traffic service failed to start', error);
  process.exit(1);
});

