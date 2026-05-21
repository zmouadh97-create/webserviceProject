import Joi from 'joi';

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(120).required(),
  email: Joi.string().email({ tlds: { allow: false } }).max(160).required(),
  password: Joi.string().min(8).max(72).required(),
  role: Joi.string().valid('ADMIN', 'OPERATOR').default('OPERATOR')
});

export const loginSchema = Joi.object({
  email: Joi.string().email({ tlds: { allow: false } }).required(),
  password: Joi.string().required()
});

