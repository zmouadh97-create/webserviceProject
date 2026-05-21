export const authenticateInternalService = (req, res, next) => {
  const expectedToken = process.env.INTERNAL_SERVICE_TOKEN;
  const receivedToken = req.headers['x-internal-service-token'];

  if (!expectedToken || receivedToken !== expectedToken) {
    return res.status(401).json({ message: 'Internal service authentication required' });
  }

  return next();
};
