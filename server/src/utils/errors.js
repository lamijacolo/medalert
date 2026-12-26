/** An error with an HTTP status. The error handler sends its message to the client. */
export class AppError extends Error {
  constructor(status, message, fields) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export const unauthorized = (message = 'Log in to continue.') => new AppError(401, message);
export const forbidden = () => new AppError(403, 'Only administrators can do this.');
export const notFound = (what) => new AppError(404, `${what} not found.`);
export const conflict = (message, fields) => new AppError(409, message, fields);
