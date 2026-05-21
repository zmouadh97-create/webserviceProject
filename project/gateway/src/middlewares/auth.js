import jwt from 'jsonwebtoken';
import { GraphQLError } from 'graphql';

export const buildContext = ({ req, connectionParams }) => {
  const authHeader = req?.headers?.authorization || connectionParams?.Authorization || connectionParams?.authorization || '';
  let user = null;

  if (authHeader.startsWith('Bearer ')) {
    try {
      user = jwt.verify(authHeader.slice(7), process.env.JWT_SECRET);
    } catch {
      user = null;
    }
  }

  return { authHeader, user };
};

export const requireAuth = (context) => {
  if (!context.user || !context.authHeader) {
    throw new GraphQLError('Authentication required', {
      extensions: { code: 'UNAUTHENTICATED', http: { status: 401 } }
    });
  }
};

export const requireRole = (context, roles) => {
  requireAuth(context);
  if (!roles.includes(context.user.role)) {
    throw new GraphQLError('Insufficient permissions', {
      extensions: { code: 'FORBIDDEN', http: { status: 403 } }
    });
  }
};

