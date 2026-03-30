import { Request, Response, NextFunction } from 'express';
import Product from '../models/product';
import NotFoundError from '../errors/not-found-error';

export const getProducts = (_req: Request, res: Response) => Product.find({})
  .then((products) => res.send({
    items: products,
    total: products.length,
  }))
  .catch((err) => res.send(err));

export const createProduct = (req: Request, res: Response) => {
  const {
    title, image, description, price, category,
  } = req.body;
  return Product.create({
    title, image, description, price, category,
  })
    .then((product) => res.send({ data: product }))
    .catch((error) => error('Произошла ошибка'));
};

export const getProductById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      throw new NotFoundError('Продукта с таким id не существует');
    }
    res.send({ product });
  } catch (error) {
    next(error);
  }
};
