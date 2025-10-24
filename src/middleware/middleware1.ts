import { NextFunction, Request, Response } from 'express';

export function Middleware(req: Request, res: Response, next: NextFunction) {
  console.log(`its from middleware 1 ----${req.originalUrl}`);
  next();
}
