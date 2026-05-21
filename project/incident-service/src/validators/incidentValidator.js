import Joi from 'joi';

export const createIncidentSchema = Joi.object({
  type: Joi.string().valid('ACCIDENT', 'ROADWORK', 'CLOSED_ROAD', 'TRAFFIC_JAM').required(),
  description: Joi.string().min(5).max(2000).required(),
  zone: Joi.string().min(2).max(120).required()
});

export const updateIncidentStatusSchema = Joi.object({
  status: Joi.string().valid('REPORTED', 'IN_PROGRESS', 'RESOLVED').required()
});

