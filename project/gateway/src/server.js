import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import http from 'http';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { WebSocketServer } from 'ws';
import { Server as SocketIOServer } from 'socket.io';
import { schema } from './graphql/schema.js';
import { buildContext } from './middlewares/auth.js';
import { connectServiceSockets } from './socket/serviceSockets.js';
import { useServer } from "graphql-ws/lib/use/ws";

const port = Number(process.env.PORT || 4000);
const app = express();
const httpServer = http.createServer(app);

const wsServer = new WebSocketServer({
  server: httpServer,
  path: '/graphql'
});

const serverCleanup = useServer({
  schema,
  context: (ctx) => buildContext({ connectionParams: ctx.connectionParams })
}, wsServer);

const apolloServer = new ApolloServer({
  schema,
  plugins: [
    ApolloServerPluginDrainHttpServer({ httpServer }),
    {
      async serverWillStart() {
        return {
          async drainServer() {
            await serverCleanup.dispose();
          }
        };
      }
    }
  ]
});

const frontendIo = new SocketIOServer(httpServer, {
  cors: { origin: process.env.FRONTEND_URL || '*', credentials: true }
});

frontendIo.on('connection', (socket) => {
  console.log(`Frontend socket connected to gateway: ${socket.id}`);
});

await apolloServer.start();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
app.use(express.json());
app.get('/health', (req, res) => res.json({ service: 'graphql-gateway', status: 'UP' }));
app.use('/graphql', expressMiddleware(apolloServer, {
  context: async ({ req }) => buildContext({ req })
}));

connectServiceSockets(frontendIo);

httpServer.listen(port, () => {
  console.log(`GraphQL gateway running on http://localhost:${port}/graphql`);
});
