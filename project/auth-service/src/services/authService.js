import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '../repositories/userRepository.js';

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt
});

const signToken = (user) => jwt.sign(
  { id: user.id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
);

export const authService = {
  async register(payload) {
    return this.createUser({ ...payload, role: 'OPERATOR' });
  },

  async createUser(payload) {
    const existing = await userRepository.findByEmail(payload.email);
    if (existing) {
      const error = new Error('Email already registered');
      error.status = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(payload.password, 12);
    const user = await userRepository.create({
      name: payload.name,
      email: payload.email,
      password: hashedPassword,
      role: payload.role || 'OPERATOR'
    });

    return {
      user: publicUser(user),
      token: signToken(user)
    };
  },

  async login({ email, password }) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      const error = new Error('Invalid credentials');
      error.status = 401;
      throw error;
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      const error = new Error('Invalid credentials');
      error.status = 401;
      throw error;
    }

    return {
      user: publicUser(user),
      token: signToken(user)
    };
  },

  async profile(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      const error = new Error('User not found');
      error.status = 404;
      throw error;
    }
    return user;
  },

  async seedAdmin() {
    const email = 'admin@traffic.local';
    const existing = await userRepository.findByEmail(email);
    if (existing) return;

    await userRepository.create({
      name: 'System Administrator',
      email,
      password: await bcrypt.hash('Admin123!2026', 12),
      role: 'ADMIN'
    });
  }
};
