import { jest, describe, expect, test, beforeEach } from '@jest/globals';

process.env.JWT_SECRET = 'test-secret';

const create = jest.fn();
const findByEmail = jest.fn();

jest.unstable_mockModule('../repositories/userRepository.js', () => ({
  userRepository: {
    create,
    findByEmail,
    findById: jest.fn()
  }
}));

const { authService } = await import('../services/authService.js');

describe('authService', () => {
  beforeEach(() => {
    create.mockReset();
    findByEmail.mockReset();
  });

  test('public register always creates OPERATOR even if ADMIN is submitted', async () => {
    findByEmail.mockResolvedValue(null);
    create.mockImplementation(async (payload) => ({
      id: 1,
      ...payload,
      createdAt: new Date('2026-01-01T00:00:00Z')
    }));

    const result = await authService.register({
      name: 'Malicious Admin',
      email: 'user@example.com',
      password: 'StrongPass1!',
      role: 'ADMIN'
    });

    expect(create).toHaveBeenCalledWith(expect.objectContaining({ role: 'OPERATOR' }));
    expect(result.user.role).toBe('OPERATOR');
  });
});
