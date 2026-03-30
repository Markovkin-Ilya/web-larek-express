import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { items, total } = req.body;

    // Получаем массив продуктов параллельно с помощью map и Promise.all
    const products = await Promise.all(
      items.map(async (item:string) => {
        const product = await Product.findOne({ _id: item });
        if (!product) {
          throw new BadRequestError(`Продукт с ID ${item} не найден`);
        }
        if (product.price === null) {
          throw new BadRequestError(`Продукт с ID ${item} не продаётся`);
        }
        return product;
      }),
    );

    const sum = products.reduce((acc, product) => acc + product.price, 0);

    if (sum !== total) {
      throw new BadRequestError('Сумма не сходится');
    }

    const id = faker.string.uuid();
    return res.send({
      id,
      total: req.body.total,
    });
  } catch (error) {
    next(error);
    return undefined;
  }
};

export default createOrder;
