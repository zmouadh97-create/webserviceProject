import { notificationRepository } from '../repositories/notificationRepository.js';

export const notificationService = {
  async create(payload, io) {
    const notification = await notificationRepository.create(payload);
    io?.emit('notification:created', notification);
    return notification;
  },

  async findAll() {
    return notificationRepository.findAll();
  },

  async markAsRead(id, io) {
    const notification = await notificationRepository.markAsRead(id);
    if (!notification) {
      const error = new Error('Notification not found');
      error.status = 404;
      throw error;
    }

    io?.emit('notification:read', notification);
    return notification;
  }
};

