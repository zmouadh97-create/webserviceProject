import Joi from 'joi';

const passwordPolicy = Joi.string()
  .min(10)
  .max(72)
  .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/)
  .messages({
    'string.pattern.base': 'Password must contain uppercase, lowercase, number and special character'
  });

export const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().trim().lowercase().email({ tlds: { allow: false } }).max(160).required(),
  password: passwordPolicy.required()
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email({ tlds: { allow: false } }).required(),
  password: Joi.string().max(72).required()
});

export const createUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().trim().lowercase().email({ tlds: { allow: false } }).max(160).required(),
  password: passwordPolicy.required(),
  role: Joi.string().valid('ADMIN', 'OPERATOR').default('OPERATOR')
});
