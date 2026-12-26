import { AppError, notFound } from '../utils/errors.js';

export function unknownRoute() {
  throw notFound('Page');
}

// Express recognises an error handler by its four parameters.
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error instanceof AppError) {
    return res.status(error.status).json({ error: { message: error.message, fields: error.fields } });
  }
  if (error.type === 'entity.parse.failed' || error.type === 'entity.too.large') {
    return res.status(error.status).json({ error: { message: 'The request could not be read.' } });
  }
  // Details stay in the server log. The client gets a general message.
  console.error(error);
  res.status(500).json({ error: { message: 'Something went wrong on the server. Try again.' } });
}
