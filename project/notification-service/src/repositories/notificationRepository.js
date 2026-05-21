import { Notification } from '../models/Notification.js';

export const notificationRepository = {
  create: (payload) => Notification.create(payload),
  findAll: () => Notification.findAll({ order: [['createdAt', 'DESC']] }),
  markAsRead: async (id) => {
    const notification = await Notification.findByPk(id);
    if (!notification) return null;
    return notification.update({ isRead: true });
  }
};

