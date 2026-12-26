import { AppError } from '../utils/errors.js';

/**
 * Checks parts of a request, e.g. validate({ params: idParams, body: medicineForm }).
 * Controllers read the cleaned values from req.valid.
 */
export function validate(forms) {
  return (req, res, next) => {
    req.valid = {};
    for (const [part, checkForm] of Object.entries(forms)) {
      const { values, errors } = checkForm(req[part] ?? {});
      if (Object.keys(errors).length > 0) throw new AppError(400, 'Check the highlighted fields.', errors);
      req.valid[part] = values;
    }
    next();
  };
}
