import Joi from 'joi';

export const productSchema = Joi.object({
  cropId: Joi.string().optional(),
  categoryId: Joi.string().optional(),
  title: Joi.string().min(2).max(120).required(),
  cropName: Joi.string().min(2).max(80).required(),
  variety: Joi.string().allow('').optional(),
  description: Joi.string().allow('').max(1000).optional(),
  quantity: Joi.number().min(0).required(),
  unit: Joi.string().valid('kg', 'quintal', 'ton', 'crate', 'bag').default('kg'),
  pricePerUnit: Joi.number().min(0).required(),
  state: Joi.string().required(),
  district: Joi.string().required(),
  market: Joi.string().allow('').optional(),
  qualityGrade: Joi.string().valid('A+', 'A', 'B', 'Standard').default('A'),
  harvestDate: Joi.date().optional(),
});

export const orderSchema = Joi.object({
  productId: Joi.string().required(),
  quantity: Joi.number().min(1).required(),
  deliveryAddress: Joi.object({
    line1: Joi.string().allow('').optional(),
    district: Joi.string().allow('').optional(),
    state: Joi.string().allow('').optional(),
    pincode: Joi.string().allow('').optional(),
  }).default({}),
});
