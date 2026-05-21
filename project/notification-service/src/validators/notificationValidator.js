import Joi from 'joi';

export const createNotificationSchema = Joi.object({
  title: Joi.string().min(2).max(160).required(),
  message: Joi.string().min(2).max(2000).required(),
  type: Joi.string().valid('INFO', 'WARNING', 'CRITICAL').default('INFO')
});

