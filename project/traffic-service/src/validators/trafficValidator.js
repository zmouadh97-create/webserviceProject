import Joi from 'joi';

export const createZoneSchema = Joi.object({
  name: Joi.string().min(2).max(120).required(),
  density: Joi.number().integer().min(0).default(0)
});

