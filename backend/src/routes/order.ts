import { Router } from 'express';
import createOrder from '../controllers/orders';
import { OrderRouteValidator } from '../middlewares/validations';

const OrderRouter = Router();

OrderRouter.post('/', OrderRouteValidator, createOrder);

export default OrderRouter;
