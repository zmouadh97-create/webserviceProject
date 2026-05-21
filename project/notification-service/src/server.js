import dotenv from 'dotenv';
import http from 'http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';

dotenv.config();

const port = Number(process.env.PORT || 4005);

const start = async () => {
  await connectDatabase();

  const app = createApp();
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL || '*', credentials: true }
  });

  app.set('io', io);
  io.on('connection', (socket) => console.log(`Notification socket connected: ${socket.id}`));

  server.listen(port, () => {
    console.log(`Notification service running on port ${port}`);
  });
};

start().catch((error) => {
  console.error('Notification service failed to start', error);
  process.exit(1);
});

