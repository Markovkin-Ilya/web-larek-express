import express from 'express';
import path from 'path';
import mongoose from 'mongoose';
import cors from 'cors';
import ProductRouter from './routes/product';
import OrderRouter from './routes/order';
import errorHandler from './middlewares/error-handler';
import { requestLogger, errorLogger } from './middlewares/logger';

const app = express();
const bodyParser = require('body-parser');

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(requestLogger);
app.use('/product', ProductRouter);
app.use('/order', OrderRouter);
app.use(errorLogger);
app.use(errorHandler);

mongoose.connect('mongodb://localhost:27017/mydb');

app.use(express.static(path.join(__dirname, 'public')));
app.listen(3000, () => {});
