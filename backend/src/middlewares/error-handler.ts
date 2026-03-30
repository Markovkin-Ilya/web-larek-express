import { Request, Response, NextFunction } from 'express';
import BadRequestError from '../errors/bad-request-error';
import NotFoundError from '../errors/not-found-error';
import ConflictError from '../errors/conflict-error';

const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof BadRequestError) {
    res.status(err.statusCode).send({ message: err.message });
  }
  if (err instanceof NotFoundError) {
    res.status(err.statusCode).send({ message: err.message });
  }
  if (err instanceof ConflictError) {
    res.status(err.statusCode).send({ message: err.message });
  } else { res.status(500).send({ message: err.message }); }
};

export default errorHandler;
