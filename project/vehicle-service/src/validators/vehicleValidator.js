import Joi from 'joi';

export const createVehicleSchema = Joi.object({
  plateNumber: Joi.string().min(3).max(30).required(),
  model: Joi.string().min(2).max(120).required(),
  driverName: Joi.string().min(2).max(120).required(),
  status: Joi.string().valid('ACTIVE', 'INACTIVE', 'MAINTENANCE').default('ACTIVE')
});

export const updateVehicleSchema = Joi.object({
  plateNumber: Joi.string().min(3).max(30),
  model: Joi.string().min(2).max(120),
  driverName: Joi.string().min(2).max(120),
  status: Joi.string().valid('ACTIVE', 'INACTIVE', 'MAINTENANCE')
}).min(1);

