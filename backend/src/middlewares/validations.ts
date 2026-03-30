import { celebrate, Joi, Segments } from 'celebrate';
import Product from '../models/product';
import ConflictError from '../errors/conflict-error';

const orderSchema = Joi.object({
  items: Joi.array().min(1).required(),
  total: Joi.number().required(),
  payment: Joi.string().required().valid('card', 'online'),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  address: Joi.string().required(),
});

export const OrderRouteValidator = celebrate({
  [Segments.BODY]: orderSchema,
});

const ProductSchema = Joi.object({
  image: Joi.object({
    fileName: Joi.string().required(),
    originalName: Joi.string().required(),
  }),
  category: Joi.string().required(),
  description: Joi.string(),
  price: Joi.number().allow(null),
  title: Joi.string()
    .required()
    .min(2)
    .max(30)
    .custom(async (value) => {
      const existingProduct = await Product.findOne({ title: value });
      if (existingProduct) {
        throw new ConflictError('Продукт с таким названием уже существует');
      }
      return value;
    }),
});

export const ProductValidator = celebrate({
  [Segments.BODY]: ProductSchema,
});
