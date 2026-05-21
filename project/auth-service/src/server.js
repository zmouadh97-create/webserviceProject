import dotenv from 'dotenv';
import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { authService } from './services/authService.js';

dotenv.config();

const port = Number(process.env.PORT || 4001);

const start = async () => {
  await connectDatabase();
  await authService.seedAdmin();
  const app = createApp();

  app.listen(port, () => {
    console.log(`Auth service running on port ${port}`);
  });
};

start().catch((error) => {
  console.error('Auth service failed to start', error);
  process.exit(1);
});

