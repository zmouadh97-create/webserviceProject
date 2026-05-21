import request from 'supertest';
import { describe, expect, test } from '@jest/globals';
import { createApp } from '../app.js';

process.env.JWT_SECRET = 'test-secret';

describe('auth routes security', () => {
  const app = createApp();

  test('rejects weak passwords before reaching persistence', async () => {
    const response = await request(app)
      .post('/register')
      .send({
        name: 'Operator',
        email: 'operator@example.com',
        password: 'weak',
        role: 'ADMIN'
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Validation failed');
  });

  test('protects admin user creation with JWT', async () => {
    const response = await request(app)
      .post('/users')
      .send({
        name: 'Admin',
        email: 'admin2@example.com',
        password: 'StrongPass1!',
        role: 'ADMIN'
      });

    expect(response.status).toBe(401);
  });
});
