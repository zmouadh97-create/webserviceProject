import { User } from '../models/User.js';

export const userRepository = {
  create: (payload) => User.create(payload),
  findByEmail: (email) => User.findOne({ where: { email } }),
  findById: (id) => User.findByPk(id, { attributes: { exclude: ['password'] } })
};

