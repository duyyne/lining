import type { NextFunction, Request, Response } from 'express';
import { Logger } from '@nestjs/common';

const logger = new Logger('HTTP');

export function requestLogger(
  req: Request & { user?: { id: number } },
  res: Response,
  next: NextFunction,
) {
  const startedAt = Date.now();
  res.on('finish', () => {
    logger.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - startedAt}ms user=${req.user?.id ?? '-'}`,
    );
  });
  next();
}
