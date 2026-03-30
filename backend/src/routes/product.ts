import { Router } from 'express';
import { createProduct, getProducts, getProductById } from '../controllers/products';
import { ProductValidator } from '../middlewares/validations';

const ProductRouter = Router();

ProductRouter.get('/', getProducts);
ProductRouter.post('/', ProductValidator, createProduct);
ProductRouter.get('/:id', getProductById);

export default ProductRouter;
